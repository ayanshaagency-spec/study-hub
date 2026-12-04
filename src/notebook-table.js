function isMarkdownSeparatorRow(cells) {
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function splitPipeRow(line) {
  const markdownRow = line.startsWith('|') && line.endsWith('|');
  const content = markdownRow ? line.slice(1, -1) : line;
  const delimiter = /\s+\|\s+/;

  if (delimiter.test(content)) return content.split(delimiter).map((cell) => cell.trim());
  return content.split('|').map((cell) => cell.trim());
}

export function parseNotebookTable(text) {
  if (typeof text !== 'string') return [];

  const lines = text.replace(/\\n/g, '\n').split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const pipeDelimited = lines[0]?.includes('|') ?? false;

  const rows = lines
    .map((line) => {
      return pipeDelimited ? splitPipeRow(line) : line.split('\t').map((cell) => cell.trim());
    })
    .filter((cells) => cells.length && !isMarkdownSeparatorRow(cells));

  const columnCount = Math.max(...rows.map((row) => row.length));
  return rows.map((row) => [...row, ...Array(columnCount - row.length).fill('')]);
}
