export const repository = 'https://github.com/lux0ra/claudy';
export const stableReleases = `${repository}/releases/latest`;
export const license = `${repository}/blob/main/LICENSE`;

export const docs = [
  {
    slug: 'installation',
    title: 'Installation',
    source: 'docs/INSTALL.md',
    summary: 'Linux setup, HTTPS and first run.',
  },
  {
    slug: 'configuration',
    title: 'Configuration',
    source: '.env.example',
    summary: 'Environment variables and storage modes.',
  },
  {
    slug: 'api',
    title: 'API',
    source: 'docs/API.md',
    summary: 'Uploads, tokens and client integrations.',
  },
  {
    slug: 'upgrade',
    title: 'Upgrade',
    source: 'docs/UPGRADE.md',
    summary: 'Signed updates, snapshots and rollback.',
  },
  {
    slug: 'oracle',
    title: 'Oracle Object Storage',
    source: 'docs/ORACLE.md',
    summary: 'Oracle authentication and bucket setup.',
  },
] as const;

export const publicPaths = ['/', '/docs', ...docs.map(({ slug }) => `/docs/${slug}`), '/changelog'];
