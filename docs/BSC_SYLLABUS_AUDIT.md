# B.Sc. syllabus audit — PCM + PCB

Audit date: 2026-12-26  
University: Maa Shakumbhari University, Saharanpur  
Scope: B.Sc. Semesters I–VI for Mathematics, Physics, Chemistry, Botany and Zoology.

## Important verification rule

The university's live FYUP index is the source of record for available syllabus documents. A document listed there is not automatically the latest applicable syllabus for every admission session. As of this audit, the index does **not** list a complete 2026–27 set for all five subjects. Do not label any subject/session "current 2026–27" without a newer university notice or approved document. Keep the academic-session label and source locator with every paper/unit.

Official index: https://msuniversity.ac.in/academic-syllabus/syllabus-fyup

## Official-source inventory

| Subject | Entry on official FYUP index | What was verified | Content gate |
|---|---|---|---|
| Mathematics | FYUP Mathematics UG Syllabus 2024–25 | Existing project audit records the paper overview, Semester I theory units and practical outline as reviewed against the official PDF. The PDF index/cover session mismatch (index 2024–25, cover 2025–26) is already documented in the app. | Semesters II–VI remain provisional until each paper, unit and practical is checked against the PDF. Do not mark them verified from title/code transcription alone. |
| Physics | FYUP Physics 2025–26 | Official index explicitly lists a 2025–26 document. Existing project audit records Semester I paper overview, eight theory units and practical experiment titles as reviewed. | Semesters II–VI and topic-level practical guides require page-by-page review before publication as verified. |
| Chemistry | FYUP Chemistry UG syllabus 2024–25 (index listing); separate full Semester I–VI PDF is labelled 2022–23 | The index-linked 28-page PDF covers Year-4 Semesters VII–VIII. A separate Chemistry B.Sc. NEP PDF is also linked from the university's 2024–25 (w.e.f. 2023–24) syllabus page; this must be distinguished from the older FYUP Semester I–VI reference and the separate current-index Year-4 document. The NEP Chemistry PDF paper tables provide Semester I–VI course titles/codes, but its programme/session applicability must be checked against the student's college. | Semester I–VI paper titles/codes are now mapped from the 2022–23 PDF as provisional legacy records. Do not label them current 2025–26/2026–27. Confirm an applicable current Chemistry syllabus before upgrading their status or presenting them as current. |
| Botany | FYUP Botany UG Syllabus 2024–25 (index label) | The PDF cover states the four-year FYUP is effective from session 2025–26. Its semester-wise table on PDF p. 2 lists Semesters I–VI, with theory, practical and project components. It states Biology/Biotechnology at 10+2 as a prerequisite. | Paper titles/course codes have now been transcribed into Study Hub as provisional records. Detailed unit/topic pages and practical procedures still need review before verification. |
| Zoology | FYUP Zoology UG Syllabus 2024–25 | Official index lists the document. PDF identifies the four-year FYUP and amended UP common-minimum-syllabus basis. Semester I–VI paper and practical titles/codes are visible in its semester table. | Detailed units and practicals must be page-checked against the actual paper. Note and resolve any paper-code/title inconsistencies in the source before import. |

## Additional official NEP source inventory

The university also maintains a separate [Syllabus 2024–25 (w.e.f. session 2023–24)](https://msuniversity.ac.in/academic-syllabus/syllabus-2024-25-w.e.f.-session-2023-24-) index. It links a Chemistry-B.Sc-NEP document and a separate Botany UG document. These are recorded in Study Hub as distinct sources and must not be silently substituted for the FYUP documents: compare programme type, academic session, paper codes, course eligibility and college adoption before merging any content.

- [Chemistry B.Sc. NEP PDF](https://msuniversity.ac.in/syllabus-new/Chemistry-B.Sc-NEP.pdf)
- [Botany UG NEP PDF](https://msuniversity.ac.in/syllabus-new/2024-25/U.G%20Botnay.pdf)

## Direct university source links

- [FYUP official syllabus index](https://msuniversity.ac.in/academic-syllabus/syllabus-fyup)
- [Mathematics FYUP PDF](https://msuniversity.ac.in/uploads/pdflist/pdf/1760357998_abcaaa0f1dd1c37bb6fa.pdf)
- [Physics FYUP 2025–26 PDF](https://msuniversity.ac.in/uploads/pdflist/pdf/1760358267_f4469f4647e21de1c098.pdf)
- [Chemistry FYUP 2024–25 PDF listed on the current index (Year-4 content)](https://msuniversity.ac.in/uploads/pdflist/pdf/1760357793_f9e401170b1bfadb610a.pdf)
- [Chemistry FYUP Semester I–VI legacy PDF (2022–23)](https://msuniversity.ac.in/syllabus-new/Chemistry-B.Sc-NEP.pdf)
- [Botany FYUP 2024–25 PDF](https://msuniversity.ac.in/uploads/pdflist/pdf/1760357773_c5a70e538ede21ca46fb.pdf)
- [Zoology FYUP 2024–25 PDF](https://msuniversity.ac.in/uploads/pdflist/pdf/1760358171_4f5640716c4608180aed.pdf)

## Stream mapping for the Study Hub catalogue

These are catalogue groupings requested for the product, not a claim that every MSU college offers every combination in the same way:

- PCM: Mathematics, Physics, Chemistry.
- PCB: Botany, Zoology, Chemistry.
- Chemistry is shared in the app catalogue, but the student's college/session and approved subject combination must be confirmed before assigning a paper to an individual student.

The official university courses page lists B.Sc. subject offerings including Botany, Chemistry, Mathematics and Microbiology; course availability and subject combinations can differ by affiliated college. See https://msuniversity.ac.in/academics/courses.

## Import and publication gates

1. Preserve the existing SQLite database, student accounts, bookmarks, progress, notes and published syllabus records.
2. Add/repair syllabus sources and semester papers additively; never overwrite a verified record with an unverified transcription.
3. Record source title, academic session, PDF URL, PDF page number, paper code, theory/practical type and verification status for every imported item.
4. Use three statuses consistently:
   - `verified`: the exact official page and paper/unit text were checked.
   - `provisional`: title/code or partial transcription exists but the page/topic has not been checked.
   - `needs-confirmation`: the available source is session-inapplicable, incomplete or internally inconsistent.
5. Build bilingual notes, diagrams, worked examples, MCQs and practical guides only after the unit/topic mapping is verified. Mark authored practice questions as original; never call them previous-year questions without an original paper source.
6. Keep lecture links unpublished until the exact subject/unit, language, source and embed permission are checked.
7. Run `npm test` and `npm run build` before opening a PR. Merge only with green CI.

## Current honest completion statement

The app already has the notebook, bilingual content, diagrams, question bank, practice-test, syllabus registry and practical-guide features. Some Semester I material exists, especially Mathematics, Physics and Chemistry. The Botany and Zoology Semester I–VI paper-title/code maps have now been added as provisional records; unit/topic and practical content is not yet verified. This audit does **not** certify all five subjects across Semesters I–VI as complete. The biggest blocker is confirmation of an applicable current Semester I–VI Chemistry syllabus; the legacy 2022–23 paper/unit map is available but must remain clearly labelled as legacy. Other subjects still need systematic unit/practical verification beyond the currently checked Semester I work.
