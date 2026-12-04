import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseNotebookTable } from '../src/notebook-table.js';

test('parses pipe-delimited rows and optional Markdown separators', () => {
  assert.deepEqual(parseNotebookTable('| Test | Typical clue | Conclusion |\\n| --- | :---: | ---: |\\n| Ratio | factorials | L<1 converges |'), [
    ['Test', 'Typical clue', 'Conclusion'],
    ['Ratio', 'factorials', 'L<1 converges']
  ]);
});

test('continues to parse legacy tab-delimited rows', () => {
  assert.deepEqual(parseNotebookTable('Term\tDefinition\nConvergent sequence\tEvery ε>0 admits N such that |aₙ−L|<ε'), [
    ['Term', 'Definition'],
    ['Convergent sequence', 'Every ε>0 admits N such that |aₙ−L|<ε']
  ]);
});

test('preserves absolute-value bars within cells and aligns every row to the header', () => {
  assert.deepEqual(parseNotebookTable('Method | Check | Example\\nOne-sided | Compare limits | |x|/x at 0\\nSequence | Test values'), [
    ['Method', 'Check', 'Example'],
    ['One-sided', 'Compare limits', '|x|/x at 0'],
    ['Sequence', 'Test values', '']
  ]);
});

test('parses Markdown table rows without losing headers or columns', () => {
  assert.deepEqual(parseNotebookTable('| Theorem | Condition | Conclusion |\\n| --- | --- | --- |\\n| Boundedness | Continuous on [a,b] | f is bounded |'), [
    ['Theorem', 'Condition', 'Conclusion'],
    ['Boundedness', 'Continuous on [a,b]', 'f is bounded']
  ]);
});
