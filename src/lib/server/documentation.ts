import MarkdownIt from 'markdown-it';
import { localizedPath, type Language } from '#lib/i18n/locale';
import { docs, repository } from '#lib/site';
import snapshot from '../../../content/release.json';
import configExample from '../../../content/upstream/.env.example?raw';
import configEn from '../../../content/configuration.en.md?raw';
import configRu from '../../../content/configuration.ru.md?raw';

const files = import.meta.glob<string>(
  ['../../../content/upstream/docs/**/*.md', '../../../content/upstream/CHANGELOG.md'],
  { eager: true, query: '?raw', import: 'default' },
);
const markdown = new MarkdownIt({ html: false, linkify: true });

type Heading = { id: string; label: string };
type RenderContext = {
  source: string;
  language: Language;
  canonical?: string[];
  title: string;
  headings: Heading[];
  used: Set<string>;
};

markdown.block.ruler.before('paragraph', 'claudy-details', (state, line, end, silent) => {
  const read = (index: number) =>
    state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]).trim();
  const text = read(line);
  if (text === '</details>') {
    if (!silent) {
      state.push('details_close', 'details', -1);
      state.line = line + 1;
    }
    return true;
  }
  if (text !== '<details>' || line + 1 >= end) return false;
  const summary = read(line + 1).match(/^<summary>([^<>]+)<\/summary>$/);
  if (!summary) return false;
  if (!silent) {
    state.push('details_open', 'details', 1);
    state.push('summary_open', 'summary', 1);
    state.push('text', '', 0).content = summary[1];
    state.push('summary_close', 'summary', -1);
    state.line = line + 2;
  }
  return true;
});

markdown.core.ruler.push('documentation-links', ({ tokens, env: state }) => {
  const env = state as RenderContext;
  let headingIndex = 0;
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open') {
      const label = tokens[index + 1].children?.map((child) => child.content).join('') || '';
      const base =
        env.canonical?.[headingIndex++] ||
        label
          .toLowerCase()
          .trim()
          .replace(/[^\p{L}\p{N}\s_-]/gu, '')
          .replace(/\s/g, '-') ||
        'section';
      let id = base;
      let suffix = 1;
      while (env.used.has(id)) id = `${base}-${suffix++}`;
      env.used.add(id);
      token.attrSet('id', id);
      if (token.tag === 'h1') env.title = label;
      if (token.tag === 'h2') env.headings.push({ id, label });
    }

    for (const child of token.children ?? []) {
      if (child.type !== 'link_open') continue;
      const href = child.attrGet('href');
      if (
        typeof href !== 'string' ||
        !href ||
        href.startsWith('#') ||
        /^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)
      )
        continue;
      const root = `${repository}/blob/${snapshot.tag}/`;
      const target = new URL(href, root + env.source);
      if (!target.href.startsWith(root)) {
        child.attrSet('href', target.href);
        continue;
      }
      const path = decodeURIComponent(target.pathname.slice(new URL(root).pathname.length));
      const local = docs.find(({ source }) => source.en === path || source.ru === path);
      if (local)
        child.attrSet('href', localizedPath(env.language, `/docs/${local.slug}`) + target.hash);
      else if (path === 'CHANGELOG.md')
        child.attrSet('href', localizedPath(env.language, '/changelog') + target.hash);
      else child.attrSet('href', target.href);
    }
  }
});

type DocSource = (typeof docs)[number]['source'];

function readDocument(source: string, language: Language) {
  if (source === '.env.example') {
    const intro = language === 'ru' ? configRu : configEn;
    return intro + '\n```dotenv\n' + configExample.trimEnd() + '\n```\n';
  }

  const upstream = files[`../../../content/upstream/${source}`];
  if (!upstream) throw new Error(`Missing upstream document: ${source}`);
  const content = upstream.replace(
    /^(?:\*\*English\*\* · \[Русский\]\([^\n]*\)|\[English\]\([^\n]*\) · \*\*Русский\*\*)\s*$/m,
    '',
  );
  // The configuration parser and .env.example use OBJECT_PROVIDER.
  return source.endsWith('/INSTALL.md')
    ? content.replaceAll('OBJECT_STORAGE_PROVIDER=s3', 'OBJECT_PROVIDER=s3')
    : content;
}

function parse(content: string, source: string, language: Language, canonical?: string[]) {
  const context: RenderContext = {
    source,
    language,
    canonical,
    title: '',
    headings: [],
    used: new Set(),
  };
  const tokens = markdown.parse(content, context);
  return { context, tokens, headings: tokens.filter((token) => token.type === 'heading_open') };
}

export function renderDocument(sources: DocSource, language: Language) {
  const source = sources[language];
  const content = readDocument(source, language);
  let result = parse(content, source, language);

  if (language === 'ru') {
    const english = parse(readDocument(sources.en, 'en'), sources.en, 'en');
    const sameStructure =
      english.headings.length === result.headings.length &&
      english.headings.every((heading, index) => heading.tag === result.headings[index].tag);

    // Keep fragment links stable between languages while the source headings align.
    if (sameStructure) {
      const ids = english.headings.map((heading) => String(heading.attrGet('id')));
      result = parse(content, source, language, ids);
    }
  }

  return {
    html: markdown.renderer.render(result.tokens, markdown.options, result.context),
    title: result.context.title,
    headings: result.context.headings,
    sourceUrl: `${repository}/blob/${snapshot.tag}/${source}`,
    version: snapshot.tag,
  };
}

export function renderChangelog(language: Language) {
  const source = 'CHANGELOG.md';
  const upstream = readDocument(source, language);
  const beginning = upstream.search(/^## /m);
  const content = beginning >= 0 ? upstream.slice(beginning) : upstream;
  const { context, tokens } = parse(content, source, language);
  return {
    html: markdown.renderer.render(tokens, markdown.options, context),
    title: '',
    headings: context.headings,
    sourceUrl: `${repository}/blob/${snapshot.tag}/${source}`,
    version: snapshot.tag,
  };
}
