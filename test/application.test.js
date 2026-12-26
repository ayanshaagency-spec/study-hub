import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import express from 'express';
import session from 'express-session';
import katex from 'katex';

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'study-hub-test-'));
process.env.DATABASE_PATH = path.join(tempDir, 'test.sqlite');
process.env.ADMIN_EMAIL = 'admin@example.test';
process.env.ADMIN_PASSWORD = 'admin-test-password-2026';

const [{ db }, { registerRoutes }, { SQLiteSessionStore }, { seedSyllabusCatalog }, { seedSemesterOneContent }, { seedExamTopicGuides }, { appendSemesterOneStudyBanks }, { appendChapterQualityDiagrams }, { seedChemistrySemesterOne }, { seedBotanySemesterOneDraft }, { seedBotanyUnitOneDraft }, { seedBotanyUnitThreeDraft }, { seedBotanyUnitFourDraft }, { seedBotanyUnitFiveDraft }, { seedBotanyUnitSixDraft }, { seedBotanyUnitSevenDraft }, { seedZoologyUnitOneDraft }, { seedZoologyUnitTwoDraft }, { seedZoologyUnitThreeDraft }, { seedZoologyUnitFourDraft }, { seedZoologyUnitFiveDraft }, { seedZoologyUnitSixDraft }, { seedZoologyUnitSevenDraft }, { seedZoologyUnitEightDraft }, { seedZoologySemesterOnePracticalsDraft }, { seedZoologySemesterTwoDrafts }, { seedZoologySemesterTwoPracticalsDraft }] = await Promise.all([
  import('../server/db.js'),
  import('../server/routes.js'),
  import('../server/session-store.js'),
  import('../server/syllabus-seed.js'),
  import('../server/semester1-content.js'),
  import('../server/exam-revision-guides.js'),
  import('../server/chapter-study-bank.js'),
  import('../server/chapter-quality-additions.js'),
  import('../server/chemistry-semester1.js'),
  import('../server/botany-semester1.js'),
  import('../server/botany-unit1.js'),
  import('../server/botany-unit3.js'),
  import('../server/botany-unit4.js'),
  import('../server/botany-unit5.js'),
  import('../server/botany-unit6.js'),
  import('../server/botany-unit7.js'),
  import('../server/zoology-unit1.js'),
  import('../server/zoology-unit2.js'),
  import('../server/zoology-unit3.js'),
  import('../server/zoology-unit4.js'),
  import('../server/zoology-unit5.js'),
  import('../server/zoology-unit6.js'),
  import('../server/zoology-unit7.js'),
  import('../server/zoology-unit8.js'),
  import('../server/zoology-practicals-semester1.js'),
  import('../server/zoology-semester2.js'),
  import('../server/zoology-practicals-semester2.js')
]);
const { parseNotebookTable } = await import('../src/notebook-table.js');
const { adjacentTopicNotes, localizeNotebookBlocks, localizeNotebookText } = await import('../src/note-reader.js');

test('Zoology Semester 1 Unit I is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare(`SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name
    FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id
    WHERE n.title='Unit I: Cell Membrane, Cell Adhesion & Endomembrane System — Bilingual Teaching Draft'`);
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Phospholipid')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Cadherins')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Secretory pathway')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Receptor-mediated endocytosis')));
  const courseId = db.prepare(`SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id
    WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'`).get().id;
  const result = seedZoologyUnitOneDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit II is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit II: Cytoskeleton, Mitochondria, Peroxisomes & Ribosomes — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Microtubules')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Complex II')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Mitochondrion')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Svedberg')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitTwoDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit III is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit III: Nucleus and Chromatin Structure — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Nucleosome')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('mRNA')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.toLowerCase().includes('nucleus')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Topoisomerases')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitThreeDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit IV is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit IV: Cell Cycle, Cell Division & Cell Signaling — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('G1/S')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Meiosis')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('G-protein-coupled receptors')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('GPCR')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitFourDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit V is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit V: Mendelism and Sex Determination — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Monohybrid')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('penetrance')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Drosophila melanogaster')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Barr body')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitFiveDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit VI is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit VI: Extensions of Mendelism, Genes & Environment — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('AB')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Genomic imprinting')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Heritability')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Genotype')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitSixDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit VII is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit VII: Human Chromosomes & Patterns of Inheritance — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Trisomy')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('X-linked recessive')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Pedigree')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.toLowerCase().includes('nondisjunction')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitSevenDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester 1 Unit VIII is seeded as an idempotent unpublished bilingual teaching draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit VIII: Infectious Diseases — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Trypanosoma brucei')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Giardia duodenalis')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Wuchereria bancrofti')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Giardia')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologyUnitEightDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Zoology Semester I practical manual covers all four official units as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Semester I Practical Manual: Cell Biology and Cytogenetics Lab — Bilingual Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Zoology');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 45);
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Practical Unit I')));
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Practical Unit II')));
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Practical Unit III')));
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Practical Unit IV')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Metaphase')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Pedigree analysis')));
  assert.ok(blocks.some((block) => block.type === 'callout' && block.title.includes('Virtual / optional')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedZoologySemesterOnePracticalsDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(result.unitCount, 4);
  assert.equal(findDraft.all().length, 1);
  const practicalPaper = db.prepare("SELECT id FROM syllabus_papers WHERE subject_id=(SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name='Semester 1' AND s.name='Zoology') AND paper_code='0120580' AND paper_title='Cell Biology and Cytogenetics Lab'").get(courseId);
  assert.ok(practicalPaper);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM syllabus_units WHERE paper_id=? AND title LIKE \'Practical Unit %\'').get(practicalPaper.id).count, 4);
});

test('Zoology Semester II theory Units I–VIII are seeded as complete bilingual draft records', () => {
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const subjectId = db.prepare("SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name='Semester 2' AND s.name='Zoology'").get(courseId).id;
  const notes = db.prepare("SELECT n.id,n.title,n.status,n.syllabus_status,n.content FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id WHERE u.subject_id=? AND n.title LIKE 'Unit %: %Bilingual Teaching Draft' ORDER BY n.title").all(subjectId);
  assert.equal(notes.length, 8);
  for (const note of notes) {
    assert.equal(note.status, 'draft');
    assert.equal(note.syllabus_status, 'provisional');
    const blocks = JSON.parse(note.content);
    assert.ok(blocks.length >= 10);
    assert.ok(blocks.some((block) => block.type === 'heading'));
    assert.ok(blocks.some((block) => block.type === 'callout'));
  }
  const first = seedZoologySemesterTwoDrafts(db, courseId);
  assert.equal(first.unitCount, 8);
  const after = db.prepare("SELECT n.id,n.status,n.syllabus_status FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id WHERE u.subject_id=? AND n.title LIKE 'Unit %: %Bilingual Teaching Draft' ORDER BY n.title").all(subjectId);
  assert.deepEqual(after.map((x)=>x.id),notes.map((x)=>x.id));
  assert.equal(after.length,8);
  assert.equal(after.every((x)=>x.status==='draft' && x.syllabus_status==='provisional'),true);
});

test('Zoology Semester II practical lab manual covers all four syllabus units as an idempotent draft', () => {
  const courseId=db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const subjectId=db.prepare("SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name='Semester 2' AND s.name='Zoology'").get(courseId).id;
  const note=db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id WHERE u.subject_id=? AND n.title='Semester II Practical Manual: Physiological, Biochemical & Hematology Lab — Bilingual Draft'").get(subjectId);
  assert.ok(note);
  assert.equal(note.status,'draft');
  assert.equal(note.syllabus_status,'provisional');
  const blocks=JSON.parse(note.content);
  assert.ok(blocks.length>=45);
  assert.ok(blocks.some(x=>x.type==='heading'&&x.text.includes('Practical Unit I')));
  assert.ok(blocks.some(x=>x.type==='heading'&&x.text.includes('Practical Unit II')));
  assert.ok(blocks.some(x=>x.type==='heading'&&x.text.includes('Practical Unit III')));
  assert.ok(blocks.some(x=>x.type==='heading'&&x.text.includes('Practical Unit IV')));
  assert.ok(blocks.some(x=>x.type==='callout'&&x.title.includes('Editorial and safety')));
  const result=seedZoologySemesterTwoPracticalsDraft(db,courseId);
  assert.equal(result.noteId,note.id);
  assert.equal(result.unitCount,4);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM syllabus_units WHERE paper_id=? AND title LIKE 'Practical Unit %'").get(result.paperId).count,4);
});

