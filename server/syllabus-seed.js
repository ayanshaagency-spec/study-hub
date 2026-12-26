const officialPage = 'https://msuniversity.ac.in/academic-syllabus/syllabus-fyup';

const sourceDefinitions = [
  {
    key: 'mathematics',
    documentTitle: 'FYUP Mathematics UG Syllabus (index: 2024-25; effective: 2025-26)',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760357998_abcaaa0f1dd1c37bb6fa.pdf',
    session: '2025-26',
    notes: 'Reviewed the university FYUP Mathematics PDF cover and Semester I paper overview (PDF p. 3), the Semester I theory outline (PDF pp. 12–13), and the practical outline (PDF pp. 14–15). Paper titles, codes, theory/practical types, and the eight theory-unit boundaries are transcribed from those pages. Practical tasks were checked but are not yet structured as syllabus topics or study guides. The PDF cover states effective 2025–26 while the university index labels the listing 2024–25. Only these Semester I sections were reviewed; Mathematics topic-group labels in Study Hub are editorial summaries, not official subheadings.'
  },
  {
    key: 'chemistry',
    documentTitle: 'B.Sc. Chemistry FYUP-NEP syllabus (PDF session: 2022-23; legacy source)',
    sourceUrl: 'https://msuniversity.ac.in/syllabus-new/Chemistry-B.Sc-NEP.pdf',
    session: '2022-23',
    notes: 'This older university Chemistry FYUP PDF contains the Semester I-VI paper table (PDF pp. 1-2) and unit/practical outlines. It is retained only as a legacy content source for provisional mapping; do not treat it as the current syllabus for 2025-26 or 2026-27. The separate Chemistry document linked from the live FYUP index as 2024-25 is recorded under chemistry_current_index and its accessible content covers Year-4 Semesters VII-VIII only. Confirm an applicable current Semester I-VI syllabus before upgrading any Chemistry record to verified.'
  },
  {
    key: 'chemistry_current_index',
    documentTitle: 'FYUP Chemistry UG syllabus 2024-25 (official index listing; Year-4 content)',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760357793_f9e401170b1bfadb610a.pdf',
    session: '2024-25',
    notes: 'This is the Chemistry PDF currently linked from the official FYUP index under 2024-25. Its visible paper table covers Year-4 Semesters VII-VIII; it does not provide the Semester I-VI sequence needed for this catalogue. Retain as an official listed source but do not use it to verify Semesters I-VI.'
  },
  {
    key: 'chemistry_nep_2024_25',
    documentTitle: 'Chemistry B.Sc. NEP syllabus (official 2024-25 UG page)',
    sourceUrl: 'https://msuniversity.ac.in/syllabus-new/Chemistry-B.Sc-NEP.pdf',
    session: '2024-25 (official NEP-2020 page listing)',
    notes: 'The university Syllabus 2024-25 (w.e.f. session 2023-24) page links Chemistry-B.Sc-NEP. Its paper tables identify Semester I–VI course titles/codes and course eligibility. Recheck the exact PDF cover/effective date and college adoption notice before assigning this as the current FYUP core syllabus; keep distinct from the FYUP index Year-4 document.'
  },
  {
    key: 'botany_nep_2024_25',
    documentTitle: 'Botany UG syllabus (official 2024-25 / w.e.f. 2023-24)',
    sourceUrl: 'https://msuniversity.ac.in/syllabus-new/2024-25/U.G%20Botnay.pdf',
    session: '2024-25 (official page w.e.f. session 2023-24)',
    notes: 'The university Syllabus 2024-25 page lists this separate Botany UG file. It contains year/semester structure and content not identical in title layout to the FYUP index Botany PDF. Preserve as a separate source and compare paper codes, academic level, and course structure before merging any data into the FYUP catalogue.'
  },
  {
    key: 'physics',
    documentTitle: 'FYUP Physics 2025-26',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760358267_f4469f4647e21de1c098.pdf',
    session: '2025-26',
    notes: 'Reviewed the official FYUP Physics semester overview (PDF pp. 3 and 6), Semester I theory outline (PDF pp. 8–9), and practical lab/virtual experiment lists (PDF pp. 10–11). Paper titles, codes, types, and the eight numbered theory-unit headings/content were checked. Practical experiment titles were checked but are not yet structured as syllabus topics or study guides. Other semester sections were not reviewed.'
  },
  {
    key: 'botany',
    documentTitle: 'FYUP Botany UG Syllabus (index: 2024-25; PDF effective: 2025-26)',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760357773_c5a70e538ede21ca46fb.pdf',
    session: '2025-26',
    notes: 'The official PDF cover states the four-year FYUP syllabus is effective from session 2025-26, while the live university index labels the link 2024-25. Semester I-VI paper titles, course codes, and theory/practical/project types were transcribed from the semester-wise table on PDF p. 2. Detailed unit/topic pages and practical procedures have not yet been reviewed; all imported paper records remain provisional pending those checks.'
  },
  {
    key: 'zoology',
    documentTitle: 'Zoology UG NEP syllabus (university index: 2024-25; PDF cover: first three UG years, effective 2023-24)',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760426965_946a7738e555f84fb702.pdf',
    session: '2023-24 onward (PDF cover; confirm college adoption)',
    notes: 'Rechecked against the current university syllabus index and its linked Zoology-B.Sc. PDF. The PDF cover states the first three UG years under NEP-2020 effective from session 2023-24; the semester-wise paper table is on PDF p. 3. Paper titles/codes for Semesters I-VI are transcribed from that table. Detailed theory/practical outlines are being reviewed semester by semester. The university index labels this listing 2024-25; affiliated-college adoption for each student session must still be confirmed. Keep syllabus verification provisional until that check.'
  }
];

