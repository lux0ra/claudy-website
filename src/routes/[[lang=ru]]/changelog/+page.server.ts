import { renderChangelog } from '#lib/server/documentation';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => ({
  document: renderChangelog(params.lang ?? 'en'),
});
