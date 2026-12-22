import { artifactNames, type Release } from '../release';

interface GitHubAsset {
  name: string;
  size: number;
  state: string;
}
interface GitHubRelease {
  draft: boolean;
  prerelease: boolean;
  tag_name: string;
  published_at: string;
  assets: GitHubAsset[];
}

export async function fetchStableRelease(token?: string): Promise<Release> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'claudy-website',
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch('https://api.github.com/repos/lux0ra/claudy/releases/latest', {
    headers,
    signal: AbortSignal.timeout(4500),
  });
  if (!response.ok) throw new Error(`GitHub releases returned ${response.status}`);

  const release: GitHubRelease = await response.json();
  if (
    release.draft !== false ||
    release.prerelease !== false ||
    !/^v?\d+\.\d+\.\d+$/.test(release.tag_name) ||
    !Number.isFinite(Date.parse(release.published_at)) ||
    !Array.isArray(release.assets)
  ) {
    throw new Error('GitHub returned an invalid stable release');
  }

  const assets: Release['assets'] = {};
  for (const name of artifactNames) {
    const asset = release.assets.find((entry) => entry.name === name && entry.state === 'uploaded');
    if (asset && Number.isSafeInteger(asset.size) && asset.size > 0) assets[name] = asset.size;
  }
  return { tag: release.tag_name, publishedAt: release.published_at, assets };
}
