import MarkdownIt from 'markdown-it';
import { docs, repository } from '#lib/site';
import snapshot from '../../../content/release.json';
import configExample from '../../../content/upstream/.env.example?raw';

const files = import.meta.glob('../../../content/upstream/**/*', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;
const markdown = new MarkdownIt({ html: false, linkify: true });

type Heading = { id: string; label: string };
type RenderContext = {
  source: string;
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
  for (const [index, token] of tokens.entries()) {
    if (token.type === 'heading_open') {
      const label = tokens[index + 1].children?.map((child) => child.content).join('') || '';
      const base =
        label
          .toLowerCase()
          .trim()
          .replace(/[^\p{L}\p{N}\s_-]/gu, '')
          .replace(/\s/g, '-') || 'section';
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
      const local = docs.find((doc) => doc.source === path);
      if (local) child.attrSet('href', `/docs/${local.slug}${target.hash}`);
      else if (path === 'CHANGELOG.md') child.attrSet('href', `/changelog${target.hash}`);
      else child.attrSet('href', target.href);
    }
  }
});

export function renderDocument(source: string) {
  const upstream =
    source === '.env.example' ? configExample : files[`../../../content/upstream/${source}`];
  if (!upstream) throw new Error(`Missing upstream document: ${source}`);

  let content = upstream;
  if (source === 'docs/INSTALL.md') {
    // The configuration parser and .env.example use OBJECT_PROVIDER.
    content = upstream.replaceAll('OBJECT_STORAGE_PROVIDER=s3', 'OBJECT_PROVIDER=s3');
  }
  if (source === '.env.example') {
    content = `# Configuration

Copy the upstream environment template into your service data directory as \`.env\`. The standard systemd installer uses \`/var/lib/claudy/.env\`. See the [installation guide](docs/INSTALL.md#option-b-headless-env-configuration) for headless setup and the [Oracle guide](docs/ORACLE.md) for Oracle Object Storage.

## Environment template

\`\`\`dotenv
${upstream.trimEnd()}
\`\`\`
`;
  }

  const context: RenderContext = { source, title: '', headings: [], used: new Set() };
  const html = markdown.render(content, context);
  return {
    html,
    title: context.title,
    headings: context.headings,
    sourceUrl: `${repository}/blob/${snapshot.tag}/${source}`,
    version: snapshot.tag,
  };
}
