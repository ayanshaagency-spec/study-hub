import test from 'node:test';
import assert from 'node:assert/strict';
import { authoringMethods, editorialChecks, validateEditorialReview } from './note-editorial.js';

const passingChecklist = Object.fromEntries(editorialChecks.map((key) => [key, true]));

test('editorial review accepts an approved note only with all checks and reviewer notes', () => {
  const result = validateEditorialReview({
    editorialStatus: 'approved',
    authoringMethod: 'ai_assisted',
    reviewerNotes: 'Checked against the syllabus and corrected the worked examples.',
    checklist: passingChecklist
  });
  assert.equal(result.error, undefined);
  assert.equal(result.value.editorialStatus, 'approved');
  assert.equal(result.value.authoringMethod, 'ai_assisted');
});

test('editorial review rejects approval when any academic or editorial check fails', () => {
  const checklist = { ...passingChecklist, academicAccuracy: false };
  const result = validateEditorialReview({
    editorialStatus: 'approved',
    reviewerNotes: 'Reviewed the note carefully.',
    checklist
  });
  assert.match(result.error, /every editorial checklist item/);
});

test('editorial review rejects unknown provenance and incomplete checklist values', () => {
  assert.match(validateEditorialReview({
    editorialStatus: 'draft',
    authoringMethod: 'human_written_by_ai',
    checklist: passingChecklist
  }).error, /provenance/);
  assert.match(validateEditorialReview({
    editorialStatus: 'draft',
    authoringMethod: authoringMethods[0],
    checklist: {}
  }).error, /must be true or false/);
});

test('drafts may retain unchecked items without claiming review completion', () => {
  const result = validateEditorialReview({
    editorialStatus: 'draft',
    authoringMethod: 'mixed',
    checklist: Object.fromEntries(editorialChecks.map((key) => [key, false]))
  });
  assert.equal(result.value.editorialStatus, 'draft');
});