const provisionalPaperDefinitions = {
  mathematics: [
    { semester: 1, title: 'Differential Calculus & Integral Calculus', code: '0120301', type: 'theory', locator: 'PDF p. 3' },
    { semester: 1, title: 'Practical', code: '0120380', type: 'practical', locator: 'PDF p. 3' },
    { semester: 2, title: 'Matrices and Differential Equations & Geometry', code: '0220301', type: 'theory', locator: 'PDF p. 3' },
    { semester: 3, title: 'Algebra & Mathematical Methods', code: '0320301', type: 'theory', locator: 'PDF p. 3' },
    { semester: 4, title: 'Differential Equations & Mechanics', code: '0420301', type: 'theory', locator: 'PDF pp. 3, 21' },
    { semester: 5, title: 'Group and Ring Theory & Linear Algebra', code: '0520301', type: 'theory', locator: 'PDF p. 3' },
    { semester: 5, title: 'Number Theory & Game Theory', code: '0520302', type: 'theory', locator: 'PDF p. 3', note: 'Listed as one of the elective options; confirm the applicable choice.' },
    { semester: 5, title: 'Graph Theory & Discrete Mathematics', code: '0520303', type: 'theory', locator: 'PDF p. 3', note: 'Listed as one of the elective options; confirm the applicable choice.' },
    { semester: 5, title: 'Differential Geometry & Tensor Analysis', code: '0520304', type: 'theory', locator: 'PDF p. 3', note: 'Listed as one of the elective options; confirm the applicable choice.' },
    { semester: 6, title: 'Metric Space & Complex Analysis', code: '0620301', type: 'theory', locator: 'PDF p. 3' },
    { semester: 6, title: 'Numerical Analysis & Operations Research', code: '0620302', type: 'theory', locator: 'PDF p. 3' },
    { semester: 6, title: 'Practical', code: '', type: 'practical', locator: 'PDF p. 3; code not legible in overview' }
  ],
  physics: [
    { semester: 1, title: 'Mathematical Physics & Newtonian Mechanics', code: '0120101', type: 'theory', locator: 'PDF pp. 3, 6' },
    { semester: 1, title: 'Mechanical Properties of Matter', code: '0120180', type: 'practical', locator: 'PDF pp. 3, 6' },
    { semester: 2, title: 'Thermal Physics & Semiconductor Devices', code: '0220101', type: 'theory', locator: 'PDF pp. 3, 6' },
    { semester: 2, title: 'Thermal Properties of Matter & Electronic Circuits', code: '0220180', type: 'practical', locator: 'PDF pp. 3, 6' },
    { semester: 3, title: 'Electromagnetic Theory & Modern Optics', code: '0320101', type: 'theory', locator: 'PDF pp. 3, 6' },
    { semester: 3, title: 'Demonstrative Aspects of Electricity & Magnetism', code: '0320180', type: 'practical', locator: 'PDF pp. 3, 6' },
    { semester: 4, title: 'Perspectives of Modern Physics & Basic Electronics', code: '0420101', type: 'theory', locator: 'PDF pp. 3-6' },
    { semester: 4, title: 'Basic Electronics Instrumentation', code: '0420180', type: 'practical', locator: 'PDF pp. 3-6' },
    { semester: 4, title: 'Research Project', code: '0420165', type: 'project', locator: 'PDF pp. 3-6' },
    { semester: 5, title: 'Classical & Statistical Mechanics', code: '0520101', type: 'theory', locator: 'PDF pp. 3, 7' },
    { semester: 5, title: 'Quantum Mechanics & Spectroscopy', code: '0520102', type: 'theory', locator: 'PDF pp. 3, 7' },
    { semester: 5, title: 'Demonstrative Aspects of Optics & Lasers', code: '0520180', type: 'practical', locator: 'PDF pp. 3, 7' },
    { semester: 6, title: 'Solid State & Nuclear Physics', code: '0620101', type: 'theory', locator: 'PDF pp. 3, 7' },
    { semester: 6, title: 'Analog & Digital Principles & Applications', code: '0620102', type: 'theory', locator: 'PDF pp. 3, 7' },
    { semester: 6, title: 'Analog & Digital Circuits', code: '0620180', type: 'practical', locator: 'PDF pp. 3, 7' }
  ],
  chemistry: [
    { semester: 1, title: 'Fundamentals of Chemistry', code: '0120201', type: 'theory', locator: 'PDF pp. 1–2' , note: 'Course code B020101T; legacy 2022-23 source only.' },
    { semester: 1, title: 'Quantitative Analysis', code: '0120280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020102P; legacy 2022-23 source only.' },
    { semester: 2, title: 'Bioorganic and Medicinal Chemistry', code: '0220201', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020201T; legacy 2022-23 source only.' },
    { semester: 2, title: 'Biochemical Analysis', code: '0220280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020202P; legacy 2022-23 source only.' },
    { semester: 3, title: 'Chemical Dynamics & Coordination Chemistry', code: '0320201', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020301T; legacy 2022-23 source only.' },
    { semester: 3, title: 'Physical Analysis', code: '0320280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020302P; legacy 2022-23 source only.' },
    { semester: 4, title: 'Quantum Mechanics and Analytical Techniques', code: '0420201', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020401T; legacy 2022-23 source only.' },
    { semester: 4, title: 'Instrumental Analysis', code: '0420280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020402P; legacy 2022-23 source only.' },
    { semester: 5, title: 'Organic Synthesis-A', code: '0520201', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020501T; legacy 2022-23 source only.' },
    { semester: 5, title: 'Rearrangements and Chemistry of Group Elements', code: '0520202', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020502T; legacy 2022-23 source only.' },
    { semester: 5, title: 'Qualitative Analysis', code: '0520280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020503P; legacy 2022-23 source only.' },
    { semester: 5, title: 'Research Project', code: '0520265', type: 'project', locator: 'PDF pp. 1–2', note: 'Course code B020504R; legacy 2022-23 source only.' },
    { semester: 6, title: 'Organic Synthesis-B', code: '0620201', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020601T; legacy 2022-23 source only.' },
    { semester: 6, title: 'Chemical Energetics and Radiochemistry', code: '0620202', type: 'theory', locator: 'PDF pp. 1–2', note: 'Course code B020602T; legacy 2022-23 source only.' },
    { semester: 6, title: 'Analytical Methods', code: '0620280', type: 'practical', locator: 'PDF pp. 1–2', note: 'Course code B020603P; legacy 2022-23 source only.' },
    { semester: 6, title: 'Research Project', code: '0620265', type: 'project', locator: 'PDF pp. 1–2', note: 'Course code B020604R; legacy 2022-23 source only.' }
  ],
  botany: [
    { semester: 1, title: 'Microbiology & Plant Pathology', code: 'B040101T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 1, title: 'Techniques in Microbiology & Plant Pathology', code: 'B040102P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 2, title: 'Archegoniates & Plant Architecture', code: 'B040201T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 2, title: 'Land Plants Architecture', code: 'B040202P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 3, title: 'Flowering Plants Identification & Aesthetic Characteristics', code: 'B040301T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 3, title: 'Plant Identification Technology', code: 'B040302P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 4, title: 'Economic Botany, Ethnomedicine & Phytochemistry', code: 'B040401T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 4, title: 'Commercial Botany & Phytochemical Analysis', code: 'B040402P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 5, title: 'Plant Physiology, Metabolism & Biochemistry', code: 'B040501T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 5, title: 'Molecular Biology & Bioinformatics', code: 'B040502T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 5, title: 'Experiments in Physiology, Biochemistry & Molecular Biology', code: 'B040503P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 5, title: 'Project-I', code: 'B040504R', type: 'project', locator: 'PDF p. 2' },
    { semester: 6, title: 'Cytogenetics, Plant Breeding & Nanotechnology', code: 'B040601T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 6, title: 'Ecology & Environment', code: 'B040602T', type: 'theory', locator: 'PDF p. 2' },
    { semester: 6, title: 'Cytogenetics, Conservation & Environment Management', code: 'B040603P', type: 'practical', locator: 'PDF p. 2' },
    { semester: 6, title: 'Project-II', code: 'B040604R', type: 'project', locator: 'PDF p. 2' }
  ],
  zoology: [
    { semester: 1, title: 'Cytology, Genetics and Infectious Diseases', code: '0120501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050101T.' },
    { semester: 1, title: 'Cell Biology and Cytogenetics Lab', code: '0120580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050102P.' },
    { semester: 2, title: 'Biochemistry and Physiology', code: '0220501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050201T.' },
    { semester: 2, title: 'Physiological, Biochemical & Hematology Lab', code: '0220580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050202P/R.' },
    { semester: 3, title: 'Molecular Biology, Bioinstrumentation & Biotechniques', code: '0320501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050301T.' },
    { semester: 3, title: 'Bioinstrumentation & Molecular Biology Lab', code: '0320580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050302P.' },
    { semester: 4, title: 'Gene Technology, Immunology and Computational Biology', code: '0420501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050401T.' },
    { semester: 4, title: 'Genetic Engineering and Counselling Lab', code: '0420580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050402P/R.' },
    { semester: 5, title: 'Diversity of Non-Chordates, Parasitology and Economic Zoology', code: '0520501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050501T.' },
    { semester: 5, title: 'Diversity of Chordates and Comparative Anatomy', code: '0520502', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050502T.' },
    { semester: 5, title: 'Lab on Virtual Dissection, Anatomy, Economic Zoology and Parasitology', code: '0520580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050503P.' },
    { semester: 6, title: 'Evolutionary and Developmental Biology', code: '0620501', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050601T.' },
    { semester: 6, title: 'Ecology, Ethology, Environmental Science and Wildlife', code: '0620502', type: 'theory', locator: 'PDF p. 3', note: 'Course code B050602T.' },
    { semester: 6, title: 'Lab on Environmental Science, Behavioural Ecology, Developmental Biology, Wildlife and Ethology', code: '0620580', type: 'practical', locator: 'PDF p. 3', note: 'Course code B050603P.' }
  ]
};

const priorSourceNotes = {
  mathematics: 'The official FYUP index lists this Mathematics syllabus for 2024-25. Detailed paper titles, unit text, codes, and semester mapping have not been independently transcribed and reviewed.',
  physics: 'The official FYUP index lists this Physics syllabus for 2025-26. The PDF is image-based in this environment and its detailed semester paper titles, practicals, codes, and units await manual review.'
};

const previousOverviewNotes = {
  mathematics: 'The official index lists this Mathematics PDF under 2024-25, while its cover states effective from 2025-26. First-six-semester paper names/codes were transcribed provisionally from the semester overview (PDF p. 3); an administrator must check the source pages before verification. Units/topics are not yet transcribed.',
  physics: 'The official FYUP index lists this Physics syllabus for 2025-26. First-six-semester paper names/codes were transcribed provisionally from the overview tables (PDF pp. 3-7); an administrator must check the source pages before verification. Detailed unit/topic content awaits transcription.'
};

const previousReviewedNotes = {
  mathematics: 'Reviewed the university FYUP Mathematics PDF cover and Semester I paper overview (PDF p. 3), the Semester I theory outline (PDF pp. 12–13), and the practical outline (PDF pp. 14–15). Paper titles, codes, theory/practical types, and the eight theory-unit boundaries are transcribed from those pages. The PDF cover states effective 2025–26 while the university index labels the listing 2024–25. Only these Semester I sections were reviewed; Mathematics topic-group labels in Study Hub are editorial summaries, not official subheadings.',
  physics: 'Reviewed the official FYUP Physics semester overview (PDF pp. 3 and 6) and Semester I theory outline (PDF pp. 8–9). Paper titles, codes, types, and the eight numbered theory-unit headings/content were checked against those pages. Only the Semester I theory sections and paper overview were reviewed; practical-paper detail and other semesters are not transcribed here.'
};

const verifiedSemesterOnePapers = {
  mathematics: [
    {
      title: 'Differential Calculus & Integral Calculus',
      code: '0120301',
      type: 'theory',
      locator: 'PDF pp. 3, 12–13',
      notes: 'Verified against the Semester I overview (PDF p. 3) and matching Semester I course outline (PDF pp. 12–13). The overview title, paper code, and theory type match. The document cover states 2025–26; the index entry is labelled 2024–25.'
    },
    {
      title: 'Practical',
      code: '0120380',
      type: 'practical',
      locator: 'PDF pp. 3, 14–15',
      notes: 'Verified against the Semester I overview (PDF p. 3) and matching practical course outline (PDF pp. 14–15). The overview title, paper code, and practical type match. The document cover states 2025–26; the index entry is labelled 2024–25.'
    }
  ],
  physics: [
    {
      title: 'Mathematical Physics & Newtonian Mechanics',
      code: '0120101',
      type: 'theory',
      locator: 'PDF pp. 3, 6, 8–9',
      notes: 'Verified against the Semester I overview (PDF p. 3), first-year course list (PDF p. 6), and Semester I theory outline (PDF pp. 8–9). The title, code, theory type, and eight numbered unit headings match.'
    },
    {
      title: 'Mechanical Properties of Matter',
      code: '0120180',
      type: 'practical',
      locator: 'PDF pp. 3, 6',
      notes: 'Verified against the Semester I overview (PDF p. 3) and first-year course list (PDF p. 6). The practical title, code, and type match; the practical topic outline has not been transcribed.'
    }
  ]
};

export function seedSyllabusCatalog(db, universityId, courseId) {
  const semesterRows = db.prepare(`SELECT se.id,se.name,y.name AS year_name FROM semesters se
    JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name IN
    ('Semester 1','Semester 2','Semester 3','Semester 4','Semester 5','Semester 6')`).all(courseId);
  if (semesterRows.length < 6) throw new Error('B.Sc. syllabus catalog requires Semester 1 through Semester 6.');

  const save = () => {
    db.exec('BEGIN IMMEDIATE');
    try {
    const sources = new Map();
    const insertSource = db.prepare(`INSERT OR IGNORE INTO syllabus_sources(university_id,document_title,source_url,source_page_url,academic_session,source_notes)
      VALUES(?,?,?,?,?,?)`);
    const selectSource = db.prepare('SELECT id FROM syllabus_sources WHERE source_url=?');
    for (const source of sourceDefinitions) {
      insertSource.run(universityId, source.documentTitle, source.sourceUrl, officialPage, source.session, source.notes);
      sources.set(source.key, selectSource.get(source.sourceUrl).id);
    }

    const reviewerId = db.prepare("SELECT id FROM users WHERE role='admin' ORDER BY id LIMIT 1").get()?.id ?? null;
    const reviewSource = db.prepare(`UPDATE syllabus_sources SET source_notes=?,source_status='content_reviewed',
      reviewed_by=?,reviewed_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND source_status='official_listed' AND source_notes IN (?,?)`);
    for (const key of ['mathematics', 'physics']) {
      reviewSource.run(
        sourceDefinitions.find((source) => source.key === key).notes,
        reviewerId,
        sources.get(key),
        previousOverviewNotes[key],
        sourceDefinitions.find((source) => source.key === key).notes
      );
    }
    const refreshReviewedSource = db.prepare(`UPDATE syllabus_sources SET source_notes=?,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND source_status='content_reviewed' AND source_notes=?`);
    for (const key of ['mathematics', 'physics']) {
      refreshReviewedSource.run(
        sourceDefinitions.find((source) => source.key === key).notes,
        sources.get(key),
        previousReviewedNotes[key]
      );
    }
    db.prepare(`UPDATE syllabus_sources SET source_notes=?,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND source_notes=? AND source_status='official_listed'`).run(
      sourceDefinitions.find((source) => source.key === 'chemistry').notes,
      sources.get('chemistry'),
      'The official FYUP index lists this Chemistry syllabus for 2024-25. The accessible text extraction exposed Year 4 material only; no Semester 1-6 papers, practical titles, codes, or units are asserted from this file.'
    );

    const getSubject = db.prepare('SELECT id FROM subjects WHERE semester_id=? AND name=?');
    const addPaper = db.prepare(`INSERT INTO syllabus_papers(subject_id,source_id,academic_session,verification_status,verification_notes)
      SELECT ?,?,?, 'pending', ? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_papers WHERE subject_id=?
      )`);
    for (const semester of semesterRows) {
      const semesterNumber = Number(semester.name.match(/\d+/)?.[0]);
      if (!Number.isInteger(semesterNumber) || semesterNumber < 1 || semesterNumber > 6) {
        throw new Error(`Unexpected B.Sc. semester label: ${semester.name}`);
      }
      for (const discipline of sourceDefinitions) {
        const subject = getSubject.get(semester.id, discipline.key[0].toUpperCase() + discipline.key.slice(1));
        if (!subject) continue;
        const sourceId = sources.get(discipline.key);
        addPaper.run(subject.id, sourceId, discipline.session,
          `Pending official review. Source: ${discipline.documentTitle}. Do not infer paper title, paper code, unit titles, topics, or practical content from this placeholder.`,
          subject.id);
      }
    }

    const updatePriorSource = db.prepare(`UPDATE syllabus_sources SET academic_session=?,source_notes=?,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND source_status='official_listed' AND source_notes=?`);
    const updatePriorPlaceholders = db.prepare(`UPDATE syllabus_papers SET academic_session=?
      WHERE source_id=? AND paper_title IS NULL AND verification_status='pending' AND verification_notes LIKE 'Pending official review.%'`);
    for (const source of sourceDefinitions) {
      const oldNotes = priorSourceNotes[source.key];
      if (!oldNotes) continue;
      const migrated = updatePriorSource.run(source.session, source.notes, sources.get(source.key), oldNotes).changes > 0;
      if (migrated) updatePriorPlaceholders.run(source.session, sources.get(source.key));
    }

    const selectReplaceable = db.prepare(`SELECT id FROM syllabus_papers WHERE subject_id=? AND source_id=?
      AND paper_title IS NULL AND verification_status='pending' AND verification_notes LIKE 'Pending official review.%' ORDER BY id LIMIT 1`);
    const selectExisting = db.prepare(`SELECT id FROM syllabus_papers WHERE subject_id=? AND source_id=?
      AND (paper_title=? OR paper_code=?) ORDER BY id LIMIT 1`);
    const updatePaper = db.prepare(`UPDATE syllabus_papers SET academic_session=?,paper_title=?,paper_code=?,paper_type=?,
      verification_status='provisional',source_locator=?,verification_notes=?,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND paper_title IS NULL AND verification_status='pending'`);
    const insertPaper = db.prepare(`INSERT INTO syllabus_papers(subject_id,source_id,academic_session,paper_title,paper_code,
      paper_type,verification_status,source_locator,verification_notes) VALUES(?,?,?,?,?,?,'provisional',?,?)`);
    for (const [disciplineKey, papers] of Object.entries(provisionalPaperDefinitions)) {
      const sourceId = sources.get(disciplineKey);
      const disciplineName = disciplineKey[0].toUpperCase() + disciplineKey.slice(1);
      for (const paper of papers) {
        const semester = semesterRows.find((row) => row.name === `Semester ${paper.semester}`);
        const subject = semester && getSubject.get(semester.id, disciplineName);
        if (!subject) continue;
        const note = [
          'Provisional transcription from the listed official PDF; an administrator must check the source page before verification.',
          paper.note
        ].filter(Boolean).join(' ');
        const replaceable = selectReplaceable.get(subject.id, sourceId);
        if (replaceable) {
          updatePaper.run(sourceDefinitions.find((source) => source.key === disciplineKey).session,
            paper.title, paper.code || null, paper.type, paper.locator, note, replaceable.id);
        } else if (!selectExisting.get(subject.id, sourceId, paper.title, paper.code || null)) {
          insertPaper.run(subject.id, sourceId, sourceDefinitions.find((source) => source.key === disciplineKey).session,
            paper.title, paper.code || null, paper.type, paper.locator, note);
        }
      }
    }

    const selectPaperForVerification = db.prepare(`SELECT id FROM syllabus_papers
      WHERE subject_id=? AND source_id=? AND paper_title=? AND paper_code=? AND verification_status='provisional'
      AND verification_notes LIKE 'Provisional transcription from the listed official PDF%' LIMIT 1`);
    const verifyPaper = db.prepare(`UPDATE syllabus_papers SET academic_session=?,paper_type=?,verification_status='verified',
      source_locator=?,verification_notes=?,verified_by=?,verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP
      WHERE id=? AND verification_status='provisional'`);
    for (const [disciplineKey, papers] of Object.entries(verifiedSemesterOnePapers)) {
      const source = sourceDefinitions.find((item) => item.key === disciplineKey);
      const sourceId = sources.get(disciplineKey);
      const subjectName = disciplineKey[0].toUpperCase() + disciplineKey.slice(1);
      for (const paper of papers) {
        const semester = semesterRows.find((row) => row.name === 'Semester 1');
        const subject = getSubject.get(semester.id, subjectName);
        const existing = selectPaperForVerification.get(subject.id, sourceId, paper.title, paper.code);
        if (existing) {
          verifyPaper.run(source.session, paper.type, paper.locator, paper.notes, reviewerId, existing.id);
        }
      }
      const previousPhysicsPracticalNote = 'Verified against the Semester I overview (PDF p. 3) and first-year course list (PDF p. 6). The practical title, code, and type match; the practical topic outline has not been transcribed.';
      db.prepare(`UPDATE syllabus_papers SET source_locator=?,verification_notes=?,updated_at=CURRENT_TIMESTAMP
        WHERE verification_status='verified' AND paper_code='0120180' AND source_locator='PDF pp. 3, 6'
        AND verification_notes=?`).run(
        'PDF pp. 3, 6, 10–11',
        'Verified against the Semester I overview (PDF p. 3), first-year course list (PDF p. 6), and practical lab/virtual experiment lists (PDF pp. 10–11). The title, code, and practical type match; experiment titles are checked but not yet structured as syllabus topics or study guides.',
        previousPhysicsPracticalNote
      );
    }

    const sampleSubject = db.prepare(`SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name='Semester 1' AND s.name='Mathematics'`).get(courseId);
    const sampleNote = db.prepare(`SELECT n.id,n.title FROM notes n JOIN topics t ON t.id=n.topic_id
      JOIN units u ON u.id=t.unit_id WHERE u.subject_id=? AND n.title IN
      ('Set Theory: notation, subsets and operations','Sets: notation, subsets and operations')
      ORDER BY n.id LIMIT 1`).get(sampleSubject.id);
    const samplePaper = db.prepare('SELECT id FROM syllabus_papers WHERE subject_id=? ORDER BY id LIMIT 1').get(sampleSubject.id);
    if (sampleNote && samplePaper) {
      db.prepare(`UPDATE syllabus_resources SET label=?
        WHERE paper_id=? AND resource_type='notes' AND resource_url=? AND label='Provisional sample: Sets: notation, subsets and operations'`)
        .run('Supplementary Set Theory notes (not an official Unit I topic)', samplePaper.id, `/notes/${sampleNote.id}`);
      db.prepare(`INSERT INTO syllabus_resources(paper_id,resource_type,label,resource_url)
        SELECT ?, 'notes', ?, ? WHERE NOT EXISTS(
          SELECT 1 FROM syllabus_resources WHERE paper_id=? AND resource_type='notes'
        )`).run(samplePaper.id, 'Supplementary Set Theory notes (not an official Unit I topic)', `/notes/${sampleNote.id}`, samplePaper.id);
    }
      db.exec('COMMIT');
    } catch (error) {
      db.exec('ROLLBACK');
      throw error;
    }
  };
  save();
}
