import { repository } from './site';

export const architectures = [
  { id: 'amd64', label: 'AMD64', description: 'x86-64 · Intel / AMD' },
  { id: 'arm64', label: 'ARM64', description: 'AArch64 · 64-bit ARM' },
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
