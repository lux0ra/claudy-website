import { GITHUB_TOKEN } from '$app/env/private';
import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import snapshot from '../../../../content/release.json';
import { isNewerOrEqualRelease, type ReleaseResult } from '#lib/release';
import { fetchStableRelease } from '#lib/server/github';

export const prerender = false;
const freshFor = 30 * 60;
const retryAfter = 2 * 60;
const retainFor = 7 * 24 * 60 * 60;

type Entry = ReleaseResult & { checkedAt: number; refreshAt: number };
let localEntry: Entry | undefined;
let refresh: Promise<Entry> | undefined;

export const GET: RequestHandler = async ({ url }) => {
  // A fixed key ignores arbitrary query strings and shares the cache within a Cloudflare colo.
  const key = new Request(new URL('/api/release', url.origin));
  const edge =
    typeof caches === 'undefined'
      ? undefined
      : await caches.open('claudy-releases').catch(() => undefined);
  const stored = await edge
    ?.match(key)
    .then((response) => response?.json() as Promise<Entry> | undefined)
    .catch(() => undefined);
  const candidate = stored ?? localEntry;
  const previous =
    candidate && isNewerOrEqualRelease(candidate.release, snapshot) ? candidate : undefined;

  if (previous && Date.now() < previous.refreshAt) return respond(previous);

  refresh ??= (async () => {
    const now = Date.now();
    let entry: Entry;
    try {
      const release = await fetchStableRelease(GITHUB_TOKEN);
      entry = isNewerOrEqualRelease(release, snapshot)
        ? { release, source: 'live', checkedAt: now, refreshAt: now + freshFor * 1000 }
        : { release: snapshot, source: 'snapshot', checkedAt: now, refreshAt: now + retryAfter * 1000 };
    } catch {
      const retained =
        previous?.source !== 'snapshot' && previous && now - previous.checkedAt < retainFor * 1000;
      entry = retained
        ? { ...previous, source: 'cached', refreshAt: now + retryAfter * 1000 }
        : {
            release: snapshot,
            source: 'snapshot',
            checkedAt: now,
            refreshAt: now + retryAfter * 1000,
          };
    }

    localEntry = entry;
    await edge
      ?.put(key, json(entry, { headers: { 'cache-control': `public, max-age=${retainFor}` } }))
      .catch(() => {});
    return entry;
  })().finally(() => {
    refresh = undefined;
  });

  return respond(await refresh);
};

function respond({ release, source, refreshAt }: Entry) {
  const maxAge = Math.max(0, Math.floor((refreshAt - Date.now()) / 1000));
  return json({ release, source } satisfies ReleaseResult, {
    headers: {
      'cache-control': `public, max-age=${maxAge}`,
      'x-robots-tag': 'noindex',
    },
  });
}
