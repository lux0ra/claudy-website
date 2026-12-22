import { error } from '@sveltejs/kit';
import { docs } from '#lib/site';
import { renderDocument } from '#lib/server/documentation';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const entry = docs.find(({ slug }) => slug === params.slug);
  if (!entry) error(404);
  return { slug: entry.slug, document: renderDocument(entry.source, params.lang ?? 'en') };
};
