import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseNotebookText } from '../src/notebook-text.js';

test('separates English and Hindi numbered and bullet lists from surrounding paragraphs', () => {
  assert.deepEqual(parseNotebookText('Introduction\\n1. State |x|<ε.\\n2) Explain continuity.\\nसमाधान\\n१. सीमा लिखिए।\\n• फलन सतत है।\\nConclusion'), [
    { type: 'paragraph', lines: ['Introduction'] },
    { type: 'ordered', items: ['State |x|<ε.', 'Explain continuity.'] },
    { type: 'paragraph', lines: ['समाधान'] },
    { type: 'ordered', items: ['सीमा लिखिए।'] },
    { type: 'unordered', items: ['फलन सतत है।'] },
    { type: 'paragraph', lines: ['Conclusion'] }
  ]);
});

test('keeps literal mathematical text and normalizes actual line endings', () => {
  assert.deepEqual(parseNotebookText('1. f(x)=x²\\r\\n2. यदि f सतत है'), [
    { type: 'ordered', items: ['f(x)=x²', 'यदि f सतत है'] }
  ]);
});

test('preserves blank-line paragraph and list boundaries', () => {
  assert.deepEqual(parseNotebookText('First paragraph\\n\\nSecond paragraph\\n\\n- One\\n\\n- Two'), [
    { type: 'paragraph', lines: ['First paragraph'] },
    { type: 'paragraph', lines: ['Second paragraph'] },
    { type: 'unordered', items: ['One'] },
    { type: 'unordered', items: ['Two'] }
  ]);
});
