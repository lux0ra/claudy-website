import { renderDocument } from '#lib/server/documentation';

export const load = () => ({ document: renderDocument('CHANGELOG.md') });
