#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync, lstatSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = process.cwd();
const TEMPLATES_DIR = join(ROOT, 'templates');

const VALID_CATEGORIES = new Set([
  'Popular',
  'Frontend',
  'Backend',
  'Fullstack',
  'Docs/Blogs/Slides',
  'Creative',
  'Mobile/VR',
  'Vanilla',
  'Native Languages',
  'Ready-Made Websites',
]);

const VALID_VERIFICATION = new Set([
  'verified',
  'experimental',
  'cli-only',
  'simulated',
  'unsupported',
  'planned',
]);

const VALID_EXECUTION_KINDS = new Set([
  'dev-server',
  'web-server',
  'static-preview',
  'test-runner',
  'cli-only',
  'empty',
  'planned',
  'unsupported',
]);

const FORBIDDEN_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'build',
  '.next',
  '.nuxt',
  '.svelte-kit',
  '.cache',
  '.turbo',
]);

const FORBIDDEN_FILE_PATTERNS = [/^\.env($|\.(?!example$|sample$|template$))/i, /\.log$/i, /^\.DS_Store$/i];

const SECRET_PATTERNS = [
  /-----BEGIN (?:RSA |EC |OPENSSH |PGP )?PRIVATE KEY-----/,
  /\bghp_[A-Za-z0-9]{20,}\b/,
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\bAKIA[0-9A-Z]{16}\b/,
  /\bsk_(?:live|test)_[A-Za-z0-9]{16,}\b/,
  /\bAIza[0-9A-Za-z_-]{30,}\b/,
];

function walkFiles(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const lstat = lstatSync(full);
    if (lstat.isSymbolicLink()) {
      throw new Error(`Symbolic link forbidden in template repository: ${relative(ROOT, full)}`);
    }
    if (lstat.isDirectory()) {
      if (FORBIDDEN_DIRS.has(entry)) {
        throw new Error(`Forbidden directory "${entry}" found at ${relative(ROOT, full)}`);
      }
      walkFiles(full, files);
    } else {
      for (const pat of FORBIDDEN_FILE_PATTERNS) {
        if (pat.test(entry)) {
          throw new Error(`Forbidden file "${entry}" found at ${relative(ROOT, full)}`);
        }
      }
      files.push(full);
    }
  }
  return files;
}

export function discoverTemplateDirs() {
  if (!existsSync(TEMPLATES_DIR)) {
    throw new Error('Missing templates/ directory');
  }
  const results = [];
  for (const domain of readdirSync(TEMPLATES_DIR).sort()) {
    const domainPath = join(TEMPLATES_DIR, domain);
    if (!statSync(domainPath).isDirectory()) continue;
    for (const item of readdirSync(domainPath).sort()) {
      const itemPath = join(domainPath, item);
      if (!statSync(itemPath).isDirectory()) continue;
      const manifestPath = join(itemPath, 'template.json');
      if (existsSync(manifestPath)) {
        results.push({ domain, dirName: item, dirPath: itemPath, manifestPath });
      }
    }
  }
  return results;
}

