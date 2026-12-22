import { error } from '@sveltejs/kit';
import { docs } from '#lib/site';
import { renderDocument } from '#lib/server/documentation';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => docs.map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
  const entry = docs.find(({ slug }) => slug === params.slug);
  if (!entry) error(404, 'Document not found');
  return { slug: entry.slug, summary: entry.summary, document: renderDocument(entry.source) };
};
