# Study Hub — Project Status

Last updated: 2026-12-26

## Repository protection
- Repository: https://github.com/ayanshaagency-spec/study-hub
- Architecture retained: React + Vite, Express, Node.js, SQLite.
- No production database was opened, reset, migrated, replaced, or modified during this work.
- No student records, accounts, passwords, bookmarks, progress, attempts, published notes, secrets, or deployment settings were changed.
- No PR was merged and no deployment was performed.

## Current working branch
- Branch: feat/zoology-semester1-unit2-notes
- Latest implementation commit before this status update: 116d2d99da629424bd4dc5cf1a49a78f6e89e721
- Work is stacked on feat/zoology-semester1-unit1-notes.

## Pull requests
- PR #11 — Editorial publication gate and Botany Semester I Units I–VII drafts. Open, not merged. Previously verified CI run #51 passed.
- PR #12 — Zoology Semester I Unit I bilingual draft. Open, not merged. Stacked on PR #11.
- PR #13 — Remove the main-only pull_request branch filter so stacked feature-target PRs can run CI. Open, not merged. CI run #52 passed for the workflow change.
- PR #14 — Draft integration-validation PR targeting main. Open, draft, not merged. Includes PR #11, PR #12 and Zoology Unit II work so current main-target CI can validate the combined stack.
- PR #14 CI run 51936713484 completed successfully after correcting the Zoology paper-code lookup. npm ci, npm test and npm run build passed.

## Completed in this work session
1. Rechecked PR #11, #12 and #13 states, bases, heads and merge status.
2. Confirmed PR #12 is stacked on PR #11.
3. Confirmed the current CI workflow only ran pull requests targeting main; PR #13 proposes removing that target restriction.
4. Added Zoology Semester I Unit II bilingual draft content in server/zoology-unit2.js.
5. Added an idempotent Unit II seeder that links to the existing Semester I Zoology theory paper and refuses to overwrite notes whose status is not draft/provisional.
6. Wired Unit II seeding into server/db.js.
7. Added an integration test for content, draft/provisional status and idempotence.
8. Corrected the Unit I and Unit II seeders to match the actual stored university paper_code 0120501. The course-code reference B050101T is not the value stored in syllabus_papers.paper_code.
9. Re-ran the combined integration CI: tests and frontend build passed.