export function validateAllTemplates() {
  const discovered = discoverTemplateDirs();
  const issues = [];
  const seenIds = new Set();
  const seenAliases = new Map();

  for (const { domain, dirName, dirPath, manifestPath } of discovered) {
    let manifest;
    try {
      manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    } catch (err) {
      issues.push(`${dirName}: invalid JSON in template.json (${err.message})`);
      continue;
    }

    const id = manifest.id;
    if (!id || !/^[a-z0-9][a-z0-9._-]*$/i.test(id)) {
      issues.push(`${dirName}: invalid or missing id`);
    } else if (seenIds.has(id)) {
      issues.push(`${dirName}: duplicate template id "${id}"`);
    } else {
      seenIds.add(id);
    }

    if (id !== dirName) {
      issues.push(`${dirName}: directory name must match manifest.id "${id}"`);
    }

    if (!manifest.version || !/^\d+\.\d+\.\d+/.test(manifest.version)) {
      issues.push(`${id}: missing or invalid semver version`);
    }
    if (!manifest.name?.trim() || !manifest.title?.trim() || !manifest.description?.trim()) {
      issues.push(`${id}: name, title, and description are required`);
    }
    if (manifest.kind !== 'starter' && manifest.kind !== 'website') {
      issues.push(`${id}: invalid kind "${manifest.kind}"`);
    }
    if (!Array.isArray(manifest.categories) || manifest.categories.length === 0) {
      issues.push(`${id}: categories must be a non-empty array`);
    } else {
      for (const c of manifest.categories) {
        if (!VALID_CATEGORIES.has(c)) {
          issues.push(`${id}: invalid category "${c}"`);
        }
      }
    }
    if (!VALID_VERIFICATION.has(manifest.verificationStatus)) {
      issues.push(`${id}: invalid verificationStatus "${manifest.verificationStatus}"`);
    }
    if (!manifest.startupConfig || !VALID_EXECUTION_KINDS.has(manifest.startupConfig.executionKind)) {
      issues.push(`${id}: invalid startupConfig.executionKind`);
    }
    if (!['plain', 'react', 'vue'].includes(manifest.projectType)) {
      issues.push(`${id}: invalid projectType "${manifest.projectType}"`);
    }
    if (!['vscode', 'plain'].includes(manifest.recommendedEditor)) {
      issues.push(`${id}: invalid recommendedEditor "${manifest.recommendedEditor}"`);
    }
    if (!['npm', 'pnpm', 'yarn'].includes(manifest.packageManager)) {
      issues.push(`${id}: invalid packageManager "${manifest.packageManager}"`);
    }
    if (!manifest.entry || !existsSync(join(dirPath, manifest.entry))) {
      issues.push(`${id}: entry file "${manifest.entry}" does not exist in template`);
    }
    if (!existsSync(join(dirPath, 'LICENSE'))) {
      issues.push(`${id}: missing LICENSE file`);
    } else if (!readFileSync(join(dirPath, 'LICENSE'), 'utf8').trim()) {
      issues.push(`${id}: empty LICENSE file`);
    }
    if (!existsSync(join(dirPath, 'README.md'))) {
      issues.push(`${id}: missing README.md file`);
    }

    if (manifest.startupConfig?.requiresInstall) {
      const pkgPath = join(dirPath, 'package.json');
      if (!existsSync(pkgPath)) {
        issues.push(`${id}: startupConfig.requiresInstall=true requires package.json`);
      } else {
        try {
          const pkg = JSON.parse(readFileSync(pkgPath, 'utf8'));
          if (!pkg.name || typeof pkg.scripts !== 'object') {
            issues.push(`${id}: package.json must define name and scripts`);
          }
          if (manifest.startupConfig.devCommand && !pkg.scripts?.dev && !pkg.scripts?.start) {
            issues.push(`${id}: startupConfig defines devCommand but package.json has no dev or start script`);
          }
          if (manifest.startupConfig.executionKind === 'test-runner' && !pkg.scripts?.test) {
            issues.push(`${id}: test-runner starter requires package.json scripts.test`);
          }
        } catch (err) {
          issues.push(`${id}: invalid package.json (${err.message})`);
        }
      }
    }

    for (const alias of manifest.aliases || []) {
      const key = String(alias).toLowerCase();
      if (seenIds.has(key) || seenAliases.has(key)) {
        issues.push(`${id}: alias "${alias}" collides with existing ID or alias`);
      }
      seenAliases.set(key, id);
    }

    try {
      const files = walkFiles(dirPath);
      if (files.length < 3) {
        issues.push(`${id}: template has too few files (${files.length})`);
      }
      for (const f of files) {
        const rel = relative(dirPath, f).replace(/\\/g, '/');
        if (rel.includes('..') || rel.startsWith('/')) {
          issues.push(`${id}: unsafe path ${rel}`);
        }
        const content = readFileSync(f, 'utf8');
        for (const pat of SECRET_PATTERNS) {
          if (pat.test(content)) {
            issues.push(`${id}: potential secret pattern matched in ${rel}`);
          }
        }
      }
    } catch (err) {
      issues.push(`${id} (${domain}): ${err.message}`);
    }
  }

  for (const id of seenIds) {
    if (seenAliases.has(id.toLowerCase())) {
      issues.push(`Alias collision: alias collides with template id "${id}"`);
    }
  }

  if (issues.length > 0) {
    console.error('Template validation failed:');
    for (const issue of issues) {
      console.error(`  - ${issue}`);
    }
    process.exit(1);
  }

  console.log(`Validated ${discovered.length} external templates across GB-CODER-TEMPLATES with 0 errors.`);
  return discovered;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('validate-templates.mjs')) {
  validateAllTemplates();
}
