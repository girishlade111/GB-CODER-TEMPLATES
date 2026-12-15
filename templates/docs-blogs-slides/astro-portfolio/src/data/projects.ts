export interface PortfolioProject {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  outcome: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'telemetry-console',
    title: 'Edge Telemetry Console',
    year: '2026',
    summary: 'Real-time log inspection interface with keyboard-driven filtering and low-overhead SSE streaming.',
    stack: ['TypeScript', 'Astro', 'Web Streams'],
    outcome: 'Cut trace investigation triage time cleanly across staging clusters.',
  },
  {
    slug: 'design-token-compiler',
    title: 'Design Token Compiler',
    year: '2025',
    summary: 'Deterministic token pipeline generating CSS custom properties and WCAG contrast matrices.',
    stack: ['Node.js', 'CSS Custom Properties', 'Vitest'],
    outcome: 'Standardized light and dark palettes across multi-brand interfaces.',
  },
  {
    slug: 'docs-search-index',
    title: 'Static Docs Search Index',
    year: '2025',
    summary: 'Offline-first documentation index with instant client filtering and compact JSON chunks.',
    stack: ['Astro', 'Markdown', 'MiniSearch'],
    outcome: 'Zero third-party search latency or API credentials needed.',
  },
];
