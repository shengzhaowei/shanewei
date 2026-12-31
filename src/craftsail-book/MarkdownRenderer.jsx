import React from 'react';
import { Link } from '../components/Link';
import { Heading } from '../PostLayout';

/* ==========================================================================
   轻量零依赖 Markdown 渲染器（专为 craftsail-book 长文与表格/代码块定制）
   支持：h2/h3/h4 标题自动生成 TOC ID、段落、行内加粗/斜体/代码/删除线/链接/图片、
   围栏代码块、GFM 表格、引用块、有序/无序列表、分隔线。
   ========================================================================== */

const slugifyHeading = (text, index) => {
  const clean = text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_~]/g, '')
    .trim();
  const ascii = clean
    .toLowerCase()
    .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return ascii ? `sec-${index}-${ascii.slice(0, 28)}` : `sec-${index}`;
};

const stripInlineMarkdown = (text) =>
  text
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/\\([\\`*_{}[\]()#+\-.!])/g, '$1')
    .trim();

const resolveImageSrc = (rawSrc) => {
  if (rawSrc.startsWith('__PUBLIC__/')) {
    return `/${rawSrc.slice('__PUBLIC__/'.length)}`;
  }
  return rawSrc;
};

export function extractMarkdownToc(markdown) {
  const lines = (markdown || '').replace(/\r\n/g, '\n').split('\n');
  const toc = [];
  let inFence = false;
  let headingIdx = 0;

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!match) continue;
    const level = match[1].length;
    const rawTitle = match[2].replace(/\s+#+\s*$/, '');
    const label = stripInlineMarkdown(rawTitle);
    const id = slugifyHeading(label, headingIdx++);
    if (level === 2) {
      toc.push({ id, label, children: [] });
    } else if (level === 3) {
      if (toc.length > 0) {
        toc[toc.length - 1].children.push({ id, label });
      } else {
        toc.push({ id, label, children: [] });
      }
    }
  }

  return toc.map((item) =>
    item.children && item.children.length > 0
      ? item
      : { id: item.id, label: item.label }
  );
}

// 原文用的是 GitHub 风格的站内锚点（#1-文档用途），换成本站标题实际的 id
const githubSlug = (label) => label.toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').trim().replace(/\s/g, '-');
const resolveAnchors = (markdown) => {
  const ids = new Map(extractMarkdownToc(markdown)
    .flatMap((item) => [item, ...(item.children || [])])
    .map(({ label, id }) => [githubSlug(label), id]));
  return markdown.replace(/\]\(#([^)]+)\)/g, (link, slug) => (ids.has(slug) ? `](#${ids.get(slug)})` : link));
};

const INLINE_TOKEN_SOURCE =
  '!\\[([^\\]]*)\\]\\(([^)]+)\\)|\\[([^\\]]+)\\]\\(([^)]+)\\)|`([^`]+)`|\\*\\*([^*]+)\\*\\*|~~([^~]+)~~|\\*([^*]+)\\*';

function renderInline(text, keyPrefix = 'in') {
  if (!text) return null;
  const unescaped = text.replace(/\\([\\`*_{}[\]()#+\-.!])/g, '$1');
  const tokenRe = new RegExp(INLINE_TOKEN_SOURCE, 'g');
  const out = [];
  let lastIndex = 0;
  let match;
  let idx = 0;

  while ((match = tokenRe.exec(unescaped)) !== null) {
    if (match.index > lastIndex) {
      out.push(unescaped.slice(lastIndex, match.index));
    }

    const k = `${keyPrefix}-${idx++}`;
    if (match[1] !== undefined && match[2] !== undefined) {
      // Image
      out.push(
        <img
          key={k}
          src={resolveImageSrc(match[2].trim())}
          alt={match[1] || '插图'}
          loading="lazy"
          decoding="async"
        />
      );
    } else if (match[3] !== undefined && match[4] !== undefined) {
      // Link
      const label = match[3];
      const href = match[4].trim();
      if (href.startsWith('/')) {
        out.push(
          <Link key={k} to={href}>
            {renderInline(label, `${k}-l`)}
          </Link>
        );
      } else if (href.startsWith('#')) {
        out.push(
          <a key={k} href={href}>
            {renderInline(label, `${k}-a`)}
          </a>
        );
      } else {
        out.push(
          <a key={k} href={href} target="_blank" rel="noopener noreferrer">
            {renderInline(label, `${k}-e`)}
          </a>
        );
      }
    } else if (match[5] !== undefined) {
      out.push(<code key={k}>{match[5]}</code>);
    } else if (match[6] !== undefined) {
      out.push(<strong key={k}>{renderInline(match[6], `${k}-b`)}</strong>);
    } else if (match[7] !== undefined) {
      out.push(<del key={k}>{renderInline(match[7], `${k}-d`)}</del>);
    } else if (match[8] !== undefined) {
      out.push(<em key={k}>{renderInline(match[8], `${k}-i`)}</em>);
    }

    lastIndex = tokenRe.lastIndex;
  }

  if (lastIndex < unescaped.length) {
    out.push(unescaped.slice(lastIndex));
  }
  return out;
}

const isTableSeparator = (line) =>
  /^\s*\|?(\s*:?-{3,}:?\s*\|)+\s*:?-{3,}:?\s*\|?\s*$/.test(line);

const splitTableRow = (line) => {
  let trimmed = line.trim();
  if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
  if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
  return trimmed.split('|').map((cell) => cell.trim());
};

export function MarkdownRenderer({ content }) {
  const lines = resolveAnchors(content || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let i = 0;
  let headingIdx = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Blank line
    if (/^\s*$/.test(line)) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^\s*(?:---+|___+|\*\*\*+)\s*$/.test(line)) {
      blocks.push(<hr key={`b-${blockKey++}`} className="ed-md-hr" />);
      i++;
      continue;
    }

    // Fenced code block
    const fenceMatch = line.match(/^\s*```(\S*)/);
    if (fenceMatch) {
      const lang = fenceMatch[1] || '';
      const codeLines = [];
      i++;
      while (i < lines.length && !/^\s*```\s*$/.test(lines[i])) {
        codeLines.push(lines[i]);
        i++;
      }
      if (i < lines.length) i++;
      blocks.push(
        <pre key={`b-${blockKey++}`} data-lang={lang || undefined}>
          <code>{codeLines.join('\n')}</code>
        </pre>
      );
      continue;
    }

    // Heading (# / ## / ### / ####)
    const headMatch = line.match(/^(#{1,4})\s+(.+?)\s*$/);
    if (headMatch) {
      const level = headMatch[1].length;
      const rawTitle = headMatch[2].replace(/\s+#+\s*$/, '');
      const cleanLabel = stripInlineMarkdown(rawTitle);
      if (level === 2 || level === 3) {
        const id = slugifyHeading(cleanLabel, headingIdx++);
        blocks.push(
          <Heading key={`b-${blockKey++}`} id={id} level={level}>
            {renderInline(rawTitle, `h-${blockKey}`)}
          </Heading>
        );
      } else {
        blocks.push(
          <h4 key={`b-${blockKey++}`} className="ed-md-h4">
            {renderInline(rawTitle, `h4-${blockKey}`)}
          </h4>
        );
      }
      i++;
      continue;
    }

    // Standalone image line
    const imgOnly = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
    if (imgOnly) {
      blocks.push(
        <figure key={`b-${blockKey++}`} className="ed-md-figure">
          <img
            src={resolveImageSrc(imgOnly[2].trim())}
            alt={imgOnly[1] || '插图'}
            loading="lazy"
            decoding="async"
          />
          {imgOnly[1] && imgOnly[1] !== 'image' ? (
            <figcaption>{imgOnly[1]}</figcaption>
          ) : null}
        </figure>
      );
      i++;
      continue;
    }

    // GFM Table
    if (
      line.includes('|') &&
      i + 1 < lines.length &&
      isTableSeparator(lines[i + 1])
    ) {
      const headers = splitTableRow(line);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].includes('|') && !/^\s*$/.test(lines[i])) {
        rows.push(splitTableRow(lines[i]));
        i++;
      }
      const k = blockKey++;
      blocks.push(
        <div key={`b-${k}`} className="ed-md-table-wrap">
          <table className="ed-md-table">
            <thead>
              <tr>
                {headers.map((h, ci) => (
                  <th key={`th-${ci}`}>{renderInline(h, `th-${k}-${ci}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={`tr-${ri}`}>
                  {headers.map((_, ci) => (
                    <td key={`td-${ci}`}>
                      {renderInline(row[ci] || '', `td-${k}-${ri}-${ci}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Blockquote
    if (/^\s*>\s?/.test(line)) {
      const qLines = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) {
        qLines.push(lines[i].replace(/^\s*>\s?/, ''));
        i++;
      }
      const k = blockKey++;
      const paragraphs = qLines
        .join('\n')
        .split(/\n{2,}/)
        .filter((p) => p.trim());
      blocks.push(
        <blockquote key={`b-${k}`}>
          {paragraphs.map((p, pi) => (
            <p key={`qp-${pi}`}>{renderInline(p.replace(/\n/g, ' '), `q-${k}-${pi}`)}</p>
          ))}
        </blockquote>
      );
      continue;
    }

    // Unordered list
    if (/^\s*[-*+]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*+]\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*[-*+]\s+/, '');
        i++;
        while (
          i < lines.length &&
          !/^\s*$/.test(lines[i]) &&
          !/^\s*[-*+]\s+/.test(lines[i]) &&
          !/^\s*\d+\.\s+/.test(lines[i]) &&
          !/^\s*(#{1,4}\s|```|>|\|)/.test(lines[i])
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push(itemText);
      }
      const k = blockKey++;
      blocks.push(
        <ul key={`b-${k}`}>
          {items.map((item, idx) => (
            <li key={`li-${idx}`}>{renderInline(item, `ul-${k}-${idx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        let itemText = lines[i].replace(/^\s*\d+\.\s+/, '');
        i++;
        while (
          i < lines.length &&
          !/^\s*$/.test(lines[i]) &&
          !/^\s*\d+\.\s+/.test(lines[i]) &&
          !/^\s*[-*+]\s+/.test(lines[i]) &&
          !/^\s*(#{1,4}\s|```|>|\|)/.test(lines[i])
        ) {
          itemText += ' ' + lines[i].trim();
          i++;
        }
        items.push(itemText);
      }
      const k = blockKey++;
      blocks.push(
        <ol key={`b-${k}`} className="ed-md-ol">
          {items.map((item, idx) => (
            <li key={`oli-${idx}`}>{renderInline(item, `ol-${k}-${idx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    // Regular paragraph
    const paraLines = [];
    while (
      i < lines.length &&
      !/^\s*$/.test(lines[i]) &&
      !/^\s*(#{1,4}\s|```|>|[-*+]\s|\d+\.\s|(?:---+|___+|\*\*\*+)\s*$)/.test(lines[i]) &&
      !(lines[i].includes('|') && i + 1 < lines.length && isTableSeparator(lines[i + 1]))
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      const k = blockKey++;
      blocks.push(<p key={`b-${k}`}>{renderInline(paraLines.join(' '), `p-${k}`)}</p>);
    } else {
      i++;
    }
  }

  return <React.Fragment>{blocks}</React.Fragment>;
}

export default MarkdownRenderer;
