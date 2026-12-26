export const editorialStatuses = Object.freeze(['draft', 'reviewed', 'approved']);
export const authoringMethods = Object.freeze(['ai_assisted', 'human_authored', 'mixed', 'unknown']);
export const editorialChecks = Object.freeze([
  'academicAccuracy',
  'syllabusAlignment',
  'naturalLanguage',
  'bilingualParity',
  'examplesAndSolutions',
  'formulasAndDerivations',
  'diagramsAndLabels',
  'examReadiness',
  'sourceCitation'
]);

export function validateEditorialReview(input = {}) {
  const editorialStatus = input.editorialStatus;
  const authoringMethod = input.authoringMethod ?? 'unknown';
  const reviewerNotes = input.reviewerNotes ?? '';
  const checklist = input.checklist;

  if (!editorialStatuses.includes(editorialStatus)) {
    return { error: 'Editorial status must be draft, reviewed, or approved.' };
  }
  if (!authoringMethods.includes(authoringMethod)) {
    return { error: 'Choose a valid content provenance value.' };
  }
  if (typeof reviewerNotes !== 'string' || reviewerNotes.length > 4000) {
    return { error: 'Reviewer notes must be text under 4000 characters.' };
  }
  if (!checklist || typeof checklist !== 'object' || Array.isArray(checklist)) {
    return { error: 'Provide the editorial checklist.' };
  }
  for (const key of editorialChecks) {
    if (typeof checklist[key] !== 'boolean') {
      return { error: `Editorial checklist item "${key}" must be true or false.` };
    }
  }
  const allPassed = editorialChecks.every((key) => checklist[key] === true);
  if (editorialStatus !== 'draft' && !allPassed) {
    return { error: 'Reviewed or approved notes require every editorial checklist item to pass.' };
  }
  if (editorialStatus === 'approved' && reviewerNotes.trim().length < 10) {
    return { error: 'Approved notes require a meaningful reviewer note (at least 10 characters).' };
  }
  return {
    value: {
      editorialStatus,
      authoringMethod,
      reviewerNotes: reviewerNotes.trim(),
      checklist: Object.fromEntries(editorialChecks.map((key) => [key, checklist[key]]))
    }
  };
}
