import { repository } from './site';

export const architectures = [
  { id: 'amd64', label: 'AMD64' },
  { id: 'arm64', label: 'ARM64' },
] as const;
export type Architecture = (typeof architectures)[number]['id'];

export const artifactNames = [
  'claudy-linux-amd64',
  'claudy-linux-arm64',
  'install.sh',
  'checksums.txt',
  'checksums.txt.sig',
] as const;
type Artifact = (typeof artifactNames)[number];

export type Release = {
  tag: string;
  publishedAt: string;
  assets: Partial<Record<Artifact, number>>;
};

export type ReleaseResult = { release: Release; source: 'live' | 'cached' | 'snapshot' };

export const releaseUrl = (tag: string) => `${repository}/releases/tag/${tag}`;
export const assetBase = (tag: string) => `${repository}/releases/download/${tag}`;
export const assetUrl = (tag: string, name: Artifact) => `${assetBase(tag)}/${name}`;

function parseVersion(tag: string): number[] | null {
  const match = /^v?(\d+(?:\.\d+)*)$/.exec(tag.trim());
  return match ? match[1].split('.').map(Number) : null;
}

export function isNewerOrEqualRelease(candidate: Release, baseline: Release): boolean {
  const a = parseVersion(candidate.tag);
  const b = parseVersion(baseline.tag);
  if (a && b) {
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
      const diff = (a[i] ?? 0) - (b[i] ?? 0);
      if (diff !== 0) return diff > 0;
    }
    return true;
  }
  return Date.parse(candidate.publishedAt) >= Date.parse(baseline.publishedAt);
}
