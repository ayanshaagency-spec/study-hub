# Study Hub

A full-stack learning workspace for organizing course material into units, topics, notebook-style notes, and practice quizzes. The starter catalog is for **MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR** and includes B.Sc., B.A., and B.Com. course entries. The supplementary Mathematics Set Theory note is explicitly provisional and is not represented as a verified university syllabus.

## Requirements

- Node.js 24.x (uses the built-in SQLite module and online backup API)
- npm

## Run locally or in a Codespace

```bash
npm install
cp .env.example .env
```

Set a private `SESSION_SECRET` and a strong `ADMIN_PASSWORD` in `.env`, then start both apps:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (port 5173). The API runs on port 3000 and the Vite development server proxies `/api` requests to it. In Codespaces, forward port 5173; forward port 3000 only if you need to call the API directly.

The database and server-side sessions are initialized in `data/study-hub.sqlite`; session records are stored in that same database. The administrator account is created on first database initialization using `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Changing those variables does not change an existing account's password. `DATABASE_BACKUP_DIR` is used by the manual backup command. Do not expose credentials or commit `.env`.

For production mode, build the client and run `NODE_ENV=production npm start` behind HTTPS (directly or through one trusted TLS-terminating reverse proxy). The Express server serves `dist/`; production authentication cookies are `Secure`, so sign-in will not persist over plain HTTP. Configure a strong `SESSION_SECRET` first. This project has not been deployed.

## Included functionality

- React/Vite responsive student workspace with sign-in, registration, dashboard, course catalog, note search, saved notes, and practice.
- Express API with SQLite persistence, bcrypt password hashes, role checks, and HTTP-only same-site session cookies.
- Admin content studio for managing universities, courses, years, semesters, subjects, units, topics, and notes. Notes support draft/publish status, syllabus verification metadata, languages, and structured notebook blocks.
- Admin Syllabus Manager at `/admin/syllabus` for source registration/review, editable semester papers and practicals, source locators, unit/topic transcription, verification gates, coverage tracking, and future resource links. Student semester browsing is available at `/syllabus`.
- Dedicated student video library at `/lectures`, separate from Notes and linked to existing syllabus units/topics. It supports university, course, year, semester, subject, paper, unit, and topic filters; search; recently added, continue watching, completed, and bookmarked lists; and lecture counts per unit. Unit playlists update automatically when an administrator publishes more lectures.
- Admin video management at `/admin/lectures` supports adding/editing/deleting lectures, previewing before publishing, YouTube and external video URLs, unit playlists, ordering, language, optional instructor names, thumbnails, draft/published state, filters, subject/semester coverage counts, recent additions, and units without published lectures. YouTube embeds use the privacy-enhanced player; direct MP4/WebM/OGG URLs use the browser video player.
- Student lecture pages include topic-wise playlists, playback speed, previous/next navigation, resume position, completion, bookmarks, unit and subject progress, and existing syllabus resource links. Video progress/bookmarks are stored per student. No video files are uploaded or hosted by Study Hub.
- Notebook reader with ruled pages, formula rendering (KaTeX), handwritten-style headings, set and mapping diagrams, uploaded PNG/JPEG/WebP illustrations, tables, examples, exam callouts, revision blocks, Hindi-compatible typography, and browser print / Save as PDF.
- Bookmarks, completion tracking, multiple-choice question management, quiz grading, and persisted quiz attempts.

The notebook “Set Theory: notation, subsets and operations” is a bilingual supplementary chapter linked from the Semester 1 Mathematics paper. It is explicitly provisional and is not presented as official Unit I content: the verified Semester 1 Unit I is Sequences and series. The chapter retains its set, relation, and function foundations, with Hindi explanations, formulas, diagrams, worked examples, exam questions, and MCQs. The editor currently supports structured text, formulas, examples, callouts, built-in set and mapping diagrams, PNG/JPEG/WebP uploads (up to 5 MB each), tab-separated tables, MCQ blocks, and summary blocks; it does not yet include arbitrary SVG authoring or an embedded WYSIWYG/LaTeX authoring keyboard.

The published Mathematics Unit I note is the existing “Unit I: Sequences and series” record, linked to the checked Unit I topic (PDF p. 12; printed p. 3) and its existing note/practice resources. Its detailed bilingual addition covers only that page's listed sequence and series material: sequence limits, bounded/monotone/Cauchy sequences, lim sup/lim inf, subsequences, non-negative series, the named comparison/integral/ratio/root/Raabe/De Morgan/Bertrand tests, alternating series and Leibniz's theorem, and absolute/conditional convergence. The syllabus also assigns an introduction to Indian Ancient Mathematics and Mathematicians to continuous internal evaluation (CIE), without enumerating its subtopics. The university index labels the Mathematics PDF 2024–25 while the PDF cover says effective 2025–26; this source-session discrepancy remains noted. The Unit I practice link opens questions filtered to the existing note; the unfiltered subject practice flow remains available.

The existing Mathematics Unit II note is linked to the checked “Limits, continuity and differentiability” topic in that same PDF page. Its bilingual notebook supplement covers the listed limit definitions and theorems, uniform continuity, derivatives, the chain rule, indeterminate forms, solved derivations, theorem tables, 12 practice problems, and 16 new explained MCQs. The existing note and syllabus records are extended idempotently; no duplicate Unit II topic or note is created.

The B.Sc. catalog is mapped across Semesters 1–6 for Mathematics, Chemistry, and Physics. Semester 1 Mathematics paper titles/codes and eight theory-unit groupings are checked against the linked official PDF (overview p. 3; theory pp. 12–13); its practical paper title/code and task list are checked (pp. 3, 14–15). The Mathematics PDF cover states 2025–26 while the index entry is labelled 2024–25. Semester 1 Physics theory/practical paper titles and codes are checked against overview pp. 3 and 6; the eight theory-unit headings/content are checked against pp. 8–9, and practical experiment lists against pp. 10–11. Mathematics topic-group labels are editorial summaries of the syllabus text, not official subheadings. Eight notebook-style guides for the theory topics in each of Mathematics and Physics are published and linked to those syllabus topics. Mathematics Semester 1 Units III–VIII and all eight verified Physics Semester 1 theory units have additive bilingual study-bank expansions, worked examples, revision material, and original practice MCQs; all sixteen Math/Physics chapter notes now have an illustrative chapter-specific diagram. Chapter notes include formula/revision material, derivation and worked-example blocks, exam-style questions, and a note-filtered practice-test link. Existing note text, publication status, and syllabus links are preserved. The provisional Mathematics 2025 examination guide now includes four very-short questions, four short-answer questions, three fully worked long answers, six stepwise numerical solutions, and twelve persisted MCQs with explanations. Its linked MCQ practice test and all chapter banks are note-filtered. The provisional Chemistry examination guide retains its bilingual topic notes and thirteen persisted explained MCQs. No official examination pattern or previous-year paper is present in the repository, so marks, duration, internal choices, and unit weightage remain pending verification; newly authored questions are not represented as PYQs. The Mathematics practical task list and Physics lab-experiment list have been checked but are not yet structured into topic-specific guides. Chemistry Semester 1 is verified below for papers B020101T and B020102P, including theory units, bilingual notes, diagrams, practice MCQs, practical guides, and listed experiments. Separate bilingual Mathematics and Chemistry revision guides cover the question-topic lists supplied for the November–December 2025 papers. The paper files are not in the repository: these guides are clearly marked provisional, do not claim exact paper wording or values, and must be checked against the originals before verification. Other-semester sections were not reviewed.

Semester 1 notes and practice links are attached to the existing paper → syllabus unit → topic records and are reachable from the student syllabus browser. From a note, students can open that chapter’s Question Bank and Practice Test; the note reader’s Hindi/English display, bookmarks, progress, and print/PDF actions remain available. The legacy notes hierarchy uses clearly labeled, system-only anchors for these linked notes; student-facing note metadata resolves to the corresponding official syllabus topic. Video Lectures remain a separate feature: no video links are added unless supplied and checked, and existing playlists, bookmarks, and progress are preserved.

Video lecture tables reference existing `syllabus_units` / `syllabus_topics`; an additive `instructor_name` column is created only when it is missing. Existing papers, notes, syllabus resources, lectures, and student progress/bookmarks are preserved. Video playback depends on the chosen host and network connection. YouTube is embedded; other HTTP(S) links open externally unless they point to a browser-playable MP4, WebM, or OGG file. Student access uses the existing signed-in account; paid/restricted entitlements are not implemented.

## Verified Chemistry Semester 1 update

This update supersedes the earlier Chemistry Semester 1 “pending” status in the catalog overview above. The university's [2022–23 Chemistry syllabus PDF](https://msuniversity.ac.in/uploads/pdflist/pdf/1760426461_2ddd020bf671b1f599c9.pdf) verifies B020101T Fundamentals of Chemistry (theory, 4 credits) and B020102P Quantitative Analysis (practical, 2 credits). The eight linked theory units are Molecular Polarity and Weak Chemical Forces; Simple Bonding Theories of Molecules; Periodic Properties of Atoms; Recapitulation of Basics of Organic Chemistry; Mechanism of Organic Reactions; Stereochemistry; Basic Computer System (in brief); and Mathematical Concepts for Chemistry. Each has a published bilingual note, a diagram, and a note-filtered practice test with five authored, explained MCQs. The separate practical paper has four syllabus-linked guides covering eleven experiment procedures, apparatus, observations, calculations, precautions, and viva prompts. The existing provisional Chemistry exam guide and its 13 MCQs remain separate and unchanged. No original B020101T examination paper was verified, so no previous-year questions are claimed.

## Tests

```bash
npm test
npm run build
```

## Security notes

Use HTTPS in production, a long random session secret, a strong administrator password, and an appropriately protected SQLite data directory. Registration creates student accounts only. Admin access is provisioned from server environment configuration on initial database setup; never put credentials in frontend code.

Production uses secure, HTTP-only, same-site session cookies and trusts one TLS-terminating reverse proxy. Production startup requires an absolute, non-local `DATABASE_PATH` and `DATABASE_BACKUP_DIR`, a `SESSION_SECRET` of at least 32 bytes, a valid `ADMIN_EMAIL`, an `ADMIN_PASSWORD` of at least 16 characters, and a valid `PORT` if supplied. Configure these values in the hosting provider's secret manager. Generate the session key privately using a password manager or secret manager; do not paste it into source files, commits, chat, shell history, or logs. Use a unique random key and a long unique administrator password.

SQLite contains all user data, password hashes, and server-side sessions. Store both the database and backups on protected persistent storage and limit access to the service account. Never copy a live SQLite database file directly while it is in WAL mode. The online backup API produces a consistent standalone database snapshot and validates integrity and foreign keys before reporting success.

The production server creates a verified SQLite backup at startup and every 24 hours, retaining up to 14 days of generated snapshots in `DATABASE_BACKUP_DIR`. You can also run `npm run db:backup` manually. Backups contain sensitive data and must be protected like the source database. This local backup directory is on the same Render persistent disk; it is not an off-site disaster-recovery copy. Before production use, arrange an approved, encrypted off-site transfer/retention destination and test a restore. Render persistent-disk snapshots are supplementary infrastructure recovery, not a substitute for application-level SQLite backups.

The proposed AWS S3 off-site design, least-privilege policy template, retention, test plan, and cost estimate are documented in [docs/aws-s3-backups.md](./docs/aws-s3-backups.md). S3 upload is not implemented until a bucket, region, credentials, and cost are approved.

For recovery, stop the service, choose a verified backup, preserve the current database for investigation, and restore with SQLite's backup/restore facility rather than deleting WAL files or copying into a live database. For example, with the service stopped and the paths verified:

```bash
sqlite3 "$DATABASE_PATH" ".restore /var/data/backups/<verified-backup-file>"
sqlite3 "$DATABASE_PATH" "PRAGMA integrity_check; PRAGMA foreign_key_check;"
```

Keep an additional protected copy outside the service disk before restoring. Restart only after both checks pass.

## Production preparation

The Render Blueprint in `render.yaml` prepares one Node web service with a 1 GB persistent disk mounted at `/var/data`, `/api/health` health checks, and automatic deploys disabled. It uses `npm ci && npm run build` and `npm start`; Render supplies `PORT`. A persistent disk requires a paid Render web-service plan and restricts the service to one instance, so syncing this Blueprint can create paid resources. Review the existing Render account and service list before syncing it; no resource has been created or deployed by this project.

The application requires these production environment variables:

- `NODE_ENV=production`
- `PORT=<port>`
- `SESSION_SECRET=<long-random-secret>`
- `DATABASE_PATH=<protected-sqlite-file-path>`
- `DATABASE_BACKUP_DIR=<protected-persistent-backup-directory>`
- `ADMIN_EMAIL=<initial-administrator-email>`
- `ADMIN_PASSWORD=<unique-password-of-at-least-16-characters>`

Set the secrets privately in Render's environment settings. The Blueprint marks `SESSION_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as dashboard-only inputs; no values are stored in the repository. Generate a unique session secret with at least 32 random bytes. Set the initial admin email and a unique password of at least 16 characters. The initial administrator variables create the account only if that email does not already exist; changing them does not rotate an existing account password.

Local production-mode preparation:

```bash
npm ci
npm run build
NODE_ENV=production SESSION_SECRET=<secret> DATABASE_PATH=<database-path> DATABASE_BACKUP_DIR=<backup-directory> ADMIN_EMAIL=<email> ADMIN_PASSWORD=<password> npm start
```

The deployment platform must terminate HTTPS and forward requests through exactly one trusted proxy; the app sets `Secure`, HTTP-only, same-site cookies in production. Keep the SQLite directory outside public web paths. Before deploying, verify that the remote branch contains the reviewed local changes (the current working tree has uncommitted changes), configure and test off-site backups, check account/resource naming to avoid creating a duplicate service, and approve any paid resources. This repository has not been deployed, and no production database operation is authorized.
## Human-quality notes and editorial review

Study Hub notes follow a teacher-led writing standard: natural Hindi and English explanations, step-by-step worked examples, correct formulas, useful diagrams and exam-oriented practice. AI-assisted drafting is allowed, but content provenance must remain honest; AI-assisted work must not be represented as personally human-authored. Admins can record editorial status, provenance, a nine-point review checklist and an append-only review history. Editorial approval is separate from note publication and official syllabus verification. See [Human-quality notes guide](docs/HUMAN_QUALITY_NOTES.md).
