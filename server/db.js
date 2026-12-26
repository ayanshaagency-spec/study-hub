import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import bcrypt from 'bcryptjs';
import { assertProductionConfiguration } from './production-config.js';
import { seedSyllabusCatalog } from './syllabus-seed.js';
import { seedSemesterOneContent } from './semester1-content.js';
import { seedExamTopicGuides } from './exam-revision-guides.js';
import { appendSemesterOneStudyBanks } from './chapter-study-bank.js';
import { appendChapterQualityDiagrams } from './chapter-quality-additions.js';
import { seedChemistrySemesterOne } from './chemistry-semester1.js';
import { seedBotanySemesterOneDraft } from './botany-semester1.js';
import { seedBotanyUnitOneDraft } from './botany-unit1.js';
import { seedBotanyUnitThreeDraft } from './botany-unit3.js';
import { seedBotanyUnitFourDraft } from './botany-unit4.js';
import { seedBotanyUnitSevenDraft } from './botany-unit7.js';
import { seedBotanyUnitSixDraft } from './botany-unit6.js';
import { seedBotanyUnitFiveDraft } from './botany-unit5.js';
import { seedZoologyUnitOneDraft } from './zoology-unit1.js';
import { seedZoologyUnitTwoDraft } from './zoology-unit2.js';
import { seedZoologyUnitThreeDraft } from './zoology-unit3.js';
import { seedZoologyUnitFourDraft } from './zoology-unit4.js';
import { seedZoologyUnitFiveDraft } from './zoology-unit5.js';
import { seedZoologyUnitSixDraft } from './zoology-unit6.js';
import { seedZoologyUnitSevenDraft } from './zoology-unit7.js';
import { seedZoologyUnitEightDraft } from './zoology-unit8.js';
import { seedZoologySemesterOnePracticalsDraft } from './zoology-practicals-semester1.js';
import { seedZoologySemesterTwoDrafts } from './zoology-semester2.js';
import { seedZoologySemesterTwoPracticalsDraft } from './zoology-practicals-semester2.js';

assertProductionConfiguration();

const dbPath = path.resolve(process.env.DATABASE_PATH || './data/study-hub.sqlite');
fs.mkdirSync(path.dirname(dbPath), { recursive: true });