test('Botany Semester 1 Unit II is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare(`SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name
    FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id
    WHERE n.title='Unit II: Microbial World — Bilingual Teaching Draft'`);
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 20);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Gram-positive')));
  assert.ok(blocks.some((block) => block.type === 'diagram'));
  const courseId = db.prepare(`SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id
    WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'`).get().id;
  const result = seedBotanySemesterOneDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit I is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit I: Heritage Botany & Instrumentation — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 25);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Phase-contrast')));
  assert.ok(blocks.some((block) => block.type === 'formula' && block.latex.includes('varepsilon')));
  assert.ok(blocks.some((block) => block.type === 'diagram'));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitOneDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit III Phycology is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit III: Phycology — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Floridean starch')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Polysiphonia')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Nostoc is a cyanobacterium')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitThreeDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit IV Mycology is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit IV: Mycology — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Saccharomyces')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Rhizopus')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Parasexuality is a non-meiotic route')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Deuteromycotina')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitFourDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit V mushroom, lichen and mycorrhiza is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit V: Mushroom Cultivation, Lichenology & Mycorrhiza — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Agaricus bisporus')));
  assert.ok(blocks.some((block) => block.type === 'diagram' && block.title.includes('Lichen thallus')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Hartig net')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitFiveDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit VI plant pathology is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit VI: Plant Pathology — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Primary inoculum survives')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Phytoalexins')));
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Bordeaux mixture')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitSixDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('Botany Semester 1 Unit VII diseases and control is seeded as an idempotent unpublished bilingual draft', () => {
  const findDraft = db.prepare("SELECT n.id,n.status,n.syllabus_status,n.content,s.name AS subject_name FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id WHERE n.title='Unit VII: Diseases and Control — Bilingual Teaching Draft'");
  const before = findDraft.all();
  assert.equal(before.length, 1);
  assert.equal(before[0].subject_name, 'Botany');
  assert.equal(before[0].status, 'draft');
  assert.equal(before[0].syllabus_status, 'provisional');
  const blocks = JSON.parse(before[0].content);
  assert.ok(blocks.length >= 30);
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Alternaria solani')));
  assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Phytophthora infestans')));
  assert.ok(blocks.some((block) => block.type === 'table' && block.text.includes('Xanthomonas citri')));
  assert.ok(blocks.some((block) => block.type === 'heading' && block.text.includes('Integrated disease management')));
  const courseId = db.prepare("SELECT c.id FROM courses c JOIN universities u ON u.id=c.university_id WHERE c.name='B.Sc.' AND u.name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const result = seedBotanyUnitSevenDraft(db, courseId);
  assert.equal(result.noteId, before[0].id);
  assert.equal(findDraft.all().length, 1);
});

test('bilingual note content switches display language without changing stored blocks', () => {
  const source = [
    { type: 'heading', text: 'Definition / परिभाषा' },
    { type: 'text', language: 'en', text: 'English-only text' },
    { type: 'text', language: 'hi', text: 'केवल हिन्दी' },
    { type: 'formula', latex: 'x^2' }
  ];
  const english = localizeNotebookBlocks(source, 'en');
  const hindi = localizeNotebookBlocks(source, 'hi');
  assert.deepEqual(english.map((block) => block.text), ['Definition', 'English-only text', undefined]);
  assert.deepEqual(hindi.map((block) => block.text), ['परिभाषा', 'केवल हिन्दी', undefined]);
  assert.equal(localizeNotebookText('Bond length / बंध लंबाई', 'en'), 'Bond length');
  assert.equal(localizeNotebookText('Bond length / बंध लंबाई', 'hi'), 'बंध लंबाई');
  assert.equal(localizeNotebookText('Very Short Questions | अति लघु उत्तरीय', 'hi'), 'अति लघु उत्तरीय');
  assert.deepEqual(source[0], { type: 'heading', text: 'Definition / परिभाषा' });
});

test('topic navigation skips other notes in the current topic', () => {
  const notes = [
    { id: 1, topic_id: 10, unit_name: 'Unit I', topic_name: 'Limits' },
    { id: 2, topic_id: 10, unit_name: 'Unit I', topic_name: 'Limits' },
    { id: 3, topic_id: 11, unit_name: 'Unit I', topic_name: 'Continuity' },
    { id: 4, topic_id: 12, unit_name: 'Unit II', topic_name: 'Limits' }
  ];
  assert.deepEqual(adjacentTopicNotes(notes, 2), { previous: null, next: notes[2] });
  assert.deepEqual(adjacentTopicNotes(notes, 3), { previous: notes[0], next: notes[3] });
  assert.deepEqual(adjacentTopicNotes(notes, 999), { previous: null, next: null });
});

const app = express();
app.use(express.json());
app.use(session({
  store: new SQLiteSessionStore(db),
  secret: 'integration-test-secret',
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax', maxAge: 60_000 }
}));
registerRoutes(app, db);

let server;
let baseUrl;
before(async () => {
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  if (server) await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  db.close();
  fs.rmSync(tempDir, { recursive: true, force: true });
});

