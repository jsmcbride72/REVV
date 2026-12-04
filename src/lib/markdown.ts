function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function inline(value: string): string {
  return escapeHtml(value)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noreferrer">$1</a>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

type ColumnAlign = 'left' | 'center' | 'right' | null;

function splitTableRow(line: string): string[] {
  let inner = line.trim();
  if (inner.startsWith('|')) inner = inner.slice(1);
  if (inner.endsWith('|')) inner = inner.slice(0, -1);

  const cells: string[] = [];
  let current = '';
  for (let i = 0; i < inner.length; i += 1) {
    const char = inner[i];
    if (char === '\\' && inner[i + 1] === '|') {
      current += '|';
      i += 1;
      continue;
    }
    if (char === '|') {
      cells.push(current.trim());
      current = '';
      continue;
    }
    current += char;
  }
  cells.push(current.trim());
  return cells;
}

function isPipeRow(line: string): boolean {
  const trimmed = line.trim();
  return trimmed.startsWith('|') && trimmed.endsWith('|') && trimmed.includes('|', 1);
}

function columnAlign(cell: string): ColumnAlign {
  const left = cell.startsWith(':');
  const right = cell.endsWith(':');
  if (left && right) return 'center';
  if (right) return 'right';
  if (left) return 'left';
  return null;
}

function isSeparatorRow(line: string): boolean {
  if (!isPipeRow(line)) return false;
  const cells = splitTableRow(line);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function padCells(cells: string[], columns: number): string[] {
  const next = cells.slice(0, columns);
  while (next.length < columns) next.push('');
  return next;
}

function tableCell(tag: 'th' | 'td', value: string, align: ColumnAlign): string {
  const alignAttr = align === 'center' || align === 'right' ? ` style="text-align:${align}"` : '';
  return `<${tag}${alignAttr}>${inline(value)}</${tag}>`;
}

function renderTable(header: string[], aligns: ColumnAlign[], body: string[][]): string {
  const head = header.map((cell, index) => tableCell('th', cell, aligns[index] ?? null)).join('');
  const rows = body
    .map((row) => `<tr>${row.map((cell, index) => tableCell('td', cell, aligns[index] ?? null)).join('')}</tr>`)
    .join('');
  return `<div class="blog-table" tabindex="0"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];
  let index = 0;

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (list.length === 0) return;
    html.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`);
    list = [];
  };

  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (isPipeRow(trimmed) && index + 1 < lines.length && isSeparatorRow(lines[index + 1])) {
      flushParagraph();
      flushList();
      const separator = splitTableRow(lines[index + 1]);
      const columns = separator.length;
      const aligns = separator.map(columnAlign);
      const header = padCells(splitTableRow(trimmed), columns);
      const body: string[][] = [];
      index += 2;
      while (index < lines.length && isPipeRow(lines[index]) && !isSeparatorRow(lines[index])) {
        body.push(padCells(splitTableRow(lines[index]), columns));
        index += 1;
      }
      html.push(renderTable(header, aligns, body));
      continue;
    }

    index += 1;

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = /^(#{2,3})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }

    const image = /^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/.exec(trimmed);
    if (image) {
      flushParagraph();
      flushList();
      const alt = escapeHtml(image[1]);
      const src = escapeHtml(image[2]);
      const caption = image[3] ? `<figcaption>${inline(image[3])}</figcaption>` : '';
      html.push(`<figure class="blog-figure"><img src="${src}" alt="${alt}" loading="lazy" />${caption}</figure>`);
      continue;
    }

    if (trimmed.startsWith('> ')) {
      flushParagraph();
      flushList();
      html.push(`<blockquote><p>${inline(trimmed.slice(2))}</p></blockquote>`);
      continue;
    }

    if (trimmed.startsWith('- ')) {
      flushParagraph();
      list.push(trimmed.slice(2));
      continue;
    }

    flushList();
    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  return html.join('\n');
}
