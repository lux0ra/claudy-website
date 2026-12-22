import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
  PUBLIC_SITE_URL: {
    public: true,
    static: true,
    schema(value) {
      if (!value?.trim()) return '';
      const url = new URL(value.trim());
      if (
        !['http:', 'https:'].includes(url.protocol) ||
        url.username ||
        url.password ||
        url.pathname !== '/' ||
        url.search ||
        url.hash
      ) {
        throw new Error('PUBLIC_SITE_URL must be an HTTP(S) origin.');
      }
      return url.origin;
    },
  },
  GITHUB_TOKEN: {
    schema: (value) => value || undefined,
  },
});
