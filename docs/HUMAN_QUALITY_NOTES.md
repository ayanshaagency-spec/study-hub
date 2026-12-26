# Human-quality B.Sc. notes and editorial review

## Writing standard

Study Hub learning material should read like a carefully prepared undergraduate lesson: a teacher introduces the idea, explains why it matters, develops the reasoning, works through examples and then checks understanding. Avoid repeated generic introductions, filler paragraphs, mechanical Hindi translations and unexplained formula lists.

For every topic, authors should include as applicable:

- learning objectives and a short introduction;
- accurate definitions and a concept explanation in a logical teaching sequence;
- worked examples with every important step shown;
- formulas with symbol meanings, assumptions and units;
- labelled diagrams, tables or comparisons where they materially help;
- practical or real-world applications;
- common errors and exam-oriented short/long questions;
- revision points and a concise summary.

Mathematics and Physics need complete derivations and numerical working. Chemistry needs balanced equations, conditions and mechanisms where relevant. Botany and Zoology need scientifically accurate, readable and labelled diagrams.

## Bilingual parity

Hindi and English are separate teaching versions, not line-by-line machine translations. Both must explain the same concepts, assumptions and examples at equivalent depth. Keep accepted scientific terms and define them clearly in Hindi when needed. Check formulas, symbols and diagram labels in both language views.

## Content provenance and review

AI-assisted drafting is permitted as a writing aid. Never claim that AI-assisted text was personally authored by a human. The provenance field is one of:

- `ai_assisted`
- `human_authored`
- `mixed`
- `unknown`

Only select `human_authored` when a human actually authored the material. A reviewer must be an authenticated Study Hub administrator. Review status is separate from syllabus verification and note publication:

- `draft`: not yet editorially reviewed;
- `reviewed`: all editorial checklist items passed;
- `approved`: all checklist items passed and a meaningful reviewer note recorded.

Approval does not automatically publish a note and does not change its syllabus verification status.

## Editorial checklist

The admin review API records each item as true/false:

1. Academic accuracy
2. Syllabus alignment
3. Natural, understandable language
4. Hindi/English parity
5. Worked examples and solutions
6. Formulas and derivations
7. Diagrams and labels
8. Exam readiness
9. Source citations and page locators

The checklist is a review record, not proof that an official syllabus is current. Keep syllabus source/session verification separate.

## Admin API

- `GET /api/admin/note-editorial` — list notes and editorial states; optional `status` and `subjectId` filters.
- `PUT /api/admin/notes/:noteId/editorial` — save provenance, checklist, reviewer notes and status.
- `GET /api/admin/note-editorial/:noteId/history` — inspect the append-only review history.

All endpoints require admin authentication. Reviewed/approved status requires every checklist item to be true. Approved status additionally requires a meaningful reviewer note. Each change records the administrator and a history entry.

The implementation creates only additive review tables; it does not reset or rewrite existing notes, student accounts, bookmarks, progress or attempts. Existing notes appear as `draft` in the editorial workflow until an administrator actually reviews them.
