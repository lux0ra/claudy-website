import type { Handle } from '@sveltejs/kit/hooks';
import { languageFromPath } from '#lib/i18n/locale';

export const handle: Handle = ({ event, resolve }) =>
  resolve(event, {
    transformPageChunk: ({ html }) =>
      html.replace('%claudy.lang%', languageFromPath(event.url.pathname)),
  });
