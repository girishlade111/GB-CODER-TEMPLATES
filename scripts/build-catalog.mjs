#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { join, relative } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';
import { validateAllTemplates } from './validate-templates.mjs';

const ROOT = process.cwd();
const DIST_DIR = join(ROOT, 'dist');
const FIXED_DOS_TIME = 0x0000;
const FIXED_DOS_DATE = 0x5421; // 2022-01-01 00:00:00 deterministic timestamp

const EXCLUDED_FILES_IN_ZIP = new Set(['template.json']);

function collectTemplateFiles(baseDir, currentDir = baseDir, entries = []) {
  for (const name of readdirSync(currentDir).sort()) {
    const full = join(currentDir, name);
    const st = statSync(full);
    if (st.isDirectory()) {
      collectTemplateFiles(baseDir, full, entries);
    } else {
      const rel = relative(baseDir, full).replace(/\\/g, '/');
      if (EXCLUDED_FILES_IN_ZIP.has(rel)) continue;
      entries.push({ path: rel, data: readFileSync(full) });
    }
  }
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

function createDeterministicZip(fileEntries) {
  const localChunks = [];
  const centralChunks = [];
  let offset = 0;

  for (const entry of fileEntries) {
    const nameBuf = Buffer.from(entry.path, 'utf8');
    const raw = entry.data;
    const crc = crc32(raw) >>> 0;
    const deflated = deflateRawSync(raw, { level: 9 });
    const useStore = deflated.length >= raw.length;
    const method = useStore ? 0 : 8;
    const payload = useStore ? raw : deflated;

    const local = Buffer.alloc(30 + nameBuf.length);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4); // version needed
    local.writeUInt16LE(0x0800, 6); // UTF-8 flag
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(FIXED_DOS_TIME, 10);
    local.writeUInt16LE(FIXED_DOS_DATE, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(payload.length, 18);
    local.writeUInt32LE(raw.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    nameBuf.copy(local, 30);

    localChunks.push(local, payload);

    const central = Buffer.alloc(46 + nameBuf.length);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE((3 << 8) | 20, 4); // UNIX version made by
    central.writeUInt16LE(20, 6); // version needed
    central.writeUInt16LE(0x0800, 8); // UTF-8 flag
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(FIXED_DOS_TIME, 12);
    central.writeUInt16LE(FIXED_DOS_DATE, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(payload.length, 20);
    central.writeUInt32LE(raw.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE((0o100644 << 16) >>> 0, 38); // regular file, non-symlink
    central.writeUInt32LE(offset, 42);
    nameBuf.copy(central, 46);

    centralChunks.push(central);
    offset += local.length + payload.length;
  }

  const centralDirBuf = Buffer.concat(centralChunks);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(fileEntries.length, 8);
  eocd.writeUInt16LE(fileEntries.length, 10);
  eocd.writeUInt32LE(centralDirBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localChunks, centralDirBuf, eocd]);
}

function runGit(args) {
  try {
    return execSync(`git ${args}`, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'] })
      .toString('utf8')
      .trim();
  } catch {
    return null;
  }
}

function getSourceRevisionSha() {
  return process.env.TEMPLATE_SOURCE_SHA || runGit('log -n 1 --format=%H -- templates') || 'uncommitted';
}

function getSourceTreeSha(subPath = 'templates') {
  return runGit(`rev-parse HEAD:${subPath}`);
}

export function buildCatalog() {
  const discovered = validateAllTemplates();
  mkdirSync(DIST_DIR, { recursive: true });

  const sourceCommitSha = getSourceRevisionSha();
  const sourceTreeSha = getSourceTreeSha('templates');
  const publicationCommitSha = process.env.TEMPLATE_COMMIT_SHA || null;
  const rootPkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
  const catalogEntries = [];
  const pinnedEntries = [];
  const activeTemplateDirs = new Set();

  for (const { domain, dirName, dirPath, manifestPath } of discovered) {
    const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
    const pkgPath = join(dirPath, 'package.json');
    const pkg = existsSync(pkgPath) ? JSON.parse(readFileSync(pkgPath, 'utf8')) : null;
    const files = collectTemplateFiles(dirPath);
    const zipBuffer = createDeterministicZip(files);

    const sha256 = createHash('sha256').update(zipBuffer).digest('hex');
    const uncompressedBytes = files.reduce((sum, f) => sum + f.data.length, 0);
    const archiveRelPath = `templates/${manifest.id}/${manifest.version}/${manifest.id}.zip`;
    const manifestRelPath = `templates/${manifest.id}/${manifest.version}/manifest.json`;

    const targetDir = join(DIST_DIR, 'templates', manifest.id, manifest.version);
    const zipDestPath = join(DIST_DIR, archiveRelPath);
    const manifestDestPath = join(DIST_DIR, manifestRelPath);
    activeTemplateDirs.add(`${manifest.id}/${manifest.version}`);
    mkdirSync(targetDir, { recursive: true });

    // Preserve existing immutable artifacts if archive bytes & checksum already match
    const existingMatches =
      existsSync(zipDestPath) &&
      existsSync(manifestDestPath) &&
      createHash('sha256').update(readFileSync(zipDestPath)).digest('hex') === sha256;

    if (!existingMatches) {
      writeFileSync(zipDestPath, zipBuffer);
      const itemSourceSha =
        runGit(`log -n 1 --format=%H -- templates/${domain}/${dirName}`) || sourceCommitSha;
      const itemTreeSha = getSourceTreeSha(`templates/${domain}/${dirName}`);
      const perTemplateManifest = {
        schemaVersion: 1,
        id: manifest.id,
        version: manifest.version,
        domain,
        archivePath: archiveRelPath,
        sha256,
        archiveSize: zipBuffer.length,
        uncompressedSize: uncompressedBytes,
        fileCount: files.length,
        files: files.map((f) => ({ path: f.path, size: f.data.length })),
        sourceCommitSha: itemSourceSha,
        ...(itemTreeSha ? { sourceTreeSha: itemTreeSha } : {}),
        ...(publicationCommitSha ? { publicationCommitSha } : {}),
      };
      writeFileSync(manifestDestPath, JSON.stringify(perTemplateManifest, null, 2) + '\n');
    }

    // Verify written ZIP checksum & size match before publishing catalog metadata
    const writtenZip = readFileSync(zipDestPath);
    const verifiedSha = createHash('sha256').update(writtenZip).digest('hex');
    if (verifiedSha !== sha256 || writtenZip.length !== zipBuffer.length) {
      throw new Error(`Checksum/size verification failed for ${archiveRelPath}`);
    }

    catalogEntries.push({
      id: manifest.id,
      version: manifest.version,
      aliases: manifest.aliases || [],
      name: manifest.name,
      title: manifest.title,
      description: manifest.description,
      kind: manifest.kind,
      domain,
      framework: manifest.framework,
      language: manifest.language,
      languageVariant: manifest.languageVariant,
      variants: manifest.variants || [manifest.language],
      variantGroup: manifest.variantGroup,
      category: manifest.category,
      categories: manifest.categories,
      difficulty: manifest.difficulty || 'beginner',
      author: manifest.author || 'GB Coder',
      license: manifest.license || 'MIT',
      supportStatus: manifest.supportStatus || 'ready',
      verificationStatus: manifest.verificationStatus,
      runtimeType: manifest.runtimeType || 'webcontainer',
      projectType: manifest.projectType,
      recommendedEditor: manifest.recommendedEditor,
      packageManager: manifest.packageManager || 'npm',
      entry: manifest.entry,
      dependencies: manifest.dependencies || pkg?.dependencies || {},
      devDependencies: manifest.devDependencies || pkg?.devDependencies || {},
      startupConfig: manifest.startupConfig,
      icon: manifest.icon || manifest.id,
      iconKey: manifest.iconKey || 'blocks',
      badge: manifest.badge,
      tags: manifest.tags || [],
      isOfficial: true,
      requiresBuildStep: Boolean(manifest.startupConfig?.requiresBuildStep),
      runtimeNotes: manifest.runtimeNotes || '',
      archivePath: archiveRelPath,
      manifestPath: manifestRelPath,
      sha256,
      archiveSize: zipBuffer.length,
      uncompressedSize: uncompressedBytes,
      fileCount: files.length,
    });

    pinnedEntries.push({
      id: manifest.id,
      version: manifest.version,
      sha256,
      archiveSize: zipBuffer.length,
      archivePath: archiveRelPath,
      verificationStatus: manifest.verificationStatus,
    });
  }

  const catalog = {
    schemaVersion: 1,
    catalogVersion: rootPkg.version,
    repository: 'girishlade111/GB-CODER-TEMPLATES',
    sourceCommitSha,
    ...(sourceTreeSha ? { sourceTreeSha } : {}),
    ...(publicationCommitSha ? { publicationCommitSha } : {}),
    commitSha: publicationCommitSha || sourceCommitSha,
    templateCount: catalogEntries.length,
    templates: catalogEntries,
  };

  writeFileSync(join(DIST_DIR, 'catalog.json'), JSON.stringify(catalog, null, 2) + '\n');
  writeFileSync(
    join(DIST_DIR, 'pinned-manifest.json'),
    JSON.stringify({ schemaVersion: 1, catalogVersion: rootPkg.version, templates: pinnedEntries }, null, 2) + '\n',
  );

  console.log(`Built ${catalogEntries.length} versioned ZIP artifacts and dist/catalog.json (source=${sourceCommitSha}).`);
  return catalog;
}

if (import.meta.url === `file:///${process.argv[1].replace(/\\/g, '/')}` || process.argv[1]?.endsWith('build-catalog.mjs')) {
  buildCatalog();
}