async function request(pathname, { method = 'GET', body, cookie } = {}) {
  const response = await fetch(`${baseUrl}${pathname}`, {
    method,
    headers: {
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...(cookie ? { Cookie: cookie } : {})
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const setCookie = response.headers.get('set-cookie');
  return {
    status: response.status,
    data: await response.json(),
    retryAfter: response.headers.get('retry-after'),
    cookie: setCookie?.split(';')[0] || cookie
  };
}

test('student and admin workflows persist auth, notes, bookmarks, progress, and quiz attempts', async () => {
  const registered = await request('/auth/register', {
    method: 'POST',
    body: { name: 'Test Student', email: 'student@example.test', password: 'student-test-password' }
  });
  assert.equal(registered.status, 201);
  assert.equal(registered.data.user.role, 'student');
  assert.ok(registered.cookie);
  const studentCookie = registered.cookie;

  const catalog = await request('/catalog');
  const subjectId = catalog.data.tree.find((row) => row.subject_name === 'Mathematics').subject_id;
  assert.ok(subjectId);
  const semesterOneSubjects = catalog.data.tree.filter((row) =>
    row.course_name === 'B.Sc.' && row.semester_name === 'Semester 1');
  assert.ok(semesterOneSubjects.some((row) => row.subject_name === 'Mathematics'));
  assert.ok(semesterOneSubjects.some((row) => row.subject_name === 'Chemistry'));
  assert.ok(semesterOneSubjects.some((row) => row.subject_name === 'Botany'));
  assert.ok(semesterOneSubjects.some((row) => row.subject_name === 'Zoology'));
  const syllabus = await request('/syllabus', { cookie: studentCookie });
  assert.deepEqual(syllabus.data.semesters.map((semester) => semester.name), [
    'Semester 1', 'Semester 2', 'Semester 3', 'Semester 4', 'Semester 5', 'Semester 6'
  ]);
  const initialPapers = syllabus.data.semesters.flatMap((semester) => semester.papers);
  assert.equal(new Set(initialPapers.map((paper) => `${paper.semester_id}:${paper.subject_name}`)).size, 30);
  for (const semester of syllabus.data.semesters) {
    assert.deepEqual(new Set(semester.papers.map((paper) => paper.subject_name)),
      new Set(['Mathematics', 'Physics', 'Chemistry', 'Botany', 'Zoology']));
  }
  assert.ok(initialPapers.some((paper) => paper.subject_name === 'Mathematics' &&
    paper.paper_title === 'Differential Calculus & Integral Calculus' && paper.paper_code === '0120301' &&
    paper.verification_status === 'verified'));
  assert.ok(initialPapers.some((paper) => paper.subject_name === 'Physics' &&
    paper.paper_title === 'Mathematical Physics & Newtonian Mechanics' && paper.paper_code === '0120101' &&
    paper.verification_status === 'verified'));
  assert.ok(initialPapers.some((paper) => paper.subject_name === 'Chemistry' &&
    paper.paper_title === 'Fundamentals of Chemistry' && paper.paper_code === 'B020101T' &&
    paper.paper_type === 'theory' && paper.verification_status === 'verified'));
  assert.ok(initialPapers.some((paper) => paper.subject_name === 'Chemistry' &&
    paper.paper_title === 'Quantitative Analysis' && paper.paper_code === 'B020102P' &&
    paper.paper_type === 'practical' && paper.verification_status === 'verified'));
  const paperCountBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM syllabus_papers').get().count;
  const unitCountBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM syllabus_units').get().count;
  const topicCountBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM syllabus_topics').get().count;
  const noteCountBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM notes').get().count;
  const questionCountBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM questions').get().count;
  const examGuideCountBeforeReseed = db.prepare("SELECT COUNT(*) AS count FROM notes WHERE title='2025 examination topic revision guide (provisional)'").get().count;
  const examGuideBlocksBeforeReseed = db.prepare("SELECT id,content FROM notes WHERE title='2025 examination topic revision guide (provisional)'")
    .all().map((note) => [note.id, JSON.parse(note.content).length]);
  const universityId = db.prepare("SELECT id FROM universities WHERE name='MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR'").get().id;
  const courseId = db.prepare("SELECT id FROM courses WHERE university_id=? AND name='B.Sc.'").get(universityId).id;
  seedSyllabusCatalog(db, universityId, courseId);
  seedSemesterOneContent(db, courseId);
  seedExamTopicGuides(db, courseId);
  seedChemistrySemesterOne(db, courseId);
  seedChemistrySemesterOne(db, courseId);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM syllabus_papers').get().count, paperCountBeforeReseed);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM syllabus_units').get().count, unitCountBeforeReseed);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM syllabus_topics').get().count, topicCountBeforeReseed);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM notes').get().count, noteCountBeforeReseed);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions').get().count, questionCountBeforeReseed);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM notes WHERE title='2025 examination topic revision guide (provisional)'").get().count, examGuideCountBeforeReseed);
  assert.deepEqual(db.prepare("SELECT id,content FROM notes WHERE title='2025 examination topic revision guide (provisional)'")
    .all().map((note) => [note.id, JSON.parse(note.content).length]), examGuideBlocksBeforeReseed);
  const mathGuideForAdminEdit = db.prepare(`SELECT n.id,n.content FROM notes n
    JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id JOIN subjects s ON s.id=u.subject_id
    WHERE s.name='Mathematics' AND n.title='2025 examination topic revision guide (provisional)'`).get();
  const adminAddedBlock = { type: 'text', text: 'Preserved administrator annotation.' };
  const adminEditedContent = [...JSON.parse(mathGuideForAdminEdit.content), adminAddedBlock];
  db.prepare('UPDATE notes SET content=? WHERE id=?').run(JSON.stringify(adminEditedContent), mathGuideForAdminEdit.id);
  const mathGuideQuestionsBeforeReseed = db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?')
    .get(mathGuideForAdminEdit.id).count;
  seedExamTopicGuides(db, courseId);
  assert.deepEqual(JSON.parse(db.prepare('SELECT content FROM notes WHERE id=?')
    .get(mathGuideForAdminEdit.id).content), adminEditedContent);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?')
    .get(mathGuideForAdminEdit.id).count, mathGuideQuestionsBeforeReseed);
  const studyBankState = db.prepare(`SELECT n.id,n.content,n.status,n.syllabus_status
    FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id
    WHERE y.course_id=? AND se.name='Semester 1' AND s.name IN ('Mathematics','Physics')
      AND n.title LIKE 'Unit %' ORDER BY n.id`).all(courseId)
    .map((note) => [note.id, note.content, note.status, note.syllabus_status]);
  appendSemesterOneStudyBanks(db, courseId);
  appendSemesterOneStudyBanks(db, courseId);
  assert.deepEqual(db.prepare(`SELECT n.id,n.content,n.status,n.syllabus_status
    FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id
    WHERE y.course_id=? AND se.name='Semester 1' AND s.name IN ('Mathematics','Physics')
      AND n.title LIKE 'Unit %' ORDER BY n.id`).all(courseId)
    .map((note) => [note.id, note.content, note.status, note.syllabus_status]), studyBankState);
  const chapterContentBeforeQualityReseed = db.prepare(`SELECT n.id,n.content FROM notes n
    JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id
    WHERE y.course_id=? AND se.name='Semester 1' AND s.name IN ('Mathematics','Physics')
      AND n.title LIKE 'Unit %' ORDER BY n.id`).all(courseId).map((note) => [note.id, note.content]);
  appendChapterQualityDiagrams(db, courseId);
  appendChapterQualityDiagrams(db, courseId);
  assert.deepEqual(db.prepare(`SELECT n.id,n.content FROM notes n
    JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
    JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id
    WHERE y.course_id=? AND se.name='Semester 1' AND s.name IN ('Mathematics','Physics')
      AND n.title LIKE 'Unit %' ORDER BY n.id`).all(courseId).map((note) => [note.id, note.content]),
  chapterContentBeforeQualityReseed);

  for (const unit of ['Unit III', 'Unit IV', 'Unit V', 'Unit VI', 'Unit VII', 'Unit VIII']) {
    const note = db.prepare(`SELECT n.id,n.content,n.status,n.syllabus_status FROM notes n
      JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
      JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name='Mathematics'
        AND n.title LIKE ?`).get(courseId, `${unit}:%`);
    const blocks = JSON.parse(note.content);
    assert.ok(blocks.some((block) => block.type === 'diagram'), `${unit} diagram`);
    assert.ok(blocks.some((block) => block.type === 'heading' &&
      block.text === `Study bank expansion v1 — ${unit}`), unit);
    assert.ok(blocks.some((block) => block.type === 'heading' &&
      block.text.startsWith('Original practice bank')), unit);
    assert.ok(blocks.some((block) => block.type === 'callout' &&
      block.title === 'Exam pattern and question-source status'), unit);
    assert.equal(note.status, 'published');
    assert.equal(note.syllabus_status, 'verified');
    const formulas = blocks.filter((block) => block.type === 'formula');
    assert.ok(formulas.length >= 2, unit);
    for (const block of formulas) {
      assert.match(katex.renderToString(block.latex, { throwOnError: true, displayMode: true }), /class="katex"/);
    }
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?').get(note.id).count, 5);
  }
  for (const unit of ['Unit I', 'Unit II', 'Unit III', 'Unit IV', 'Unit V', 'Unit VI', 'Unit VII', 'Unit VIII']) {
    const note = db.prepare(`SELECT n.id,n.content,n.status,n.syllabus_status FROM notes n
      JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
      JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name='Physics'
        AND n.title LIKE ?`).get(courseId, `${unit}:%`);
    const blocks = JSON.parse(note.content);
    assert.ok(blocks.some((block) => block.type === 'diagram'), `${unit} diagram`);
    assert.ok(blocks.some((block) => block.type === 'heading' &&
      block.text === `Study bank expansion v1 — ${unit}`), unit);
    assert.ok(blocks.some((block) => block.type === 'callout' &&
      block.title === 'Exam pattern and question-source status'), unit);
    assert.equal(note.status, 'published');
    assert.equal(note.syllabus_status, 'verified');
    for (const block of blocks.filter((item) => item.type === 'formula')) {
      assert.match(katex.renderToString(block.latex, { throwOnError: true, displayMode: true }), /class="katex"/);
    }
    assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?').get(note.id).count, 5);
  }

  const published = await request(`/notes?subjectId=${subjectId}`);
  assert.ok(published.data.notes.some((note) => note.syllabus_status === 'provisional'));
  const mathExamGuide = published.data.notes.find((note) =>
    note.title === '2025 examination topic revision guide (provisional)');
  assert.ok(mathExamGuide);
  const mathExamGuideDetail = await request(`/notes/${mathExamGuide.id}`);
  assert.equal(mathExamGuideDetail.status, 200);
  assert.ok(mathExamGuideDetail.data.note.content.some((block) =>
    block.type === 'heading' && block.text === 'Very Short Questions | अति लघु उत्तरीय'));
  assert.ok(mathExamGuideDetail.data.note.content.some((block) =>
    block.text?.includes('question-paper file is not present')));
  const mathExamBlocks = mathExamGuideDetail.data.note.content;
  for (const title of [
    'Limit of a sequence', 'Vector differentiation', 'Geometric series', 'Double integrals',
    'nth derivative', 'Maclaurin expansion', 'Cardioid tracing', 'Double points',
    'hyperbola asymptotes', 'Triple integrals', 'Cauchy Mean Value Theorem', 'continuity',
    'Vector integration'
  ]) {
    assert.ok(mathExamBlocks.some((block) => block.type === 'heading' && block.text.includes(title)), title);
  }
  assert.ok(mathExamBlocks.filter((block) => block.type === 'example').length >= 13);
  assert.ok(mathExamBlocks.some((block) => block.bankMarker === 'Mathematics guide question bank v1'));
  assert.ok(mathExamBlocks.some((block) => block.bankMarker === 'Mathematics guide long answers v1'));
  for (const section of [
    'Very short answers with keys',
    'Short answers with explanations',
    'Long-answer prompts with model-answer outlines',
    'Numerical problems with step-by-step solutions',
    'Chapter practice test with answer key'
  ]) {
    assert.ok(mathExamBlocks.some((block) => block.type === 'heading' && block.text.includes(section)), section);
  }
  assert.ok(mathExamBlocks.some((block) => block.type === 'example' &&
    block.text.includes('Find lim') && block.text.includes('Step 1:')));
  assert.ok(mathExamBlocks.some((block) => block.type === 'example' &&
    block.text.includes('lim (3n+1)/(2n−1) निकालें') && block.text.includes('चरण 1:')));
  assert.equal(mathExamBlocks.filter((block) => block.type === 'example' &&
    /Derive the Maclaurin series|कॉशी मध्यमान प्रमेय लागू करें|द्वि-समाकल का क्रम बदलकर/u.test(block.title || '')).length, 3);
  const mathGuideQuestionCount = db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?')
    .get(mathExamGuide.id).count;
  assert.equal(mathGuideQuestionCount, 12);
  assert.equal(db.prepare('SELECT COUNT(DISTINCT prompt) AS count FROM questions WHERE note_id=?')
    .get(mathExamGuide.id).count, 12);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=? AND length(explanation)>0')
    .get(mathExamGuide.id).count, 12);
  const mathGuidePractice = await request(`/subjects/${subjectId}/questions?noteId=${mathExamGuide.id}`, {
    cookie: studentCookie
  });
  assert.equal(mathGuidePractice.status, 200);
  assert.equal(mathGuidePractice.data.questions.length, 12);
  for (const block of mathExamBlocks.filter((item) => item.type === 'formula')) {
    assert.match(katex.renderToString(block.latex, { throwOnError: true, displayMode: true }), /class="katex"/);
  }
  const chemistrySubjectId = initialPapers.find((paper) => paper.subject_name === 'Chemistry').subject_id;
  const chemistryNotes = await request(`/notes?subjectId=${chemistrySubjectId}`);
  const chemistryExamGuide = chemistryNotes.data.notes.find((note) =>
    note.title === '2025 examination topic revision guide (provisional)');
  assert.ok(chemistryExamGuide);
  assert.equal(chemistryExamGuide.language, 'both');
  const chemistryTheoryPaper = initialPapers.find((paper) =>
    paper.subject_name === 'Chemistry' && paper.paper_code === 'B020101T');
  const chemistryPracticalPaper = initialPapers.find((paper) =>
    paper.subject_name === 'Chemistry' && paper.paper_code === 'B020102P');
  assert.equal(chemistryTheoryPaper.source_url,
    'https://msuniversity.ac.in/uploads/pdflist/pdf/1760426461_2ddd020bf671b1f599c9.pdf');
  assert.equal(chemistryTheoryPaper.unit_count, 8);
  assert.equal(chemistryPracticalPaper.unit_count, 4);
  assert.equal(chemistryTheoryPaper.source_status, 'content_reviewed');
  assert.equal(chemistryPracticalPaper.paper_type, 'practical');
  const theoryUnitRows = chemistryTheoryPaper.units;
  assert.deepEqual(theoryUnitRows.map((unit) => unit.title), [
    'Molecular Polarity and Weak Chemical Forces',
    'Simple Bonding Theories of Molecules',
    'Periodic Properties of Atoms',
    'Recapitulation of Basics of Organic Chemistry',
    'Mechanism of Organic Reactions',
    'Stereochemistry',
    'Basic Computer System (in brief)',
    'Mathematical Concepts for Chemistry'
  ]);
  const chemistryTheoryNotes = chemistryNotes.data.notes.filter((note) => /^Unit [IVX]+:/.test(note.title));
  assert.equal(chemistryTheoryNotes.length, 8);
  for (const [index, unit] of theoryUnitRows.entries()) {
    const note = chemistryTheoryNotes.find((candidate) => candidate.title.includes(unit.title));
    assert.ok(note, unit.title);
    assert.equal(note.language, 'both');
    assert.equal(note.status, 'published');
    assert.equal(note.syllabus_status, 'verified');
    const detail = await request(`/notes/${note.id}`);
    const blocks = detail.data.note.content;
    assert.ok(blocks.some((block) => block.type === 'diagram'), unit.title);
    assert.ok(blocks.some((block) => block.type === 'formula'), unit.title);
    assert.ok(blocks.some((block) => block.type === 'example'), unit.title);
    assert.ok(blocks.some((block) => block.text?.includes('मौलिक MCQ अभ्यास')), unit.title);
    const englishBlocks = localizeNotebookBlocks(blocks, 'en');
    const hindiBlocks = localizeNotebookBlocks(blocks, 'hi');
    assert.ok(englishBlocks.some((block) => /[A-Za-z]/u.test(block.text || '')), `${unit.title} English`);
    assert.ok(hindiBlocks.some((block) => /[\u0900-\u097f]/u.test(block.text || '')), `${unit.title} Hindi`);
    const questions = await request(`/subjects/${chemistrySubjectId}/questions?noteId=${note.id}`, {
      cookie: studentCookie
    });
    assert.equal(questions.status, 200);
    assert.equal(questions.data.questions.length, 5, unit.title);
    assert.ok(questions.data.questions.every((question) => question.options.length === 4), unit.title);
    const storedQuestions = db.prepare('SELECT options,answer_index,explanation FROM questions WHERE note_id=?').all(note.id);
    assert.equal(storedQuestions.length, 5, unit.title);
    assert.ok(storedQuestions.every((question) => {
      const options = JSON.parse(question.options);
      return options.length === 4 && question.answer_index >= 0 &&
        question.answer_index < options.length && question.explanation.length > 0;
    }), `${unit.title} answer keys and explanations`);
    const resources = unit.topics.flatMap((topic) => topic.resources);
    assert.ok(resources.some((resource) => resource.resource_type === 'notes' &&
      resource.resource_url === `/notes/${note.id}`), unit.title);
    assert.ok(resources.some((resource) => resource.resource_type === 'quiz' &&
      resource.resource_url === `/practice?subjectId=${chemistrySubjectId}&noteId=${note.id}`), unit.title);
    assert.equal(unit.position, index + 1);
  }
  const chemistryPracticalNotes = chemistryNotes.data.notes.filter((note) => note.title.startsWith('Practical '));
  assert.equal(chemistryPracticalNotes.length, 4);
  const expectedExperiments = [
    3, 2, 3, 3
  ];
  assert.deepEqual(chemistryPracticalPaper.units.map((unit) => {
    const note = chemistryPracticalNotes.find((item) => item.title.includes(unit.title));
    assert.ok(note, unit.title);
    assert.equal(note.syllabus_status, 'verified');
    const blocks = JSON.parse(db.prepare('SELECT content FROM notes WHERE id=?').get(note.id).content);
    assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Apparatus:')));
    assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('Observation record:')));
    assert.ok(blocks.some((block) => block.type === 'example' && block.title.includes('Procedure')));
    assert.ok(blocks.some((block) => block.type === 'text' && block.text.includes('मौखिकी:')));
    assert.ok(blocks.some((block) => block.type === 'callout' && block.title.includes('Precautions')));
    assert.ok(blocks.some((block) => block.type === 'diagram'));
    return blocks.filter((block) => block.type === 'heading' &&
      /^\d+\./u.test(block.text)).length;
  }), expectedExperiments);
  assert.equal(chemistryPracticalNotes.reduce((count, note) =>
    count + JSON.parse(db.prepare('SELECT content FROM notes WHERE id=?').get(note.id).content)
      .filter((block) => block.type === 'heading' && /^\d+\./u.test(block.text)).length, 0), 11);
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM questions WHERE subject_id=? AND note_id<>?")
    .get(chemistrySubjectId, chemistryExamGuide.id).count, 40);
  const chemistryGuideDetail = await request(`/notes/${chemistryExamGuide.id}`);
  assert.ok(chemistryGuideDetail.data.note.content.some((block) =>
    block.type === 'heading' && block.text === 'Very Short Questions | अति लघु उत्तरीय'));
  assert.ok(chemistryGuideDetail.data.note.content.some((block) =>
    block.type === 'heading' && block.text === 'Long-answer topics | दीर्घ उत्तरीय विषय'));
  const chemistryExamBlocks = chemistryGuideDetail.data.note.content;
  const chemistryHeadings = chemistryExamBlocks.filter((block) => block.type === 'heading').map((block) => block.text);
  const veryShortIndex = chemistryHeadings.indexOf('Very Short Questions | अति लघु उत्तरीय');
  const shortIndex = chemistryHeadings.indexOf('Short-answer topics | लघु उत्तरीय विषय');
  const longIndex = chemistryHeadings.indexOf('Long-answer topics | दीर्घ उत्तरीय विषय');
  const workedExamplesIndex = chemistryHeadings.indexOf('Worked examples and structure diagrams | हल किए उदाहरण और संरचना-चित्र');
  assert.deepEqual([shortIndex - veryShortIndex - 1, longIndex - shortIndex - 1, workedExamplesIndex - longIndex - 1], [5, 3, 5]);
  for (const title of [
    'Bond length', 'Fish-hook arrow', 'Carbene', 'Racemization', 'Inversion', 'Hydrogen bonding',
    'Ionisation enthalpy', 'R/S nomenclature', 'Molecular orbital theory', 'Hybridisation',
    'Carbanions', 'Conformational analysis of ethane', 'Electron gain enthalpy'
  ]) {
    assert.ok(chemistryExamBlocks.some((block) => block.type === 'heading' && block.text.includes(title)), title);
  }
  assert.ok(chemistryExamBlocks.filter((block) => block.type === 'example').length >= 13);
  assert.ok(chemistryExamBlocks.filter((block) => block.type === 'diagram').length >= 9);
  assert.match(JSON.stringify(chemistryExamBlocks), /[\u0900-\u097f]/u);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?')
    .get(chemistryExamGuide.id).count, 13);
  assert.equal(db.prepare('SELECT COUNT(DISTINCT prompt) AS count FROM questions WHERE note_id=?')
    .get(chemistryExamGuide.id).count, 13);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=? AND length(explanation)>0')
    .get(chemistryExamGuide.id).count, 13);
  for (const block of chemistryExamBlocks.filter((item) => item.type === 'formula')) {
    assert.match(katex.renderToString(block.latex, { throwOnError: true, displayMode: true }), /class="katex"/);
  }
  const chemistrySearch = await request(`/notes?subjectId=${chemistrySubjectId}&search=Electron%20gain%20enthalpy`);
  assert.ok(chemistrySearch.data.notes.some((note) => note.id === chemistryExamGuide.id));
  const mathUnitNote = published.data.notes.find((note) => note.unit_name === 'Unit I');
  assert.ok(mathUnitNote);
  assert.equal(mathUnitNote.topic_name, 'Sequences and series');
  const mathUnitNoteDetail = await request(`/notes/${mathUnitNote.id}`);
  assert.equal(mathUnitNoteDetail.status, 200);
  const mathUnitBlocks = mathUnitNoteDetail.data.note.content;
  const parsedMathTables = mathUnitBlocks.filter((block) => block.type === 'table')
    .map((block) => ({ source: block.text, rows: parseNotebookTable(block.text) }));
  assert.ok(parsedMathTables.length >= 3);
  assert.ok(parsedMathTables.every(({ rows }) => rows.length > 1 &&
    rows.every((row) => row.length === rows[0].length)));
  assert.ok(parsedMathTables.some(({ source, rows }) => source.startsWith('Description | Example | Property') &&
    rows.length === 6 && rows[0].length === 3));
  assert.ok(parsedMathTables.some(({ source, rows }) => source.startsWith('Test | Typical clue | Conclusion') &&
    rows.some((row) => row[0] === 'Comparison') && rows[0].length === 3));
  assert.ok(mathUnitBlocks.some((block) => block.type === 'formula'));
  assert.ok(mathUnitBlocks.some((block) => block.type === 'callout' && block.tone === 'red'));
  assert.equal(mathUnitBlocks.filter((block) => block.type === 'heading' &&
    block.text === '12. Complete Unit I notes | इकाई I के सम्पूर्ण नोट्स').length, 1);
  assert.ok(mathUnitBlocks.some((block) => block.type === 'text' && block.language === 'hi' && block.text.includes('अनुक्रम')));
  assert.ok(mathUnitBlocks.some((block) => block.type === 'diagram' && block.title === 'Sequence convergence diagram'));
  assert.equal(mathUnitBlocks.filter((block) => block.type === 'mcq' && block.answer && block.explanation).length, 16);
  const unitQuestionCount = db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?').get(mathUnitNote.id).count;
  assert.equal(unitQuestionCount, 18);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=? AND length(explanation)>0')
    .get(mathUnitNote.id).count, 18);
  assert.equal(db.prepare('SELECT COUNT(DISTINCT prompt) AS count FROM questions WHERE note_id=?')
    .get(mathUnitNote.id).count, 18);
  const mathUnitTwoNote = published.data.notes.find((note) =>
    note.title === 'Unit II: Limits, continuity and differentiability');
  assert.ok(mathUnitTwoNote);
  assert.equal(mathUnitTwoNote.topic_name, 'Limits, continuity and differentiability');
  const mathUnitTwoDetail = await request(`/notes/${mathUnitTwoNote.id}`);
  assert.equal(mathUnitTwoDetail.status, 200);
  const mathUnitTwoBlocks = mathUnitTwoDetail.data.note.content;
  assert.equal(mathUnitTwoBlocks.filter((block) => block.type === 'heading' &&
    block.text === '12. Complete Unit II notes | इकाई II के सम्पूर्ण नोट्स').length, 1);
  assert.ok(mathUnitTwoBlocks.some((block) => block.type === 'callout' &&
    block.text.includes('Borel’s theorem') && block.text.includes('Darboux')));
  const borelStatement = mathUnitTwoBlocks.find((block) =>
    block.type === 'text' && block.text.startsWith('Borel’s compactness theorem for a closed bounded interval'));
  assert.ok(borelStatement);
  assert.ok(borelStatement.text.includes(
    'every open cover of [a,b] has a finite subcover (often presented as the Heine–Borel theorem).'
  ));
  assert.ok(mathUnitTwoBlocks.some((block) => block.type === 'formula' &&
    block.label.includes('Cauchy ε–δ')));
  assert.ok(mathUnitTwoBlocks.some((block) => block.type === 'text' &&
    block.language === 'hi' && block.text.includes('कॉशी की ε–δ परिभाषा')));
  assert.ok(mathUnitTwoBlocks.some((block) => block.type === 'diagram' &&
    block.title === 'Continuity curve diagram'));
  const unitTwoMcqs = mathUnitTwoBlocks.filter((block) => block.type === 'mcq' &&
    block.answer && block.explanation);
  assert.equal(unitTwoMcqs.length, 16);
  assert.ok(mathUnitTwoBlocks.some((block) => block.type === 'text' &&
    block.text.startsWith('Solve first; answers follow in order.') && block.text.includes('12. Find the derivative')));
  const unitTwoQuestionCount = db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?')
    .get(mathUnitTwoNote.id).count;
  assert.equal(unitTwoQuestionCount, 18);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=? AND length(explanation)>0')
    .get(mathUnitTwoNote.id).count, 18);
  assert.equal(db.prepare('SELECT COUNT(DISTINCT prompt) AS count FROM questions WHERE note_id=?')
    .get(mathUnitTwoNote.id).count, 18);
  const setTheoryNote = published.data.notes.find((note) => note.title === 'Set Theory: notation, subsets and operations');
  assert.ok(setTheoryNote);
  assert.equal(setTheoryNote.language, 'both');
  assert.equal(setTheoryNote.syllabus_status, 'provisional');
  const setTheoryDetail = await request(`/notes/${setTheoryNote.id}`);
  assert.equal(setTheoryDetail.status, 200);
  const setTheoryBlocks = setTheoryDetail.data.note.content;
  assert.ok(setTheoryBlocks.some((block) => block.text === '1. Learning objectives'));
  assert.ok(setTheoryBlocks.some((block) => block.language === 'hi' && block.text.includes('समुच्चय')));
  assert.ok(setTheoryBlocks.some((block) => block.type === 'formula' && block.latex.includes('|A\\cup B|')));
  assert.ok(setTheoryBlocks.some((block) => block.type === 'diagram'));
  assert.ok(setTheoryBlocks.some((block) => block.type === 'example' && block.language === 'hi'));
  assert.ok(setTheoryBlocks.filter((block) => block.type === 'mcq').length >= 5);
  assert.match(setTheoryBlocks[0].text, /not listed there/);
  const semesterOne = syllabus.data.semesters[0];
  const mappedMathPaper = semesterOne.papers.find((paper) => paper.subject_name === 'Mathematics' && paper.paper_code === '0120301');
  const mappedPhysicsPaper = semesterOne.papers.find((paper) => paper.subject_name === 'Physics' && paper.paper_code === '0120101');
  assert.ok(mappedMathPaper.resources.some((resource) => resource.resource_url === `/notes/${setTheoryNote.id}` &&
    resource.label === 'Supplementary Set Theory notes (not an official Unit I topic)'));
  assert.ok(mappedMathPaper.resources.some((resource) => resource.resource_url === `/notes/${mathExamGuide.id}` &&
    resource.label.includes('Provisional topic guide')));
  const mappedChemistryPaper = semesterOne.papers.find((paper) => paper.subject_name === 'Chemistry');
  assert.ok(mappedChemistryPaper.resources.some((resource) => resource.resource_url === `/notes/${chemistryExamGuide.id}` &&
    resource.label.includes('Provisional topic guide')));
  assert.ok(mappedMathPaper.units.find((unit) => unit.title === 'Unit I').topics[0].resources.some((resource) =>
    resource.label === 'Practice MCQs: Sequences and series' &&
    resource.resource_url === `/practice?subjectId=${subjectId}&noteId=${mathUnitNote.id}`));
  assert.ok(mappedMathPaper.units.find((unit) => unit.title === 'Unit II').topics[0].resources.some((resource) =>
    resource.label === 'Practice MCQs: Limits, continuity and differentiability' &&
    resource.resource_url === `/practice?subjectId=${subjectId}&noteId=${mathUnitTwoNote.id}`));
  assert.ok(db.prepare('SELECT COUNT(*) AS count FROM questions WHERE note_id=?').get(setTheoryNote.id).count >= 7);
  assert.equal(mappedMathPaper.units.length, 8);
  assert.equal(mappedPhysicsPaper.units.length, 8);
  assert.equal(mappedMathPaper.units.flatMap((unit) => unit.topics).length, 8);
  assert.ok(mappedMathPaper.units.flatMap((unit) => unit.topics).every((topic) =>
    topic.resources.some((resource) => resource.resource_type === 'notes') &&
    topic.resources.some((resource) => resource.resource_type === 'mcq')));
  assert.equal(db.prepare("SELECT COUNT(*) AS count FROM questions WHERE subject_id=?").get(
    mappedPhysicsPaper.subject_id).count, 40);
  const physicsNotes = await request(`/notes?subjectId=${mappedPhysicsPaper.subject_id}`);
  assert.equal(physicsNotes.data.notes.length, 8);
  const waveNote = physicsNotes.data.notes.find((note) => note.title.includes('Wave motion'));
  const waveDetail = await request(`/notes/${waveNote.id}`);
  assert.ok(waveDetail.data.note.content.some((block) => block.type === 'diagram' && block.title === 'Wave motion diagram'));
  const noteId = published.data.notes[0].id;

  assert.equal((await request(`/progress/${noteId}`, { cookie: studentCookie })).data.completed, false);
  assert.equal((await request(`/progress/${noteId}`, {
    method: 'PUT', body: {}, cookie: studentCookie
  })).status, 400);
  assert.equal((await request(`/progress/${noteId}`, {
    method: 'PUT', body: { completed: 'true' }, cookie: studentCookie
  })).status, 400);
  assert.equal((await request(`/bookmarks/${noteId}`, { method: 'PUT', cookie: studentCookie })).status, 200);
  assert.equal((await request('/bookmarks', { cookie: studentCookie })).data.notes[0].id, noteId);
  assert.equal((await request(`/progress/${noteId}`, { method: 'PUT', body: { completed: true }, cookie: studentCookie })).data.completed, true);
  assert.equal((await request(`/progress/${noteId}`, { cookie: studentCookie })).data.completed, true);

  const questions = await request(`/subjects/${subjectId}/questions`, { cookie: studentCookie });
  assert.ok(questions.data.questions.length > 0);
  const incompleteAttempt = await request(`/subjects/${subjectId}/quiz-attempts`, {
    method: 'POST',
    body: { answers: questions.data.questions.map((_, index) => index === 0 ? -1 : 0) },
    cookie: studentCookie
  });
  assert.equal(incompleteAttempt.status, 400);
  assert.equal((await request('/subjects/not-a-subject/questions', { cookie: studentCookie })).status, 400);
  const attempt = await request(`/subjects/${subjectId}/quiz-attempts`, {
    method: 'POST',
    body: { answers: questions.data.questions.map(() => 0) },
    cookie: studentCookie
  });
  assert.equal(attempt.status, 200);
  assert.equal(attempt.data.total, questions.data.questions.length);
  const unitQuestions = await request(`/subjects/${subjectId}/questions?noteId=${mathUnitNote.id}`, { cookie: studentCookie });
  assert.equal(unitQuestions.status, 200);
  assert.equal(unitQuestions.data.questions.length, 18);
  const unitAnswerIndexes = db.prepare('SELECT answer_index FROM questions WHERE subject_id=? AND note_id=? ORDER BY id')
    .all(subjectId, mathUnitNote.id).map((question) => question.answer_index);
  const unitAttempt = await request(`/subjects/${subjectId}/quiz-attempts`, {
    method: 'POST',
    body: { noteId: mathUnitNote.id, answers: unitAnswerIndexes },
    cookie: studentCookie
  });
  assert.equal(unitAttempt.status, 200);
  assert.equal(unitAttempt.data.score, 18);
  assert.ok(unitAttempt.data.results.every((result) => result.explanation));
  assert.equal((await request(`/subjects/${subjectId}/questions?noteId=999999`, { cookie: studentCookie })).status, 404);

  assert.equal((await request('/admin/content/notes', { cookie: studentCookie })).status, 403);
  assert.equal((await request('/admin/syllabus', { cookie: studentCookie })).status, 403);
  const adminLogin = await request('/auth/login', {
    method: 'POST',
    body: { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }
  });
  assert.equal(adminLogin.status, 200);
  const adminCookie = adminLogin.cookie;
  const topic = db.prepare('SELECT id FROM topics LIMIT 1').get();
  const uploaded = await request('/admin/assets', {
    method: 'POST',
    cookie: adminCookie,
    body: {
      filename: 'pixel.png',
      contentType: 'image/png',
      data: 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/d9sAAAAASUVORK5CYII='
    }
  });
  assert.equal(uploaded.status, 201);
  const imageResponse = await fetch(`${baseUrl}/assets/${uploaded.data.id}`);
  assert.equal(imageResponse.status, 200);
  assert.match(imageResponse.headers.get('content-type'), /image\/png/);
  const content = [{ type: 'heading', text: 'Test draft' }, { type: 'formula', latex: 'x^2' }, { type: 'image', assetId: uploaded.data.id }];
  const prematureCreate = await request('/admin/content/notes', {
    method: 'POST',
    cookie: adminCookie,
    body: { parentId: topic.id, title: 'Premature published note', language: 'en', content, status: 'published', syllabus_status: 'provisional' }
  });
  assert.equal(prematureCreate.status, 400);
  const draft = await request('/admin/content/notes', {
    method: 'POST',
    cookie: adminCookie,
    body: { parentId: topic.id, title: 'Integration test draft', language: 'en', content, status: 'draft', syllabus_status: 'provisional' }
  });
  assert.equal(draft.status, 201);
  assert.equal((await request('/notes')).data.notes.some((note) => note.id === draft.data.id), false);
  assert.equal((await request('/notes?search=Integration%20test%20note')).data.notes.some((note) => note.id === draft.data.id), false);
  assert.equal((await request(`/notes/${draft.data.id}`)).status, 404);
  const prematurePublish = await request(`/admin/content/notes/${draft.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { status: 'published', title: 'Edited integration test note', content }
  });
  assert.equal(prematurePublish.status, 400);
  const editorialApproval = await request(`/admin/notes/${draft.data.id}/editorial`, {
    method: 'PUT',
    cookie: adminCookie,
    body: {
      editorialStatus: 'approved',
      authoringMethod: 'ai_assisted',
      reviewerNotes: 'Automated integration fixture approval for publication gate.',
      checklist: {
        academicAccuracy: true, syllabusAlignment: true, naturalLanguage: true,
        bilingualParity: true, examplesAndSolutions: true, formulasAndDerivations: true,
        diagramsAndLabels: true, examReadiness: true, sourceCitation: true
      }
    }
  });
  assert.equal(editorialApproval.status, 200);
  assert.equal((await request(`/admin/content/notes/${draft.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { status: 'published', title: 'Edited integration test note', content }
  })).status, 200);
  const detail = await request(`/notes/${draft.data.id}`);
  assert.equal(detail.status, 200);
  assert.equal(detail.data.note.title, 'Edited integration test note');
  assert.deepEqual(detail.data.note.content, content);
  assert.equal((await request('/dashboard', { cookie: studentCookie })).data.summary.quizzes, 2);
  const mathGuideAnswerIndexes = db.prepare('SELECT answer_index FROM questions WHERE note_id=? ORDER BY id')
    .all(mathExamGuide.id).map((question) => question.answer_index);
  const mathGuideAttempt = await request(`/subjects/${subjectId}/quiz-attempts`, {
    method: 'POST',
    cookie: studentCookie,
    body: { noteId: mathExamGuide.id, answers: mathGuideAnswerIndexes }
  });
  assert.equal(mathGuideAttempt.status, 200);
  assert.equal(mathGuideAttempt.data.score, 12);

  const addedQuestion = await request('/admin/questions', {
    method: 'POST',
    cookie: adminCookie,
    body: { subjectId, prompt: 'Test question?', options: ['Yes', 'No'], answerIndex: 0, explanation: 'A test.' }
  });
  assert.equal(addedQuestion.status, 201);
  assert.equal((await request(`/admin/questions/${addedQuestion.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { subjectId, prompt: 'Updated test question?', options: ['Correct', 'Incorrect'], answerIndex: 0, explanation: 'Updated.', difficulty: 'easy' }
  })).status, 200);
  assert.equal((await request('/admin/questions', { cookie: adminCookie })).data.questions.some((question) => question.prompt === 'Updated test question?'), true);

  const syllabusAdmin = await request('/admin/syllabus', { cookie: adminCookie });
  assert.ok(syllabusAdmin.data.papers.length > 18);
  assert.equal(new Set(syllabusAdmin.data.papers.map((paper) => `${paper.semester_id}:${paper.subject_name}`)).size, 30);
  assert.equal(syllabusAdmin.data.sources.length, 8);
  const mathPaper = syllabusAdmin.data.papers.find((paper) => paper.subject_name === 'Mathematics' && paper.semester_name === 'Semester 1');
  const mathCourseId = db.prepare(`SELECT y.course_id FROM subjects s JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id WHERE s.id=?`).get(mathPaper.subject_id).course_id;
  const mathYearId = db.prepare(`SELECT y.id FROM subjects s JOIN semesters se ON se.id=s.semester_id
    JOIN academic_years y ON y.id=se.year_id WHERE s.id=?`).get(mathPaper.subject_id).id;
  const source = syllabusAdmin.data.sources.find((item) => item.id === mathPaper.source_id);
  const rejectedSourceReview = await request(`/admin/syllabus/sources/${source.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { sourceStatus: 'content_reviewed' }
  });
  assert.equal(rejectedSourceReview.status, 400);
  const rejectedPaperVerification = await request(`/admin/syllabus/papers/${mathPaper.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { paperTitle: 'Test paper', verificationStatus: 'verified', verificationNotes: 'Pending official review of the document.' }
  });
  assert.equal(rejectedPaperVerification.status, 400);
  assert.equal((await request(`/admin/syllabus/sources/${source.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { sourceStatus: 'content_reviewed', sourceNotes: 'Test review of the document page and paper title.' }
  })).status, 200);
  assert.equal((await request(`/admin/syllabus/papers/${mathPaper.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { paperTitle: 'Test paper', paperCode: '', paperType: 'theory', academicSession: source.academic_session, verificationStatus: 'verified', verificationNotes: 'Test review of the title on page 1.' }
  })).status, 200);
  const unit = await request('/admin/syllabus/units', {
    method: 'POST',
    cookie: adminCookie,
    body: { paperId: mathPaper.id, title: 'Test unit', position: 1 }
  });
  assert.equal(unit.status, 201);
  assert.equal((await request(`/admin/syllabus/units/${unit.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { title: 'Edited test unit', position: 2, coverageStatus: 'covered', sourceLocator: 'Page 5' }
  })).status, 200);
  const syllabusTopic = await request('/admin/syllabus/topics', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: unit.data.id, title: 'Test topic', position: 1 }
  });
  assert.equal(syllabusTopic.status, 201);
  assert.equal((await request(`/admin/syllabus/topics/${syllabusTopic.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: { title: 'Edited test topic', position: 3, sourceLocator: 'Page 6' }
  })).status, 200);
  const syllabusResource = await request('/admin/syllabus/resources', {
    method: 'POST',
    cookie: adminCookie,
    body: { paperId: mathPaper.id, resourceType: 'pdf', label: 'Future PDF' }
  });
  assert.equal(syllabusResource.status, 201);
  const updatedSyllabus = await request('/syllabus', { cookie: studentCookie });
  const updatedPaper = updatedSyllabus.data.semesters[0].papers.find((paper) => paper.id === mathPaper.id);
  const updatedUnit = updatedPaper.units.find((item) => item.id === unit.data.id);
  assert.equal(updatedPaper.verification_status, 'verified');
  assert.equal(updatedUnit.coverage_status, 'covered');
  assert.equal(updatedUnit.title, 'Edited test unit');
  assert.equal(updatedUnit.source_locator, 'Page 5');
  assert.equal(updatedUnit.topics[0].title, 'Edited test topic');
  assert.equal(updatedUnit.topics[0].source_locator, 'Page 6');
  assert.equal(updatedPaper.resources.some((resource) => resource.resource_type === 'pdf'), true);
  assert.equal((await request(`/admin/syllabus/resources/${syllabusResource.data.id}`, {
    method: 'DELETE',
    cookie: adminCookie
  })).status, 200);
  assert.equal((await request('/admin/syllabus', { cookie: adminCookie })).data.papers
    .find((paper) => paper.id === mathPaper.id).resources.some((resource) => resource.id === syllabusResource.data.id), false);

  assert.equal((await request('/admin/lectures', { cookie: studentCookie })).status, 403);
  assert.equal((await request('/lectures/library')).status, 401);
  const playlist = await request('/admin/lecture-playlists', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: unit.data.id, title: 'Unit video series' }
  });
  assert.equal(playlist.status, 201);
  const secondUnit = await request('/admin/syllabus/units', {
    method: 'POST',
    cookie: adminCookie,
    body: { paperId: mathPaper.id, title: 'Another unit', position: 2 }
  });
  const secondTopic = await request('/admin/syllabus/topics', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: secondUnit.data.id, title: 'Topic in another unit', position: 1 }
  });
  const mismappedLecture = await request('/admin/lectures', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: unit.data.id, topicId: secondTopic.data.id, title: 'Wrong topic', videoUrl: 'https://youtu.be/abcdefghijk' }
  });
  assert.equal(mismappedLecture.status, 400);
  assert.equal((await request('/admin/lectures', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: unit.data.id, topicId: syllabusTopic.data.id, title: 'Unsafe URL', videoUrl: 'javascript:alert(1)' }
  })).status, 400);
  assert.equal((await request('/lectures/1/progress', {
    method: 'PUT', body: { lastPositionSeconds: 30 }
  })).status, 401);
  const lecture = await request('/admin/lectures', {
    method: 'POST',
    cookie: adminCookie,
    body: {
      unitId: unit.data.id, topicId: syllabusTopic.data.id, playlistId: playlist.data.id,
      title: 'Introduction lecture', description: 'A test video lecture.', videoUrl: 'https://youtu.be/abcdefghijk',
      instructorName: 'Dr. Test Lecturer', durationSeconds: 600, language: 'en', position: 1, thumbnailUrl: 'https://example.test/thumbnail.jpg', status: 'draft'
    }
  });
  assert.equal(lecture.status, 201);
  assert.equal((await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie })).data.videos.length, 0);
  assert.equal((await request(`/lectures/library?unitId=${unit.data.id}`, { cookie: studentCookie })).data.lectures.length, 0);
  const draftCoverage = await request('/admin/lectures', { cookie: adminCookie });
  assert.equal(draftCoverage.data.summary.draft, 1);
  assert.equal(draftCoverage.data.summary.published, 0);
  assert.equal((await request(`/admin/lectures/${lecture.data.id}`, {
    method: 'PUT',
    cookie: adminCookie,
    body: {
      unitId: unit.data.id, topicId: syllabusTopic.data.id, playlistId: playlist.data.id,
      title: 'Updated lecture', description: 'Updated details.', videoUrl: 'https://www.youtube.com/watch?v=abcdefghijk',
      durationSeconds: 720, language: 'both', position: 2, thumbnailUrl: '', status: 'published'
    }
  })).status, 200);
  const lectureFilters = new URLSearchParams({
    semesterId: String(mathPaper.semester_id), subjectId: String(mathPaper.subject_id),
    unitId: String(unit.data.id), topicId: String(syllabusTopic.data.id)
  });
  const filteredLectures = await request(`/admin/lectures?${lectureFilters}`, { cookie: adminCookie });
  assert.equal(filteredLectures.status, 200);
  assert.equal(filteredLectures.data.lectures.length, 1);
  assert.equal(filteredLectures.data.lectures[0].title, 'Updated lecture');
  assert.equal(filteredLectures.data.lectures[0].instructor_name, 'Dr. Test Lecturer');
  assert.equal(filteredLectures.data.lectures[0].playlist_title, 'Unit video series');
  assert.equal(filteredLectures.data.coverage.find((item) => item.unit_id === unit.data.id).hasCoverage, true);
  const unitLectures = await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie });
  assert.equal(unitLectures.data.videos.length, 1);
  assert.equal(unitLectures.data.videos[0].topic_id, syllabusTopic.data.id);
  assert.equal(unitLectures.data.videos[0].source.kind, 'youtube');
  assert.equal(unitLectures.data.videos[0].completed, false);
  const libraryResults = await request(`/lectures/library?courseId=${mathCourseId}&yearId=${mathYearId}&semesterId=${mathPaper.semester_id}&subjectId=${mathPaper.subject_id}&unitId=${unit.data.id}&topicId=${syllabusTopic.data.id}&search=Updated`, { cookie: studentCookie });
  assert.equal(libraryResults.status, 200);
  assert.equal(libraryResults.data.lectures.length, 1);
  assert.equal(libraryResults.data.lectures[0].title, 'Updated lecture');
  assert.equal((await request(`/lectures/library?courseId=${mathCourseId}&search=Edited`, { cookie: studentCookie })).data.lectures[0].id, lecture.data.id);
  assert.equal((await request(`/lectures/library?courseId=${mathCourseId}&view=recent`, { cookie: studentCookie })).data.lectures[0].id, lecture.data.id);
  assert.equal((await request('/lectures/library?view=invalid', { cookie: studentCookie })).status, 400);
  assert.equal((await request(`/lectures/library?view=continue&courseId=${mathCourseId}`, { cookie: studentCookie })).data.lectures.length, 0);
  assert.ok(unitLectures.data.resources.some((resource) => resource.resource_type === 'notes'));
  assert.equal((await request(`/lectures/${lecture.data.id}/progress`, {
    method: 'PUT', cookie: studentCookie, body: { lastPositionSeconds: 120 }
  })).data.lastPositionSeconds, 120);
  assert.equal((await request(`/lectures/library?view=continue&courseId=${mathCourseId}`, { cookie: studentCookie })).data.lectures[0].id, lecture.data.id);
  assert.equal((await request('/lectures/continue', { cookie: studentCookie })).data.lecture.id, lecture.data.id);
  assert.equal((await request(`/lecture-bookmarks/${lecture.data.id}`, { method: 'PUT', cookie: studentCookie })).data.bookmarked, true);
  assert.equal((await request(`/lectures/library?view=bookmarked&courseId=${mathCourseId}`, { cookie: studentCookie })).data.lectures[0].id, lecture.data.id);
  assert.equal((await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie })).data.videos[0].bookmarked, true);
  assert.equal((await request('/lecture-bookmarks', { cookie: studentCookie })).data.lectures[0].id, lecture.data.id);
  assert.equal((await request(`/lectures/${lecture.data.id}/progress`, {
    method: 'PUT', cookie: studentCookie, body: { completed: true }
  })).data.completed, true);
  assert.equal((await request(`/lectures/library?view=completed&courseId=${mathCourseId}`, { cookie: studentCookie })).data.lectures[0].completed, true);
  assert.equal((await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie })).data.progress.percent, 100);
  assert.equal((await request('/lectures/progress', { cookie: studentCookie })).data.subjects
    .find((entry) => entry.subject_id === mathPaper.subject_id).completed, 1);
  assert.equal((await request('/lectures/continue', { cookie: studentCookie })).data.lecture, null);
  assert.equal((await request(`/lecture-bookmarks/${lecture.data.id}`, { method: 'DELETE', cookie: studentCookie })).data.bookmarked, false);
  const directLecture = await request('/admin/lectures', {
    method: 'POST',
    cookie: adminCookie,
    body: { unitId: unit.data.id, title: 'Direct video file', videoUrl: 'https://cdn.example.test/lecture.mp4', status: 'published' }
  });
  assert.equal(directLecture.status, 201);
  assert.equal((await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie })).data.videos
    .find((item) => item.id === directLecture.data.id).source.kind, 'direct');
  assert.deepEqual((await request(`/syllabus/units/${unit.data.id}/lectures`, { cookie: studentCookie })).data.videos
    .map((item) => item.title), ['Direct video file', 'Updated lecture']);
  const publishedCoverage = await request('/admin/lectures', { cookie: adminCookie });
  assert.equal(publishedCoverage.data.summary.total, 2);
  assert.equal(publishedCoverage.data.summary.published, 2);
  assert.ok(publishedCoverage.data.summary.subjects.some((item) => item.subject_name === 'Mathematics' && item.published === 2));
  assert.ok(publishedCoverage.data.summary.subjects.some((item) => item.subject_name === 'Chemistry' && item.published === 0));
  assert.equal(publishedCoverage.data.summary.semesters.length, 6);
  assert.ok(publishedCoverage.data.recent.some((item) => item.title === 'Direct video file'));
  assert.equal((await request(`/admin/lectures/${lecture.data.id}`, { method: 'DELETE', cookie: adminCookie })).status, 200);
  assert.equal((await request(`/admin/lectures/${directLecture.data.id}`, { method: 'DELETE', cookie: adminCookie })).status, 200);
  assert.equal(db.prepare('SELECT COUNT(*) AS count FROM lecture_progress WHERE video_id=?').get(lecture.data.id).count, 0);
  assert.equal((await request(`/admin/lecture-playlists/${playlist.data.id}`, { method: 'DELETE', cookie: adminCookie })).status, 200);
  assert.equal((await request(`/admin/lectures/${lecture.data.id}`, { method: 'DELETE', cookie: adminCookie })).status, 404);
});

test('authentication rejects anonymous admin access and destroys logged-out sessions', async () => {
  assert.equal((await request('/admin/content/notes')).status, 401);
  const login = await request('/auth/login', {
    method: 'POST',
    body: { email: 'student@example.test', password: 'student-test-password' }
  });
  assert.equal(login.status, 200);
  assert.equal((await request('/auth/me', { cookie: login.cookie })).data.user.role, 'student');
  assert.equal((await request('/admin/content/notes', { cookie: login.cookie })).status, 403);
  assert.equal((await request('/auth/logout', { method: 'POST', cookie: login.cookie })).status, 200);
  assert.equal((await request('/auth/me', { cookie: login.cookie })).data.user, null);
});


test('login attempts are rate-limited with a retry hint', async () => {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const response = await request('/auth/login', {
      method: 'POST',
      body: { email: 'missing@example.test', password: 'incorrect-password' }
    });
    assert.equal(response.status, 401);
  }
  const blocked = await request('/auth/login', {
    method: 'POST',
    body: { email: 'missing@example.test', password: 'incorrect-password' }
  });
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.retryAfter) > 0);
});
