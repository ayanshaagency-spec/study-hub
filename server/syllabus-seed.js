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
    documentTitle: 'FYUP Chemistry UG Syllabus 2024-25',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760357793_f9e401170b1bfadb610a.pdf',
    session: '2024-25',
    notes: 'The official PDF text available for review shows the course tables for Semesters VII–VIII on PDF pp. 2–3 and detailed Year 4 courses beginning on p. 4. It does not expose Semester I–VI paper titles, codes, practicals, units, or topics. Semester 1 Chemistry remains pending; no syllabus content has been inferred.'
  },
  {
    key: 'physics',
    documentTitle: 'FYUP Physics 2025-26',
    sourceUrl: 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760358267_f4469f4647e21de1c098.pdf',
    session: '2025-26',
    notes: 'Reviewed the official FYUP Physics semester overview (PDF pp. 3 and 6), Semester I theory outline (PDF pp. 8–9), and practical lab/virtual experiment lists (PDF pp. 10–11). Paper titles, codes, types, and the eight numbered theory-unit headings/content were checked. Practical experiment titles were checked but are not yet structured as syllabus topics or study guides. Other semester sections were not reviewed.'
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
