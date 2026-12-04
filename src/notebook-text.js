const listMarker = /^\s*(?:(?<bullet>[-*•▪◦])\s+|(?<number>[\p{N}]+)[.)]\s+)(?<text>.*)$/u;

function getListItem(line) {
  const match = line.match(listMarker);
  if (!match) return null;
  return {
    type: match.groups.number ? 'ordered' : 'unordered',
    text: match.groups.text
  };
}

export function parseNotebookText(text) {
  if (typeof text !== 'string') return [];

  const lines = text.replace(/\\r\\n/g, '\n').replace(/\\n/g, '\n')
    .replace(/\r\n?/g, '\n').split('\n');
  const sections = [];
  let separated = false;

  for (const line of lines) {
    if (!line.trim()) {
      separated = true;
      continue;
    }

    const item = getListItem(line);
    const current = sections.at(-1);
    if (item) {
      if (!separated && current?.type === item.type && current.type !== 'paragraph') {
        current.items.push(item.text);
      } else {
        sections.push({ type: item.type, items: [item.text] });
      }
    } else if (!separated && current?.type === 'paragraph') {
      current.lines.push(line);
    } else {
      sections.push({ type: 'paragraph', lines: [line] });
    }
    separated = false;
  }

  return sections;
}