export const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = ON');
db.exec('PRAGMA journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE COLLATE NOCASE,
    password_hash TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('student', 'admin')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS universities (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL UNIQUE,
    location TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY,
    university_id INTEGER NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE(university_id, name)
  );
  CREATE TABLE IF NOT EXISTS academic_years (
    id INTEGER PRIMARY KEY,
    course_id INTEGER NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE(course_id, name)
  );
  CREATE TABLE IF NOT EXISTS semesters (
    id INTEGER PRIMARY KEY,
    year_id INTEGER NOT NULL REFERENCES academic_years(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    UNIQUE(year_id, name)
  );
  CREATE TABLE IF NOT EXISTS subjects (
    id INTEGER PRIMARY KEY,
    semester_id INTEGER NOT NULL REFERENCES semesters(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    code TEXT NOT NULL DEFAULT '',
    UNIQUE(semester_id, name)
  );
  CREATE TABLE IF NOT EXISTS units (
    id INTEGER PRIMARY KEY,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    UNIQUE(subject_id, name)
  );
  CREATE TABLE IF NOT EXISTS topics (
    id INTEGER PRIMARY KEY,
    unit_id INTEGER NOT NULL REFERENCES units(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY,
    topic_id INTEGER NOT NULL REFERENCES topics(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    language TEXT NOT NULL DEFAULT 'en',
    content TEXT NOT NULL DEFAULT '[]',
    status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
    syllabus_status TEXT NOT NULL DEFAULT 'provisional',
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS questions (
    id INTEGER PRIMARY KEY,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    note_id INTEGER REFERENCES notes(id) ON DELETE SET NULL,
    prompt TEXT NOT NULL,
    options TEXT NOT NULL,
    answer_index INTEGER NOT NULL,
    explanation TEXT NOT NULL DEFAULT '',
    difficulty TEXT NOT NULL DEFAULT 'medium'
  );
  CREATE TABLE IF NOT EXISTS bookmarks (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    note_id INTEGER NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, note_id)
  );
  CREATE TABLE IF NOT EXISTS progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    note_id INTEGER NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
    completed INTEGER NOT NULL DEFAULT 0,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, note_id)
  );
  CREATE TABLE IF NOT EXISTS quiz_attempts (
    id INTEGER PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    score INTEGER NOT NULL,
    total INTEGER NOT NULL,
    answers TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS assets (
    id INTEGER PRIMARY KEY,
    filename TEXT NOT NULL,
    content_type TEXT NOT NULL,
    data BLOB NOT NULL,
    created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS syllabus_sources (
    id INTEGER PRIMARY KEY,
    university_id INTEGER NOT NULL REFERENCES universities(id) ON DELETE CASCADE,
    document_title TEXT NOT NULL,
    source_url TEXT NOT NULL UNIQUE,
    source_page_url TEXT NOT NULL,
    academic_session TEXT NOT NULL,
    source_status TEXT NOT NULL DEFAULT 'official_listed'
      CHECK(source_status IN ('official_listed', 'content_reviewed', 'superseded')),
    source_notes TEXT NOT NULL DEFAULT '',
    reviewed_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    reviewed_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS syllabus_papers (
    id INTEGER PRIMARY KEY,
    subject_id INTEGER NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    source_id INTEGER REFERENCES syllabus_sources(id) ON DELETE SET NULL,
    academic_session TEXT NOT NULL DEFAULT '',
    paper_title TEXT,
    paper_code TEXT,
    paper_type TEXT NOT NULL DEFAULT 'unclassified'
      CHECK(paper_type IN ('theory', 'practical', 'project', 'unclassified')),
    verification_status TEXT NOT NULL DEFAULT 'pending'
      CHECK(verification_status IN ('pending', 'provisional', 'verified')),
    source_locator TEXT NOT NULL DEFAULT '',
    verification_notes TEXT NOT NULL DEFAULT '',
    verified_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
    verified_at TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS syllabus_units (
    id INTEGER PRIMARY KEY,
    paper_id INTEGER NOT NULL REFERENCES syllabus_papers(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    coverage_status TEXT NOT NULL DEFAULT 'pending'
      CHECK(coverage_status IN ('pending', 'in_progress', 'covered')),
    source_locator TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS syllabus_topics (
    id INTEGER PRIMARY KEY,
    unit_id INTEGER NOT NULL REFERENCES syllabus_units(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    position INTEGER NOT NULL DEFAULT 0,
    coverage_status TEXT NOT NULL DEFAULT 'pending'
      CHECK(coverage_status IN ('pending', 'in_progress', 'covered')),
    source_locator TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS syllabus_resources (
    id INTEGER PRIMARY KEY,
    paper_id INTEGER REFERENCES syllabus_papers(id) ON DELETE CASCADE,
    unit_id INTEGER REFERENCES syllabus_units(id) ON DELETE CASCADE,
    topic_id INTEGER REFERENCES syllabus_topics(id) ON DELETE CASCADE,
    resource_type TEXT NOT NULL CHECK(resource_type IN ('notes', 'pdf', 'audio', 'diagram', 'mcq', 'quiz')),
    label TEXT NOT NULL,
    resource_url TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK((paper_id IS NOT NULL) + (unit_id IS NOT NULL) + (topic_id IS NOT NULL) = 1)
  );
  CREATE TABLE IF NOT EXISTS lecture_playlists (
    id INTEGER PRIMARY KEY,
    unit_id INTEGER NOT NULL REFERENCES syllabus_units(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS video_lectures (
    id INTEGER PRIMARY KEY,
    unit_id INTEGER NOT NULL REFERENCES syllabus_units(id) ON DELETE CASCADE,
    topic_id INTEGER REFERENCES syllabus_topics(id) ON DELETE CASCADE,
    playlist_id INTEGER REFERENCES lecture_playlists(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    instructor_name TEXT NOT NULL DEFAULT '',
    video_url TEXT NOT NULL,
    duration_seconds INTEGER,
    language TEXT NOT NULL DEFAULT 'en' CHECK(language IN ('en', 'hi', 'both', 'other')),
    position INTEGER NOT NULL DEFAULT 0,
    thumbnail_url TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft' CHECK(status IN ('draft', 'published')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CHECK(duration_seconds IS NULL OR duration_seconds >= 0),
    CHECK(position >= 0)
  );
  CREATE TABLE IF NOT EXISTS lecture_progress (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    video_id INTEGER NOT NULL REFERENCES video_lectures(id) ON DELETE CASCADE,
    last_position_seconds INTEGER NOT NULL DEFAULT 0 CHECK(last_position_seconds >= 0),
    completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0, 1)),
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, video_id)
  );
  CREATE TABLE IF NOT EXISTS lecture_bookmarks (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    video_id INTEGER NOT NULL REFERENCES video_lectures(id) ON DELETE CASCADE,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY(user_id, video_id)
  );
  CREATE INDEX IF NOT EXISTS idx_notes_topic ON notes(topic_id);
  CREATE INDEX IF NOT EXISTS idx_questions_subject ON questions(subject_id);
  CREATE INDEX IF NOT EXISTS idx_syllabus_papers_subject ON syllabus_papers(subject_id);
  CREATE INDEX IF NOT EXISTS idx_syllabus_units_paper ON syllabus_units(paper_id);
  CREATE INDEX IF NOT EXISTS idx_video_lectures_unit_position ON video_lectures(unit_id, position, id);
  CREATE INDEX IF NOT EXISTS idx_video_lectures_topic ON video_lectures(topic_id);
  CREATE INDEX IF NOT EXISTS idx_video_lectures_playlist ON video_lectures(playlist_id);
  CREATE INDEX IF NOT EXISTS idx_lecture_progress_updated ON lecture_progress(user_id, updated_at);
`);

const lectureColumns = new Set(db.prepare('PRAGMA table_info(video_lectures)').all().map((column) => column.name));
if (!lectureColumns.has('instructor_name')) {
  db.exec("ALTER TABLE video_lectures ADD COLUMN instructor_name TEXT NOT NULL DEFAULT ''");
}

const university = db.prepare('SELECT id FROM universities WHERE name = ?').get('MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR')
  || db.prepare('INSERT INTO universities(name, location) VALUES (?, ?)').run('MAA SHAKUMBHARI UNIVERSITY, SAHARANPUR', 'Saharanpur, Uttar Pradesh');
const universityId = university.id ?? university.lastInsertRowid;
const getOrCreate = (selectSql, insertSql, values) => {
  const found = db.prepare(selectSql).get(...values);
  return found?.id ?? db.prepare(insertSql).run(...values).lastInsertRowid;
};
const courseId = getOrCreate('SELECT id FROM courses WHERE university_id=? AND name=?', 'INSERT INTO courses(university_id,name) VALUES (?,?)', [universityId, 'B.Sc.']);
for (const courseName of ['B.A.', 'B.Com.']) {
  db.prepare('INSERT OR IGNORE INTO courses(university_id,name) VALUES (?,?)').run(universityId, courseName);
}
const yearId = getOrCreate('SELECT id FROM academic_years WHERE course_id=? AND name=?', 'INSERT INTO academic_years(course_id,name) VALUES (?,?)', [courseId, 'First Year']);
const semesterId = getOrCreate('SELECT id FROM semesters WHERE year_id=? AND name=?', 'INSERT INTO semesters(year_id,name) VALUES (?,?)', [yearId, 'Semester 1']);
const secondYearId = getOrCreate('SELECT id FROM academic_years WHERE course_id=? AND name=?', 'INSERT INTO academic_years(course_id,name) VALUES (?,?)', [courseId, 'Second Year']);
const thirdYearId = getOrCreate('SELECT id FROM academic_years WHERE course_id=? AND name=?', 'INSERT INTO academic_years(course_id,name) VALUES (?,?)', [courseId, 'Third Year']);
for (const [academicYearId, semesterNames] of [[yearId, ['Semester 1', 'Semester 2']], [secondYearId, ['Semester 3', 'Semester 4']], [thirdYearId, ['Semester 5', 'Semester 6']]]) {
  for (const semesterName of semesterNames) {
    getOrCreate('SELECT id FROM semesters WHERE year_id=? AND name=?', 'INSERT INTO semesters(year_id,name) VALUES (?,?)', [academicYearId, semesterName]);
  }
}
const subjectId = getOrCreate('SELECT id FROM subjects WHERE semester_id=? AND name=?', "INSERT INTO subjects(semester_id,name,code) VALUES (?,?,'MAT-PROV')", [semesterId, 'Mathematics']);
db.prepare("UPDATE subjects SET code='' WHERE id=? AND code='MAT-PROV'").run(subjectId);
for (const semester of db.prepare(`SELECT se.id,se.name FROM semesters se JOIN academic_years y ON y.id=se.year_id
  WHERE y.course_id=? ORDER BY se.name`).all(courseId)) {
  for (const subject of ['Mathematics', 'Chemistry', 'Physics', 'Botany', 'Zoology']) {
    db.prepare('INSERT OR IGNORE INTO subjects(semester_id,name) VALUES(?,?)').run(semester.id, subject);
  }
}
const unitId = getOrCreate('SELECT id FROM units WHERE subject_id=? AND name=?', 'INSERT INTO units(subject_id,name,position) VALUES (?, ?, 1)', [subjectId, 'Foundations: Sets, Relations and Functions (sample)']);
const topicId = getOrCreate('SELECT id FROM topics WHERE unit_id=? AND name=?', 'INSERT INTO topics(unit_id,name,position) VALUES (?,?,1)', [unitId, 'Sets and set operations']);

const sampleBlocks = [
  { type: 'callout', tone: 'red', title: 'Syllabus status', text: 'Supplementary Set Theory teaching notes. The verified MAA Shakumbhari University Semester 1 Mathematics Unit I is Sequences and series; Set Theory is not listed there. Use this chapter for foundational revision, not as a claim about official Unit I coverage.' },
  { type: 'heading', text: '1. Learning objectives' },
  { type: 'text', text: 'After studying this topic, you should be able to describe sets using roster and set-builder notation, identify subsets and power sets, perform the standard set operations, and justify identities using element-wise arguments. These foundations are used later when defining relations, mappings, and domains of functions.' },
  { type: 'heading', text: '2. Basic concepts and terminology' },
  { type: 'text', text: 'A set is a well-defined collection of distinct objects, called its elements. “Well-defined” means that for any object x, membership can be decided unambiguously. We write x ∈ A when x belongs to A, and x ∉ A otherwise. Order and repetition do not affect a set: {a,b}={b,a} and {a,a,b}={a,b}.' },
  { type: 'formula', label: 'Set-builder notation', latex: 'A=\\{x\\in U : P(x)\\}' },
  { type: 'example', title: 'Example — two descriptions of a set', text: 'The even integers from 2 through 10 can be written in roster form as A={2,4,6,8,10}, or as A={2k : k∈{1,2,3,4,5}}. The condition makes exactly which objects are included clear.' },
  { type: 'heading', text: '3. Subsets and equality' },
  { type: 'text', text: 'A is a subset of B, written A ⊆ B, if every element of A is also an element of B. The empty set ∅ is a subset of every set. Sets are equal precisely when each is a subset of the other: A=B ⇔ (A⊆B and B⊆A). A proper subset A⊊B additionally requires A≠B.' },
  { type: 'formula', label: 'Subset test', latex: 'A\\subseteq B\\iff \\forall x\\,(x\\in A\\Rightarrow x\\in B)' },
  { type: 'heading', text: '4. Power set' },
  { type: 'text', text: 'The power set P(A) is the set of all subsets of A. If A has n elements, then P(A) has 2ⁿ elements: each element is either selected or not selected independently. For A={a,b}, P(A)={∅,{a},{b},{a,b}}.' },
  { type: 'formula', label: 'Cardinality', latex: '|\\mathcal P(A)|=2^{|A|}\\quad\\text{for finite }A' },
  { type: 'heading', text: '5. Set operations' },
  { type: 'text', text: 'For a fixed universal set U, the union A∪B contains elements in at least one of A or B. The intersection A∩B contains elements in both. The relative complement A\\\\B contains elements in A but not B, while the complement Aᶜ=U\\\\A contains elements of U not in A. Symmetric difference A△B contains elements in exactly one of A and B.' },
  { type: 'formula', label: 'Membership rules', latex: 'x\\in A\\cup B\\iff (x\\in A)\\lor(x\\in B),\\qquad x\\in A\\cap B\\iff (x\\in A)\\land(x\\in B)' },
  { type: 'diagram', title: 'Operation map', text: 'A ∪ B: either circle  •  A ∩ B: overlap  •  A \\\\ B: A-only region  •  Aᶜ: everything in U outside A' },
  { type: 'example', title: 'Worked example — operations', text: 'Let U={1,2,3,4,5,6}, A={1,2,4}, B={2,3,4}. Then A∪B={1,2,3,4}; A∩B={2,4}; A\\\\B={1}; B\\\\A={3}; Aᶜ={3,5,6}; and A△B={1,3}. Notice that the complement depends on the chosen U.' },
  { type: 'heading', text: '6. Important laws' },
  { type: 'text', text: 'The commutative laws exchange operands; associative laws regroup them; distributive laws connect union and intersection. De Morgan’s laws turn the complement of a union into an intersection of complements, and vice versa. These can be proved by checking whether an arbitrary x belongs to each side.' },
  { type: 'formula', label: 'De Morgan’s laws', latex: '(A\\cup B)^c=A^c\\cap B^c,\\qquad (A\\cap B)^c=A^c\\cup B^c' },
  { type: 'example', title: 'Proof, step by step — first De Morgan law', text: 'Take any x∈U. x∈(A∪B)ᶜ means x∉A∪B. By the definition of union this means “x∉A and x∉B”. By the definition of complement this is equivalent to x∈Aᶜ and x∈Bᶜ, hence x∈Aᶜ∩Bᶜ. Since this holds for every x∈U, the two sets are equal.' },
  { type: 'heading', text: '7. Relations' },
  { type: 'text', text: 'A (binary) relation R from A to B is any subset of the Cartesian product A×B. If (a,b)∈R, we write aRb. A relation on A is a subset of A×A. For a relation on A, reflexive means aRa for every a∈A; symmetric means aRb implies bRa; transitive means aRb and bRc imply aRc. A relation that is reflexive, symmetric, and transitive is an equivalence relation.' },
  { type: 'formula', label: 'Cartesian product and relation', latex: 'A\\times B=\\{(a,b):a\\in A,\\ b\\in B\\},\\qquad R\\subseteq A\\times B' },
  { type: 'example', title: 'Worked example — test relation properties', text: 'On A={1,2,3}, define aRb when a−b is even. Reflexive: a−a=0 is even. Symmetric: if a−b is even, then b−a=−(a−b) is even. Transitive: if a−b and b−c are even, then a−c=(a−b)+(b−c) is even. Thus R is an equivalence relation. Its classes are the odd elements {1,3} and the even elements {2}.' },
  { type: 'heading', text: '8. Functions and mappings' },
  { type: 'text', text: 'A function f:A→B assigns to every element a∈A exactly one element f(a)∈B. A is the domain, B is the codomain, and the image (range) is {f(a):a∈A}, which is a subset of B. A function is injective if equal outputs force equal inputs; it is surjective if every element of B is attained; it is bijective if it is both. Only a bijection has an inverse function B→A.' },
  { type: 'formula', label: 'Function tests', latex: '\\text{Injective: }f(a_1)=f(a_2)\\Rightarrow a_1=a_2\\qquad\\text{Surjective: }\\forall b\\in B,\\ \\exists a\\in A:f(a)=b' },
  { type: 'diagram', title: 'Mapping diagram', text: 'A function sends each domain element to exactly one codomain element. The image may be smaller than the codomain.' },
  { type: 'example', title: 'Worked example — image and bijection', text: 'Let f:ℝ→ℝ be f(x)=2x+3. If f(x₁)=f(x₂), then 2x₁+3=2x₂+3, so x₁=x₂; hence f is injective. For any y∈ℝ choose x=(y−3)/2; then f(x)=y, so f is surjective. Thus f is bijective and f⁻¹(y)=(y−3)/2.' },
  { type: 'callout', tone: 'green', title: 'Exam tip', text: 'For a set identity proof, begin “Let x be arbitrary.” Translate each operation using membership definitions, and finish by translating back. For relation questions, check each property from its definition. This method is valid even when a diagram is only illustrative.' },
  { type: 'callout', tone: 'red', title: 'Common mistake', text: 'A\\\\B is generally not equal to B\\\\A. Also, do not write Aᶜ without stating or understanding the universal set U.' },
  { type: 'heading', text: '9. Practice and revision' },
  { type: 'text', text: 'Short answer: Define subset, proper subset, power set, complement, relation, equivalence relation, domain, codomain, and range. Long answer: State and prove both De Morgan laws; test whether a given relation is an equivalence relation; determine whether a function is injective, surjective, or bijective. Exercises: (1) For U={0,1,2,3,4,5}, A={0,2,4}, B={1,2,3}, find A∪B, A∩B, A\\\\B, B\\\\A, and A△B. (2) List P({p,q,r}). (3) Prove A∩(B∪C)=(A∩B)∪(A∩C). (4) On integers, define aRb when a−b is divisible by 4; prove it is an equivalence relation. (5) Determine the range and inverse of f(x)=3x−2 from ℝ to ℝ. (6) Give an example of a function from a three-element set to itself that is not injective.' },
  { type: 'mcq', title: 'Quick check', text: 'If A={1,2} and B={2,3}, what is A∩B?', options: ['{1,3}', '{2}', '{1,2,3}', '∅'], answer: 1 },
  { type: 'summary', title: 'Revision summary', text: 'A⊆B means every member of A belongs to B. P(A) collects all subsets. Union means “or”; intersection means “and”; complement is relative to U. Set equality is proved by two inclusions. De Morgan laws: (A∪B)ᶜ=Aᶜ∩Bᶜ and (A∩B)ᶜ=Aᶜ∪Bᶜ. A relation is a subset of A×B. An equivalence relation is reflexive, symmetric, and transitive. A function assigns exactly one output per input; injective + surjective means bijective.' }
];

const setTheoryTitle = 'Set Theory: notation, subsets and operations';
const hindiSupplement = [
  { type: 'heading', text: '10. Hindi companion | हिंदी में समझें' },
  { type: 'text', language: 'hi', text: 'समुच्चय (set) स्पष्ट रूप से निर्धारित वस्तुओं का संग्रह है। x∈A का अर्थ है कि x, A का सदस्य है; x∉A का अर्थ है कि वह सदस्य नहीं है। रोस्टर रूप में सदस्य लिखते हैं, जबकि set-builder रूप में सदस्य बनने की शर्त लिखते हैं। क्रम और पुनरावृत्ति से समुच्चय नहीं बदलता।' },
  { type: 'text', language: 'hi', text: 'A⊆B तब और केवल तब जब A का प्रत्येक सदस्य B में हो। रिक्त समुच्चय ∅ हर समुच्चय का उपसमुच्चय है। A=B सिद्ध करने के लिए दोनों समावेशन A⊆B और B⊆A दिखाइए। यदि A के n सदस्य हों, तो उसके घात समुच्चय P(A) में 2ⁿ उपसमुच्चय होते हैं।' },
  { type: 'text', language: 'hi', text: 'संघ A∪B में वे सदस्य हैं जो A या B (या दोनों) में हों; प्रतिच्छेद A∩B में वे सदस्य हैं जो दोनों में हों। अंतर A\\\\B में A के वे सदस्य हैं जो B में नहीं हैं। पूरक Aᶜ हमेशा चुने हुए सार्वत्रिक समुच्चय U के सापेक्ष होता है। सममित अंतर A△B में ठीक एक समुच्चय के सदस्य आते हैं।' },
  { type: 'formula', label: 'Inclusion–exclusion / समावेशन–बहिष्करण', latex: '|A\\cup B|=|A|+|B|-|A\\cap B|' },
  { type: 'formula', label: 'Distributive laws / वितरण नियम', latex: 'A\\cap(B\\cup C)=(A\\cap B)\\cup(A\\cap C),\\qquad A\\cup(B\\cap C)=(A\\cup B)\\cap(A\\cup C)' },
  { type: 'text', language: 'hi', text: 'डी मॉर्गन नियम: संघ का पूरक, पूरकों के प्रतिच्छेद के बराबर है; प्रतिच्छेद का पूरक, पूरकों के संघ के बराबर है। पहचान सिद्ध करते समय दोनों पक्षों पर किसी भी x की सदस्यता जाँचें। उदाहरणतः x∈(A∪B)ᶜ ⇔ x∉A और x∉B ⇔ x∈Aᶜ∩Bᶜ।' },
  { type: 'example', title: 'Hindi worked example / हल किया उदाहरण', language: 'hi', text: 'मान लें U={1,2,3,4,5,6}, A={1,2,4} और B={2,3,4}। तब A∪B={1,2,3,4}, A∩B={2,4}, A\\\\B={1}, B\\\\A={3} और Aᶜ={3,5,6}। अतः A△B={1,3}। ध्यान दें: A\\\\B और B\\\\A अलग हैं तथा पूरक U पर निर्भर करता है।' },
  { type: 'callout', tone: 'green', title: 'Exam method / परीक्षा विधि', language: 'hi', text: 'समुच्चय समानता के प्रमाण में लिखें: “मान लें x सार्वत्रिक समुच्चय U का कोई भी सदस्य है।” फिर union, intersection और complement को उनकी सदस्यता-परिभाषाओं से बदलें। दोनों दिशाएँ सिद्ध करके निष्कर्ष लिखें। हर चरण में चुने हुए U को ध्यान में रखें।' },
  { type: 'heading', text: '11. Exam questions | परीक्षा के प्रश्न' },
  { type: 'text', language: 'hi', text: 'लघु उत्तरीय / Short answer: (1) उपसमुच्चय और घात समुच्चय परिभाषित कीजिए। (2) सममित अंतर क्या है? (3) समुच्चयों की समानता का मानदंड लिखिए। (4) डी मॉर्गन के दोनों नियम लिखिए।' },
  { type: 'text', language: 'hi', text: 'दीर्घ उत्तरीय / Long answer: (1) सदस्यता-विधि से डी मॉर्गन के नियम सिद्ध कीजिए। (2) समावेशन–बहिष्करण सूत्र सिद्ध करके प्रयोग कीजिए। (3) U={1,2,3,4,5,6,7,8}, A={1,2,3,4}, B={3,4,5} के लिए union, intersection, दोनों अंतर और पूरक ज्ञात कीजिए।' },
  { type: 'heading', text: '12. MCQs | बहुविकल्पीय प्रश्न' },
  { type: 'mcq', title: 'Question 1 / प्रश्न 1', text: 'If A={a,b,c}, how many subsets does A have? / यदि A={a,b,c}, तो इसके कितने उपसमुच्चय हैं?', options: ['3', '6', '8', '9'] },
  { type: 'mcq', title: 'Question 2 / प्रश्न 2', text: 'If |A|=5, then |P(A)| is: / यदि |A|=5, तो |P(A)| कितना है?', options: ['10', '25', '32', '5'] },
  { type: 'mcq', title: 'Question 3 / प्रश्न 3', text: 'A\\\\B contains elements that are: / A\\\\B में कौन-से सदस्य होते हैं?', options: ['In B only / केवल B में', 'In A but not B / A में पर B में नहीं', 'In both A and B / A और B दोनों में', 'Outside the universal set / U के बाहर'] },
  { type: 'mcq', title: 'Question 4 / प्रश्न 4', text: 'Which identity is De Morgan’s law? / कौन-सा सर्वसमिका डी मॉर्गन का नियम है?', options: ['(A∪B)ᶜ=Aᶜ∪Bᶜ', '(A∪B)ᶜ=Aᶜ∩Bᶜ', 'A∩Aᶜ=U', 'A∪∅=∅'] },
  { type: 'summary', title: 'Hindi revision / हिंदी पुनरावृत्ति', language: 'hi', text: 'संघ = “या”; प्रतिच्छेद = “और”; अंतर = पहले समुच्चय में, दूसरे में नहीं; पूरक = U में पर A में नहीं। |P(A)|=2^|A| और |A∪B|=|A|+|B|−|A∩B|। समुच्चय समानता के लिए दोनों समावेशन सिद्ध करें। डी मॉर्गन नियमों में union और intersection पूरक लेने पर परस्पर बदलते हैं।' }
];
const supplementaryQuestions = [
  {
    prompt: 'Set Theory: If A={a,b,c}, how many subsets does A have? / यदि A={a,b,c}, तो कितने उपसमुच्चय हैं?',
    options: ['3', '6', '8', '9'],
    answer: 2,
    explanation: 'A set with n elements has 2ⁿ subsets; 2³=8. / n सदस्यों वाले समुच्चय के 2ⁿ उपसमुच्चय होते हैं; 2³=8।'
  },
  {
    prompt: 'Set Theory: If |A|=5, what is |P(A)|? / यदि |A|=5, तो |P(A)| कितना है?',
    options: ['10', '25', '32', '5'],
    answer: 2,
    explanation: 'The power-set cardinality is 2⁵=32. / घात समुच्चय की गणन-संख्या 2⁵=32 है।'
  },
  {
    prompt: 'Set Theory: A\\\\B contains which elements? / A\\\\B में कौन-से सदस्य होते हैं?',
    options: ['In B only / केवल B में', 'In A but not B / A में पर B में नहीं', 'In both A and B / A और B दोनों में', 'Outside the universal set / U के बाहर'],
    answer: 1,
    explanation: 'Relative difference keeps elements in A and excludes those in B. / समुच्चय-अंतर में A के वे सदस्य रहते हैं जो B में नहीं हैं।'
  },
  {
    prompt: 'Set Theory: Which is De Morgan’s law? / कौन-सा डी मॉर्गन का नियम है?',
    options: ['(A∪B)ᶜ=Aᶜ∪Bᶜ', '(A∪B)ᶜ=Aᶜ∩Bᶜ', 'A∩Aᶜ=U', 'A∪∅=∅'],
    answer: 1,
    explanation: 'The complement of a union is the intersection of the complements. / संघ का पूरक, पूरकों का प्रतिच्छेद होता है।'
  }
];

const noteExists = db.prepare('SELECT id,title,language,content FROM notes WHERE topic_id=? AND title IN (?,?) ORDER BY id LIMIT 1')
  .get(topicId, setTheoryTitle, 'Sets: notation, subsets and operations');
let setTheoryNoteId;
if (!noteExists) {
  db.prepare(`INSERT INTO notes(topic_id,title,language,content,status,syllabus_status)
    VALUES(?,?,?,?,?,?)`).run(topicId, setTheoryTitle, 'both',
    JSON.stringify([...sampleBlocks, ...hindiSupplement]), 'published', 'provisional');
  setTheoryNoteId = db.prepare('SELECT last_insert_rowid() AS id').get().id;
} else {
  setTheoryNoteId = noteExists.id;
  const existingBlocks = JSON.parse(noteExists.content);
  const titleUpdate = noteExists.title === 'Sets: notation, subsets and operations'
    ? setTheoryTitle : noteExists.title;
  let changed = false;
  const blocks = existingBlocks.map((block) => {
    if (block.type !== 'callout' || block.title !== 'Syllabus status' ||
      typeof block.text !== 'string' || !block.text.startsWith('Provisional teaching sample only.')) return block;
    changed = true;
    return sampleBlocks[0];
  });
  if (!blocks.some((block) => block.type === 'heading' && block.text === '10. Hindi companion | हिंदी में समझें')) {
    blocks.push(...hindiSupplement);
    changed = true;
  }
  if (changed || titleUpdate !== noteExists.title || noteExists.language !== 'both') {
    db.prepare('UPDATE notes SET title=?,language=?,content=? WHERE id=?')
      .run(titleUpdate, 'both', JSON.stringify(blocks), setTheoryNoteId);
  }
}

const noteId = setTheoryNoteId;
const insertQuestion = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
  VALUES(?,?,?,?,?,?,?)`);
const getQuestion = db.prepare('SELECT id FROM questions WHERE note_id=? AND prompt=?');
for (const question of supplementaryQuestions) {
  if (getQuestion.get(noteId, question.prompt)) continue;
  insertQuestion.run(subjectId, noteId, question.prompt, JSON.stringify(question.options),
    question.answer, question.explanation, 'easy');
}
if (!noteExists) {
  insertQuestion.run(subjectId, noteId, 'If A={1,2} and B={2,3}, what is A∩B?', JSON.stringify(['{1,3}', '{2}', '{1,2,3}', '∅']), 1, 'Intersection contains elements common to both sets.', 'easy');
  insertQuestion.run(subjectId, noteId, 'For a finite set A with 4 elements, how many subsets does A have?', JSON.stringify(['4', '8', '16', '24']), 2, 'The power set has 2ⁿ elements, so 2⁴=16.', 'easy');
  insertQuestion.run(subjectId, noteId, 'Which identity is correct?', JSON.stringify(['(A∪B)ᶜ=Aᶜ∪Bᶜ', '(A∪B)ᶜ=Aᶜ∩Bᶜ', 'A∪Aᶜ=∅', 'A∩Aᶜ=U']), 1, 'This is the first De Morgan law.', 'medium');
}

if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
  const adminEmail = process.env.ADMIN_EMAIL.trim().toLowerCase();
  if (!db.prepare('SELECT id FROM users WHERE email=?').get(adminEmail)) {
    db.prepare('INSERT INTO users(name,email,password_hash,role) VALUES(?,?,?,?)')
      .run('Study Hub Admin', adminEmail, bcrypt.hashSync(process.env.ADMIN_PASSWORD, 12), 'admin');
  }
}

seedSyllabusCatalog(db, universityId, courseId);
seedSemesterOneContent(db, courseId);
seedExamTopicGuides(db, courseId);
seedChemistrySemesterOne(db, courseId);
seedBotanySemesterOneDraft(db, courseId);
seedBotanyUnitOneDraft(db, courseId);
seedBotanyUnitThreeDraft(db, courseId);
seedBotanyUnitFourDraft(db, courseId);
seedBotanyUnitSevenDraft(db, courseId);
seedBotanyUnitSixDraft(db, courseId);
seedBotanyUnitFiveDraft(db, courseId);
seedZoologyUnitOneDraft(db, courseId);
seedZoologyUnitTwoDraft(db, courseId);
seedZoologyUnitThreeDraft(db, courseId);
seedZoologyUnitFourDraft(db, courseId);
seedZoologyUnitFiveDraft(db, courseId);
seedZoologyUnitSixDraft(db, courseId);
seedZoologyUnitSevenDraft(db, courseId);
seedZoologyUnitEightDraft(db, courseId);
seedZoologySemesterOnePracticalsDraft(db, courseId);
seedZoologySemesterTwoDrafts(db, courseId);
seedZoologySemesterTwoPracticalsDraft(db, courseId);
appendSemesterOneStudyBanks(db, courseId);
appendChapterQualityDiagrams(db, courseId);
