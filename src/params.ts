import { defineParams } from '@sveltejs/kit/params';

export const params = defineParams({
  ru: (value) => value === 'ru' ? value : undefined,
});
