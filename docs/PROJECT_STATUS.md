# Study Hub — implementation and completion status

Last reviewed: 2026-12-26

This document separates implemented application capabilities from academic content and production tasks that still require verified inputs. Do not mark a syllabus item verified unless its official source and the relevant pages have been reviewed.

## Implemented application capabilities

- React + Vite student workspace and Express API.
- Node.js 24 runtime with built-in SQLite persistence.
- Student registration/sign-in, administrator role, HTTP-only session cookies, logout, and account/session persistence.
- SQLite-backed authentication throttling: 10 sign-in attempts per client IP per 15 minutes; 5 registration attempts per client IP per hour. The limiter stores a SHA-256 client key rather than a raw IP address.
- Course/catalog, notes, bilingual notebook reader, structured note editor, formulas, diagrams, images, tables, bookmarks, completion tracking, MCQs, quiz grading, and saved quiz attempts.
- Admin syllabus source registry, paper/unit/topic editing, source review and verification gates, and coverage tracking.
- Student lecture library and admin lecture management, including YouTube/privacy-enhanced embeds, direct video URLs, bookmarks, and resume/completion progress.
- SQLite online backup, integrity/foreign-key verification, 14-day local backup retention, and documented restore guidance.
- GitHub Actions CI on Node.js 24 running `npm ci`, `npm test`, and `npm run build`.

## Academic content status

### MAA SHAKUMBHARI UNIVERSITY — B.Sc.

- Semester 1 Mathematics: paper overview, theory units, and practical outline have been reviewed against the linked official source. The cover/index academic-session mismatch is documented in the app.
- Semester 1 Physics: theory paper overview and eight theory units have been reviewed; practical experiment titles are checked but are not yet structured as individual study guides.
- Semester 1 Chemistry: theory and practical papers, theory units, bilingual notes, diagrams, practice questions, and practical guides are included. The source currently recorded for this paper is the university's 2022–23 Chemistry syllabus; confirm applicability to the student's admission/session before treating it as current.
- Mathematics and Physics paper titles/codes for Semesters 2–6 are provisional overview transcriptions. Detailed unit/topic content for those semesters has not been reviewed.
- Mathematics practical task lists and Physics lab-experiment lists are not yet structured into complete topic-wise guides.

### B.A. and B.Com.

- B.A. and B.Com. course entries exist in the seed catalog.
- Their subject combinations, semester-wise papers, units, topics, and learning material are not yet fully populated. B.A. needs the student's major/minor subject choices; do not invent a single universal B.A. syllabus.

### Video resources

- Video library and administration are implemented.
- No lecture URLs are supplied/verified in the seed content; populate only with checked, permitted learning resources.

## Production and operations status

- No production deployment is recorded in this repository.
- `render.yaml` describes a Node web service with a persistent SQLite disk. The configured persistent disk requires a paid Render plan; do not sync the Blueprint without explicit cost approval.
- The local SQLite backup directory is on the same persistent disk. Encrypted off-site backup transfer and a tested restore to a separate destination are not implemented.
- Do not migrate the existing SQLite database to a different database platform as part of free-tier hosting experiments. Any migration requires a separate backup, compatibility review, and explicit approval.
- Production environment variables must be set privately in the hosting provider's secret manager. Never commit `.env` or expose credentials in issues, logs, or chat.

## Next completion gates

1. Confirm the official 2026–27 syllabi applicable to the student's college/course and academic session.
2. Populate B.Sc. Semesters 2–6 from verified official source pages; keep unreviewed items provisional.
3. Confirm B.A. major/minor subjects, then add only the matching syllabus and semester structure.
4. Import and verify the B.Com. semester papers, units, and topics from the official source.
5. Structure the checked Mathematics practical and Physics lab tasks into guides and original practice material.
6. Add lecture links only after validating the source, language, subject, unit, and rights to embed/link.
7. Select a hosting plan that preserves SQLite persistence, configure secrets privately, and test login, admin access, backups, restore, and health checks before launch.
8. Configure an encrypted off-site backup destination and perform a documented restore drill.

## Validation

- GitHub Actions: see the Study Hub CI workflow under Actions.
- The CI pipeline must remain green for every change to be considered complete.
- Content verification and production deployment are separate sign-off gates; a passing build does not prove syllabus accuracy or production readiness.