## Academic content status
- B.Sc. subject catalog maps Mathematics, Physics, Chemistry, Botany and Zoology across Semesters I–VI (PR #9 already merged).
- Botany Semester I Units I–VII exist as AI-assisted draft/provisional content in PR #11; not human-reviewed or published.
- Zoology Semester I Unit I exists as AI-assisted draft/provisional content in PR #12.
- Zoology Semester I Unit II exists as AI-assisted draft/provisional content on this branch.
- Zoology Semester I Unit III exists as AI-assisted draft/provisional content on this branch.
- Zoology Semester I Unit IV exists as AI-assisted draft/provisional content on this branch.
- Zoology Semester I Unit V exists as AI-assisted draft/provisional content on this branch.
- Zoology Semester I Unit VI exists as AI-assisted draft/provisional content on this branch.
- Zoology Semester I Units VII and VIII exist as AI-assisted draft/provisional content on this branch; latest CI validation is pending.
- Zoology Unit II outline: cytoskeleton (microfilaments, microtubules, intermediate filaments), mitochondria, electron transport, oxidative phosphorylation, peroxisomes and ribosomes.
- Unit II source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; FYUP Semester I paper mapping is recorded separately.
- Unit III source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its four topic groups follow the official outline.
- Unit IV source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its four topic groups follow the official outline.
- Unit V source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its topic groups follow the official outline.
- Unit VI source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its topic groups follow the official outline.
- Unit VII source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its topic groups follow the official outline.
- Unit VIII source locator recorded as the official MSU Zoology NEP syllabus PDF, printed page 8 / viewer page 7; its topic groups follow the official outline.
- College-specific session adoption and final subject-expert review remain pending. Do not mark the content verified, approved or published.

## Validation
- PR #14 integration run 51936713484: success.
- npm ci: success.
- npm test: success.
- npm run build: success.
- The first integration run failed because the Zoology seeders queried B050101T in paper_code; the schema/catalog stores 0120501. Both seeders were corrected and the subsequent integration run passed.
- Production deployment, production health check, mobile browser QA, print-output QA, and full security audit have not been completed.

## Remaining work
1. Continue Zoology Semester I Units III onward from the exact official unit outline; add bilingual teaching drafts, safe idempotent seeders and tests.
2. Complete Zoology Semesters II–VI theory and practical manuals from official session-applicable sources.
3. Complete Botany Semesters I–VI and practical manuals; retain current drafts pending review.
4. Complete Mathematics, Physics and Chemistry semester-wise syllabus transcription, theory notes and practical manuals. Chemistry Semester I–VI current-session source applicability remains unresolved; legacy sources must not be presented as current.
5. Complete content approval/review workflows and audit trail; keep syllabus verification separate from editorial approval.
6. Audit MCQs, quiz attempts, bookmarks, progress, video library, student dashboard and admin dashboard against the acceptance criteria.
7. Audit A4 print output, security, database backup/restore, accessibility, responsive UI and production configuration.
8. Update README and the remaining installation, admin, student, backup/restore, deployment and release documentation.
9. Do not merge PRs or deploy without explicit user authorization.

## Exact next action
Continue on feat/zoology-semester1-unit2-notes. Complete the official Zoology Semester I Cell Biology & Cytogenetics Lab practical manual from the practical syllabus pages, with objective, apparatus, principle, procedure, observations, precautions, viva and diagrams. Then continue Semester II theory and practicals. Keep all new material draft/provisional; do not merge or deploy.


## Latest continuation — Zoology Semester I practical manual
- Confirmed the previously pending integration CI run #76 (run ID 51937769659) completed successfully for the earlier combined stack.
- Added `server/zoology-practicals-semester1.js` with an AI-assisted bilingual practical-manual draft for the official Semester I practical paper `0120580` (course code `B050102P`), titled `Cell Biology and Cytogenetics Lab`.
- The manual covers all four official practical units: microscopy/cell types/mitosis/meiosis/permeability; parasite slides and slide preparation; Drosophila/polytene chromosomes/karyotype/pedigree; and virtual laboratory activities.
- Added objective, principle, materials, procedure, blank observation templates, result prompts, precautions, viva questions and diagram guidance where relevant. No fabricated observations or numeric results are included.
- Explicitly preserves virtual/optional and image-based/optional caveats for the syllabus activities.
- Wired the seeder into `server/db.js`; the seeder links only to the existing paper code `0120580`, is transactional/idempotent, and refuses to overwrite a note whose status is no longer draft/provisional.
- Added an integration test checking four-unit coverage, paper mapping, draft/provisional status and idempotence.
- Latest branch commit: `d66c236a5a202969840f8bc7d3bec402950029ed`.
- A workflow run has not yet appeared for this latest commit in the GitHub Actions run lookup. Do not report the new manual's tests/build as passed until CI runs and succeeds.
- No PR was merged; no deployment, production DB operation, or student-data change was performed.


## Latest full-scope continuation — 26 December 2026
### Official Zoology source refresh
- Rechecked the university's current syllabus index: https://msuniversity.ac.in/academic-syllabus/syllabus-2024-25-w.e.f.-session-2023-24-
- The live index links the current Zoology PDF at https://msuniversity.ac.in/uploads/pdflist/pdf/1760426965_946a7738e555f84fb702.pdf . The older stored PDF URL is no longer the live index target.
- Refreshed the Zoology source registry in `server/syllabus-seed.js`. The PDF cover states the first three UG years under NEP 2020 effective from 2023–24; the index labels the listing 2024–25. College/session adoption must still be confirmed per student.
- Official PDF maps Semester II theory to `0220501` / `B050201T`, Biochemistry and Physiology, and practical to `0220580` / `B050202P/R`. Theory outline is on PDF viewer pp. 13–14; practical outline on pp. 16–17.

### Zoology Semester II content added on this branch
- Added `server/zoology-semester2.js`: eight bilingual teacher-style draft notes for the official Semester II theory units: biomolecules; enzyme action/regulation; carbohydrate/lipid metabolism; protein/nucleotide metabolism; digestion/respiration; circulation/excretion; nervous system/endocrinology; muscular system.
- Each unit includes the official topic map, bilingual explanations, diagrams/tables/formula or worked interpretation where appropriate, revision prompts and explicit draft/review status.
- Added safe transactional/idempotent seeding linked to existing Semester II Zoology paper `0220501`. Existing non-draft notes are not overwritten.
- Added `server/zoology-practicals-semester2.js`: four-unit bilingual practical manual for `0220580`, covering hematology/physiological measurements, histology/muscle/reflex, biomolecule models and qualitative biochemical tests, and virtual labs.
- Practical guidance includes blank observation records, safety/consent/SOP caveats for blood, urine, reagents and human participation, virtual/optional caveats, result prompts and viva questions. It is educational, not diagnostic.
- Wired both seeders into `server/db.js` and added integration tests for eight theory notes, four practical units, draft/provisional status and idempotence.
- Refreshed the Zoology source URL in the registry to the currently linked university PDF.

### Latest validation state
- Earlier CI run #76 (51937769659) passed npm ci, npm test and npm run build for the prior combined stack through Zoology Semester I Unit VIII.
- The new Semester I practical manual and Semester II additions were committed after run #76. No subsequent workflow run/status check is currently present for the latest head `3ae97cb46004a66521bbb3bc7967e6ecd90f16ed`; the new tests/build must be treated as pending until CI validates that exact commit.
- PR #14 remains open, draft, mergeable and not merged. PR #11–13 also remain open and unmerged. No production deployment or production database access/change occurred.

### Whole-project completion scope — still open
- The repository already contains a functioning React/Vite + Express + SQLite app, student/admin flows, note reader, syllabus manager, video library, bookmarks/progress, MCQ quiz attempts and backup routines. This is not the same as saying all academic content or production QA is complete.
- Semester I coverage is mixed across subjects: Math/Physics/Chemistry existing material; Botany Units I–VII drafts; Zoology theory Units I–VIII and practical manual drafts. Verify actual review/publish state before release.
- Zoology Semester II theory and practical content is now drafted on this branch only; not published.
- Remaining: Zoology Semesters III–VI theory/practicals; Botany Semesters II–VI and all practicals; Mathematics, Physics and Chemistry all remaining semester theory/practical/project content with current-session source validation; official syllabus/college combination checks; comprehensive MCQ/mock bank coverage; video curation with verified links; student/admin workflow audit; security, accessibility, mobile/A4 print, backup-restore and production release validation.
- Chemistry Semester I–VI source-session applicability remains unresolved; legacy syllabus content must not be labelled current without official confirmation.
- Do not invent PYQs, official exam patterns, video URLs, college subject combinations or experimental results.
- Keep newly authored content draft/provisional until subject-expert editorial approval and syllabus applicability confirmation. Do not merge or deploy without explicit user authorization.
