import { fetchStableRelease } from '../src/lib/server/github';
import { docs } from '../src/lib/site';

const release = await fetchStableRelease(process.env.GITHUB_TOKEN);
const files = new Set([
  ...docs.flatMap(({ source }) => Object.values(source)),
  'CHANGELOG.md',
  'NOTICE',
  'LICENSE',
]);
const raw = 'https://raw.githubusercontent.com/lux0ra/claudy';

const results = await Promise.all(
  Array.from(files, async (path) => {
    const response = await fetch(`${raw}/${release.tag}/${path}`, {
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error(`${path}: ${response.status}`);
    return [path, await response.text()] as const;
  }),
);

for (const [path, markdown] of results) await Bun.write(`content/upstream/${path}`, markdown);
await Bun.write('content/release.json', JSON.stringify(release, null, 2) + '\n');
console.log(`Synced Claudy ${release.tag}`);
