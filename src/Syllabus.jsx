import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Check, ChevronDown, CircleAlert, FileCheck2, FlaskConical, Layers3, Pencil, Plus, Save, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from './api.js';

const subjects = ['Mathematics', 'Chemistry', 'Physics'];
const sourcePage = 'https://msuniversity.ac.in/academic-syllabus/syllabus-fyup';
const coverageOptions = [
  ['pending', 'Not started'],
  ['in_progress', 'In progress'],
  ['covered', 'Covered']
];

function verificationLabel(status) {
  return status === 'verified' ? 'Verified' : status === 'provisional' ? 'Provisional' : 'Pending verification';
}

function statusClass(status) {
  return status === 'verified' || status === 'content_reviewed' || status === 'covered'
    ? 'syllabus-status-ok'
    : status === 'provisional' || status === 'in_progress'
      ? 'syllabus-status-warn'
      : 'syllabus-status-pending';
}

export function SyllabusPage() {
  const [data, setData] = useState(null);
  const [semesterId, setSemesterId] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All subjects');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/syllabus').then((result) => {
      setData(result);
      setSemesterId(String(result.semesters[0]?.id || ''));
    }).catch((err) => setError(errorMessage(err))).finally(() => setLoading(false));
  }, []);

  const semester = data?.semesters.find((item) => String(item.id) === semesterId);
  const papers = semester?.papers.filter((paper) => subjectFilter === 'All subjects' || paper.subject_name === subjectFilter) || [];
  const summary = useMemo(() => {
    const allPapers = data?.semesters.flatMap((item) => item.papers) || [];
    return {
      papers: allPapers.length,
      verified: allPapers.filter((paper) => paper.verification_status === 'verified').length,
      units: allPapers.reduce((count, paper) => count + paper.unit_count, 0)
    };
  }, [data]);

  if (loading) return <div className="loading-card">Loading the official course structure…</div>;
  return <div className="syllabus-page">
    <header className="syllabus-page-header">
      <div><div className="eyebrow">B.SC. · MAA SHAKUMBHARI UNIVERSITY</div><h1>Semester syllabus</h1><p>Browse Mathematics, Chemistry, and Physics across the first three years.</p></div>
      <a className="secondary-button source-index-link" href={sourcePage} target="_blank" rel="noreferrer">Official syllabus index <ArrowUpRight size={15} /></a>
    </header>
    {error && <div className="form-error">{error}</div>}
    <section className="syllabus-overview">
      <div><span className="syllabus-metric-icon"><Layers3 size={17} /></span><div><strong>6</strong><small>semesters mapped</small></div></div>
      <div><span className="syllabus-metric-icon chemistry"><FlaskConical size={17} /></span><div><strong>3</strong><small>subject areas</small></div></div>
      <div><span className="syllabus-metric-icon verified"><FileCheck2 size={17} /></span><div><strong>{summary.verified}/{summary.papers}</strong><small>papers verified</small></div></div>
      <div><span className="syllabus-metric-icon coverage"><Check size={17} /></span><div><strong>{summary.units}</strong><small>units transcribed</small></div></div>
    </section>
    <div className="syllabus-browser">
      <section className="semester-sidebar"><div className="eyebrow">B.SC. STUDY PLAN</div>{data?.semesters.map((item, index) => <button key={item.id} className={semesterId === String(item.id) ? 'active' : ''} onClick={() => setSemesterId(String(item.id))}><span className="semester-index">{String(index + 1).padStart(2, '0')}</span><span><strong>Semester {index + 1}</strong><small>{item.year_name}</small></span><ChevronDown size={15} /></button>)}</section>
      <section className="semester-content">
        <div className="semester-content-heading"><div><div className="eyebrow">{semester?.year_name || 'B.SC.'}</div><h2>{semester?.name || 'Choose a semester'}</h2><p>Source-backed curriculum records, with pending items clearly identified.</p></div><label className="subject-filter">Subject<select value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)}><option>All subjects</option>{subjects.map((subject) => <option key={subject}>{subject}</option>)}</select></label></div>
        <div className="syllabus-source-note"><CircleAlert size={16} /><p>Official syllabus documents are linked below. A listing is not a content verification: titles, codes, and unit details remain pending until checked against the matching document and academic session.</p></div>
        {!papers.length ? <div className="syllabus-empty">No matching records for this semester yet.</div> : <div className="syllabus-paper-list">{papers.map((paper) => <PaperCard key={paper.id} paper={paper} />)}</div>}
      </section>
    </div>
  </div>;
}

function PaperCard({ paper }) {
  return <article className="syllabus-paper-card">
    <div className="syllabus-paper-top"><div className="syllabus-subject-icon">{paper.subject_name === 'Chemistry' ? <FlaskConical size={18} /> : paper.subject_name === 'Physics' ? 'Φ' : '∑'}</div><div className="syllabus-paper-ident"><span>{paper.subject_name} · {paper.paper_type === 'unclassified' ? 'paper type unclassified' : paper.paper_type}</span><h3>{paper.paper_title || `${paper.subject_name} paper details pending transcription`}</h3>{paper.paper_code && <small>Paper code: {paper.paper_code}</small>}</div><span className={`syllabus-badge ${statusClass(paper.verification_status)}`}>{verificationLabel(paper.verification_status)}</span></div>
    <div className="syllabus-paper-meta"><span>Academic session: {paper.academic_session || paper.source_session || 'not recorded'}</span><span>Coverage: {paper.covered_units}/{paper.unit_count} units</span></div>
    {paper.units.length ? <div className="syllabus-unit-list">{paper.units.map((unit) => <div className="syllabus-unit-row" key={unit.id}><div><strong>{unit.position ? `Unit ${unit.position}: ` : ''}{unit.title}</strong><small>{unit.topics.length ? `${unit.topics.length} listed topics` : 'No topic titles transcribed'}</small></div><span className={`coverage-text ${statusClass(unit.coverage_status)}`}>{coverageOptions.find(([value]) => value === unit.coverage_status)?.[1]}</span><Link className="syllabus-lecture-link" to={`/lectures/units/${unit.id}`}>Open video lectures <ArrowUpRight size={13} /></Link>{unit.topics.map((topic) => <div className="syllabus-topic-learning-row" key={topic.id}><strong>{topic.title}</strong><div className="syllabus-topic-learning-links">{topic.resources.filter((resource) => resource.resource_url).map((resource) => <Link key={resource.id} to={resource.resource_url}>{resource.resource_type === 'notes' ? <BookOpen size={13} /> : <ArrowUpRight size={13} />}{resource.label}</Link>)}</div></div>)}</div>)}</div> : <div className="syllabus-units-pending"><BookOpen size={16} /><span>No official unit titles have been transcribed for this paper.</span></div>}
    <div className="syllabus-source-card"><FileCheck2 size={16} /><div><strong>{paper.document_title || 'Official source not linked'}</strong><small>Source status: {paper.source_status === 'content_reviewed' ? 'document content reviewed' : paper.source_status === 'superseded' ? 'superseded' : 'listed by university; document content pending review'} · {paper.source_session || paper.academic_session || 'session pending'}</small></div>{paper.source_url && <a href={paper.source_url} target="_blank" rel="noreferrer" aria-label="Open official syllabus document"><ArrowUpRight size={15} /></a>}</div>
    {paper.resources.length > 0 && <div className="syllabus-resource-links">{paper.resources.map((resource) => resource.resource_url ? <Link key={resource.id} to={resource.resource_url}>{resource.resource_type === 'notes' ? <BookOpen size={14} /> : <ArrowUpRight size={14} />}{resource.label}</Link> : <span key={resource.id}>{resource.resource_type}: {resource.label}</span>)}</div>}
    <div className="syllabus-future-links"><span>Future learning links</span>{['Notes', 'PDF', 'Audio', 'Diagrams', 'MCQs', 'Quizzes'].map((resource) => <small key={resource}>{resource}</small>)}</div>
  </article>;
}

export function SyllabusManagerPage() {
  const [catalog, setCatalog] = useState(null);
  const [semesterId, setSemesterId] = useState('');
  const [subjectId, setSubjectId] = useState('');
  const [paperId, setPaperId] = useState('');
  const [tab, setTab] = useState('papers');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [paperForm, setPaperForm] = useState(emptyPaper());
  const [sourceForm, setSourceForm] = useState(emptySource());
  const [sourceId, setSourceId] = useState('');
  const [unitForm, setUnitForm] = useState(emptyUnit());
  const [topicForm, setTopicForm] = useState(emptyTopic());
  const [resourceForm, setResourceForm] = useState(emptyResource());
  const [selectedUnitId, setSelectedUnitId] = useState('');
  const [editingUnitId, setEditingUnitId] = useState('');
  const [editingUnitForm, setEditingUnitForm] = useState(emptyUnit());
  const [editingTopicId, setEditingTopicId] = useState('');
  const [editingTopicForm, setEditingTopicForm] = useState(emptyTopic());

  async function loadCatalog(keepSelection = true) {
    const result = await api('/admin/syllabus');
    setCatalog(result);
    if (!keepSelection || !result.papers.some((paper) => String(paper.id) === paperId)) {
      const firstPaper = result.papers[0];
      setPaperId(firstPaper ? String(firstPaper.id) : '');
      setSemesterId(firstPaper ? String(firstPaper.semester_id) : '');
      setSubjectId(firstPaper ? String(firstPaper.subject_id) : '');
      if (firstPaper) setPaperForm(fromPaper(firstPaper));
    } else {
      const current = result.papers.find((paper) => String(paper.id) === paperId);
      setPaperForm(fromPaper(current));
    }
    if (!sourceId && result.sources[0]) {
      setSourceId(String(result.sources[0].id));
      setSourceForm(fromSource(result.sources[0]));
    } else {
      const currentSource = result.sources.find((source) => String(source.id) === sourceId);
      if (currentSource) setSourceForm(fromSource(currentSource));
    }
    return result;
  }

  useEffect(() => {
    loadCatalog(false).catch((err) => setNotice(errorMessage(err))).finally(() => setLoading(false));
  }, []);

  const semesters = useMemo(() => {
    const map = new Map();
    for (const paper of catalog?.papers || []) if (!map.has(paper.semester_id)) map.set(paper.semester_id, { id: paper.semester_id, name: paper.semester_name, year: paper.year_name });
    return [...map.values()];
  }, [catalog]);
  const availableSubjects = catalog?.subjects.filter((item) => String(item.semester_id) === semesterId) || [];
  const papersInSemester = catalog?.papers.filter((paper) => String(paper.semester_id) === semesterId) || [];
  const selectedPaper = catalog?.papers.find((paper) => String(paper.id) === paperId);
  const selectedSource = catalog?.sources.find((source) => String(source.id) === sourceId);
  const selectedSubject = availableSubjects.find((item) => String(item.id) === subjectId);
  const units = selectedPaper?.units || [];
  const selectedUnit = units.find((unit) => String(unit.id) === selectedUnitId) || units[0];

  function chooseSemester(value) {
    setSemesterId(value);
    const nextPaper = catalog?.papers.find((paper) => String(paper.semester_id) === value);
    setPaperId(nextPaper ? String(nextPaper.id) : '');
    setSubjectId(nextPaper ? String(nextPaper.subject_id) : '');
    setPaperForm(nextPaper ? fromPaper(nextPaper) : emptyPaper());
    setSelectedUnitId('');
  }
  function choosePaper(value) {
    const nextPaper = catalog?.papers.find((paper) => String(paper.id) === value);
    setPaperId(value);
    setSubjectId(nextPaper ? String(nextPaper.subject_id) : subjectId);
    setPaperForm(nextPaper ? fromPaper(nextPaper) : emptyPaper());
    setSelectedUnitId('');
  }
  function startPaperForSubject(value) {
    setSubjectId(value);
    setPaperId('');
    setPaperForm({ ...emptyPaper(), subjectId: value });
    setSelectedUnitId('');
  }
  function chooseSource(value) {
    setSourceId(value);
    const source = catalog?.sources.find((item) => String(item.id) === value);
    setSourceForm(source ? fromSource(source) : emptySource());
  }

  async function savePaper(event) {
    event.preventDefault();
    if (!paperId && !paperForm.subjectId && !subjectId) return setNotice('Choose a subject before adding a paper.');
    setBusy(true);
    setNotice('');
    try {
      const payload = {
        ...paperForm,
        subjectId: Number(paperId ? paperForm.subjectId : (paperForm.subjectId || subjectId)),
        sourceId: paperForm.sourceId ? Number(paperForm.sourceId) : null
      };
      const result = await api(`/admin/syllabus/papers${paperId ? `/${paperId}` : ''}`, {
        method: paperId ? 'PUT' : 'POST',
        body: JSON.stringify(payload)
      });
      const refreshed = await loadCatalog();
      const savedId = paperId || String(result.id);
      setPaperId(String(savedId));
      const saved = refreshed.papers.find((paper) => String(paper.id) === String(savedId));
      if (saved) {
        setSemesterId(String(saved.semester_id));
        setSubjectId(String(saved.subject_id));
        setPaperForm(fromPaper(saved));
      }
      setNotice('Syllabus paper saved.');
    } catch (err) { setNotice(errorMessage(err)); }
    finally { setBusy(false); }
  }

  async function saveSource(event) {
    event.preventDefault();
    setBusy(true);
    setNotice('');
    try {
      if (sourceId) {
        await api(`/admin/syllabus/sources/${sourceId}`, { method: 'PUT', body: JSON.stringify(sourceForm) });
      } else {
        const result = await api('/admin/syllabus/sources', { method: 'POST', body: JSON.stringify(sourceForm) });
        const refreshed = await api('/admin/syllabus');
        setCatalog(refreshed);
        setSourceId(String(result.id));
        const source = refreshed.sources.find((item) => item.id === result.id);
        if (source) setSourceForm(fromSource(source));
        setNotice('Syllabus source registered.');
        return;
      }
      await loadCatalog();
      setNotice('Syllabus source and review status saved.');
    } catch (err) { setNotice(errorMessage(err)); }
    finally { setBusy(false); }
  }

  async function updateUnit(unit, patch) {
    try {
      await api(`/admin/syllabus/units/${unit.id}`, { method: 'PUT', body: JSON.stringify(patch) });
      await loadCatalog();
      setNotice('Unit coverage updated.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function addUnit(event) {
    event.preventDefault();
    if (!paperId) return setNotice('Save or select a paper first.');
    try {
      await api('/admin/syllabus/units', { method: 'POST', body: JSON.stringify({ ...unitForm, paperId: Number(paperId), position: Number(unitForm.position) }) });
      setUnitForm(emptyUnit());
      await loadCatalog();
      setNotice('Syllabus unit added.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function saveUnit(event) {
    event.preventDefault();
    try {
      await api(`/admin/syllabus/units/${editingUnitId}`, { method: 'PUT', body: JSON.stringify({ ...editingUnitForm, position: Number(editingUnitForm.position) }) });
      setEditingUnitId('');
      await loadCatalog();
      setNotice('Syllabus unit updated.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deleteUnit(unit) {
    if (!window.confirm(`Delete “${unit.title}” and its syllabus topics?`)) return;
    try {
      await api(`/admin/syllabus/units/${unit.id}`, { method: 'DELETE' });
      setSelectedUnitId('');
      await loadCatalog();
      setNotice('Syllabus unit deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function addTopic(event) {
    event.preventDefault();
    if (!selectedUnit) return setNotice('Select or add a unit first.');
    try {
      await api('/admin/syllabus/topics', { method: 'POST', body: JSON.stringify({ ...topicForm, unitId: selectedUnit.id, position: Number(topicForm.position) }) });
      setTopicForm(emptyTopic());
      await loadCatalog();
      setNotice('Syllabus topic added.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function saveTopic(event) {
    event.preventDefault();
    try {
      await api(`/admin/syllabus/topics/${editingTopicId}`, { method: 'PUT', body: JSON.stringify({ ...editingTopicForm, position: Number(editingTopicForm.position) }) });
      setEditingTopicId('');
      await loadCatalog();
      setNotice('Syllabus topic updated.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deleteTopic(topic) {
    if (!window.confirm(`Delete “${topic.title}”?`)) return;
    try {
      await api(`/admin/syllabus/topics/${topic.id}`, { method: 'DELETE' });
      await loadCatalog();
      setNotice('Syllabus topic deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function addResource(event) {
    event.preventDefault();
    if (!paperId) return setNotice('Select a paper before adding a resource link.');
    try {
      await api('/admin/syllabus/resources', { method: 'POST', body: JSON.stringify({ ...resourceForm, paperId: Number(paperId) }) });
      setResourceForm(emptyResource());
      await loadCatalog();
      setNotice('Future resource link saved.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deleteResource(resource) {
    if (!window.confirm(`Remove the ${resource.resource_type} link “${resource.label}”?`)) return;
    try {
      await api(`/admin/syllabus/resources/${resource.id}`, { method: 'DELETE' });
      await loadCatalog();
      setNotice('Syllabus resource link removed.');
    } catch (err) { setNotice(errorMessage(err)); }
  }
  async function deletePaper() {
    if (!paperId || !window.confirm('Delete this syllabus paper and its units/topics?')) return;
    try {
      await api(`/admin/syllabus/papers/${paperId}`, { method: 'DELETE' });
      setPaperId('');
      setPaperForm(emptyPaper());
      await loadCatalog(false);
      setNotice('Syllabus paper deleted.');
    } catch (err) { setNotice(errorMessage(err)); }
  }

  if (loading) return <div className="loading-card">Loading syllabus manager…</div>;
  return <div className="syllabus-manager">
    <header className="syllabus-page-header"><div><div className="eyebrow">ADMIN · B.SC. CURRICULUM</div><h1>Syllabus manager</h1><p>Review official sources, transcribe papers, and track unit coverage.</p></div><span className="syllabus-manager-count">{catalog?.papers.length || 0} semester records</span></header>
    {notice && <div className="admin-notice" role="status">{notice}<button onClick={() => setNotice('')}>×</button></div>}
    <div className="syllabus-manager-tabs"><button className={tab === 'papers' ? 'active' : ''} onClick={() => setTab('papers')}>Papers &amp; coverage</button><button className={tab === 'sources' ? 'active' : ''} onClick={() => setTab('sources')}>Sources &amp; verification</button></div>
    {tab === 'papers' ? <>
      <div className="syllabus-manager-filter"><label>Semester<select value={semesterId} onChange={(event) => chooseSemester(event.target.value)}>{semesters.map((item) => <option value={item.id} key={item.id}>{item.name} · {item.year}</option>)}</select></label><label>Subject<select value={subjectId} onChange={(event) => startPaperForSubject(event.target.value)}>{availableSubjects.map((item) => <option value={item.id} key={item.id}>{item.subject_name}</option>)}</select></label><label>Paper<select value={paperId} onChange={(event) => choosePaper(event.target.value)}><option value="">Add new paper…</option>{papersInSemester.filter((paper) => String(paper.subject_id) === subjectId).map((paper) => <option key={paper.id} value={paper.id}>{paper.paper_title || `${paper.subject_name} · pending details`} — {verificationLabel(paper.verification_status)}</option>)}</select></label><button type="button" className="secondary-button" onClick={() => startPaperForSubject(subjectId)}><Plus size={15} /> New paper</button></div>
      <div className="syllabus-manager-layout">
        <div className="syllabus-paper-editor">
          <form onSubmit={savePaper}>
            <div className="syllabus-editor-heading"><div><span className="eyebrow">{paperId ? 'EDIT CURRICULUM RECORD' : 'ADD PAPER RECORD'}</span><h2>{paperForm.paperTitle || `${selectedSubject?.subject_name || 'Subject'} · ${papersInSemester.find((paper) => String(paper.subject_id) === subjectId)?.semester_name || 'Semester'}`}</h2></div>{paperId && <button type="button" className="icon-button danger-icon" aria-label="Delete syllabus paper" onClick={deletePaper}><Trash2 size={16} /></button>}</div>
            <label>Subject<select required value={paperForm.subjectId || subjectId} onChange={(event) => { setSubjectId(event.target.value); setPaperForm({ ...paperForm, subjectId: event.target.value }); }}>{availableSubjects.map((item) => <option value={item.id} key={item.id}>{item.subject_name}</option>)}</select></label>
            <label>Paper title<input placeholder="Enter only after checking the source document" value={paperForm.paperTitle} onChange={(event) => setPaperForm({ ...paperForm, paperTitle: event.target.value })} /></label>
            <div className="syllabus-form-grid"><label>Paper code<input placeholder="Leave blank if source has none" value={paperForm.paperCode} onChange={(event) => setPaperForm({ ...paperForm, paperCode: event.target.value })} /></label><label>Paper type<select value={paperForm.paperType} onChange={(event) => setPaperForm({ ...paperForm, paperType: event.target.value })}><option value="unclassified">Not classified</option><option value="theory">Theory</option><option value="practical">Practical</option><option value="project">Project</option></select></label></div>
            <div className="syllabus-form-grid"><label>Academic session<input placeholder="e.g. 2025-26" value={paperForm.academicSession} onChange={(event) => setPaperForm({ ...paperForm, academicSession: event.target.value })} /></label><label>Verification status<select value={paperForm.verificationStatus} onChange={(event) => setPaperForm({ ...paperForm, verificationStatus: event.target.value })}><option value="pending">Pending verification</option><option value="provisional">Provisional transcription</option><option value="verified">Verified against source</option></select></label></div>
            <label>Official source<select value={paperForm.sourceId} onChange={(event) => {
              const source = catalog?.sources.find((item) => String(item.id) === event.target.value);
              setPaperForm({ ...paperForm, sourceId: event.target.value, academicSession: paperForm.academicSession || source?.academic_session || '' });
            }}><option value="">No source selected</option>{catalog?.sources.map((source) => <option key={source.id} value={source.id}>{source.document_title} · {source.academic_session}</option>)}</select></label>
            <label>Page / section locator<input placeholder="Page, section, or table number in source" value={paperForm.sourceLocator} onChange={(event) => setPaperForm({ ...paperForm, sourceLocator: event.target.value })} /></label>
            <label>Verification notes<textarea rows="3" placeholder="Record how the title/code/content was checked." value={paperForm.verificationNotes} onChange={(event) => setPaperForm({ ...paperForm, verificationNotes: event.target.value })} /></label>
            <div className="syllabus-form-help">Verification requires a reviewed source document, an academic session, the exact paper title, and a review note. Do not copy placeholder text into official titles.</div>
            <div className="editor-actions"><button className="primary-button" disabled={busy}><Save size={15} />{busy ? 'Saving…' : paperId ? 'Save paper' : 'Add paper'}</button></div>
          </form>
          <section className="coverage-editor"><div className="syllabus-editor-heading"><div><span className="eyebrow">UNIT COVERAGE</span><h2>Units &amp; topics</h2></div><span className="coverage-count">{selectedPaper ? `${selectedPaper.covered_units}/${selectedPaper.unit_count} covered` : 'Save a paper first'}</span></div>
            {!paperId ? <p className="syllabus-units-pending">Save the paper record before adding official units and topics.</p> : <>
              {units.length ? units.map((unit) => <div className={`coverage-unit ${String(selectedUnitId || units[0]?.id) === String(unit.id) ? 'selected' : ''}`} key={unit.id}>
                {editingUnitId === String(unit.id) ? <form className="syllabus-edit-row" onSubmit={saveUnit}><input required aria-label="Unit title" value={editingUnitForm.title} onChange={(event) => setEditingUnitForm({ ...editingUnitForm, title: event.target.value })} /><input type="number" min="0" aria-label="Unit number" value={editingUnitForm.position} onChange={(event) => setEditingUnitForm({ ...editingUnitForm, position: event.target.value })} /><input aria-label="Source page locator" placeholder="Page / section" value={editingUnitForm.sourceLocator} onChange={(event) => setEditingUnitForm({ ...editingUnitForm, sourceLocator: event.target.value })} /><button className="text-button">Save</button><button type="button" className="text-button" onClick={() => setEditingUnitId('')}>Cancel</button></form>
                  : <><div className="coverage-unit-title"><button type="button" onClick={() => setSelectedUnitId(String(unit.id))}>{unit.position ? `Unit ${unit.position}: ` : ''}{unit.title}</button><button type="button" className="syllabus-icon-action" aria-label={`Edit ${unit.title}`} onClick={() => { setSelectedUnitId(String(unit.id)); setEditingUnitId(String(unit.id)); setEditingUnitForm({ title: unit.title, position: unit.position, sourceLocator: unit.source_locator }); }}><Pencil size={13} /></button><button type="button" className="syllabus-icon-action danger" aria-label={`Delete ${unit.title}`} onClick={() => deleteUnit(unit)}><Trash2 size={13} /></button><select aria-label={`Coverage for ${unit.title}`} value={unit.coverage_status} onChange={(event) => updateUnit(unit, { coverageStatus: event.target.value })}>{coverageOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div><small>{unit.topics.length} topics</small></>}
              </div>) : <div className="syllabus-units-pending">No official unit titles entered yet. Add them only from the linked source.</div>}
              <form className="syllabus-inline-form" onSubmit={addUnit}><strong>Add unit</strong><div><input required placeholder="Official unit title" value={unitForm.title} onChange={(event) => setUnitForm({ ...unitForm, title: event.target.value })} /><input type="number" min="0" aria-label="Unit number" value={unitForm.position} onChange={(event) => setUnitForm({ ...unitForm, position: event.target.value })} /><button className="secondary-button"><Plus size={14} /> Add</button></div><input placeholder="Source page / section" value={unitForm.sourceLocator} onChange={(event) => setUnitForm({ ...unitForm, sourceLocator: event.target.value })} /></form>
              {selectedUnit && <section className="topic-editor"><div className="topic-editor-label"><strong>Topics · {selectedUnit.title}</strong><select value={selectedUnit.coverage_status} onChange={(event) => api(`/admin/syllabus/units/${selectedUnit.id}`, { method: 'PUT', body: JSON.stringify({ coverageStatus: event.target.value }) }).then(loadCatalog).catch((err) => setNotice(errorMessage(err)))}>{coverageOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></div>{selectedUnit.topics.map((topic) => <div className="syllabus-topic-row" key={topic.id}>{editingTopicId === String(topic.id) ? <form className="syllabus-edit-row" onSubmit={saveTopic}><input required aria-label="Topic title" value={editingTopicForm.title} onChange={(event) => setEditingTopicForm({ ...editingTopicForm, title: event.target.value })} /><input type="number" min="0" aria-label="Topic position" value={editingTopicForm.position} onChange={(event) => setEditingTopicForm({ ...editingTopicForm, position: event.target.value })} /><input aria-label="Source page locator" placeholder="Page / section" value={editingTopicForm.sourceLocator} onChange={(event) => setEditingTopicForm({ ...editingTopicForm, sourceLocator: event.target.value })} /><button className="text-button">Save</button><button type="button" className="text-button" onClick={() => setEditingTopicId('')}>Cancel</button></form> : <><span>{topic.position ? `${topic.position}. ` : ''}{topic.title}</span><button type="button" className="syllabus-icon-action" aria-label={`Edit ${topic.title}`} onClick={() => { setEditingTopicId(String(topic.id)); setEditingTopicForm({ title: topic.title, position: topic.position, sourceLocator: topic.source_locator }); }}><Pencil size={12} /></button><button type="button" className="syllabus-icon-action danger" aria-label={`Delete ${topic.title}`} onClick={() => deleteTopic(topic)}><Trash2 size={12} /></button><select aria-label={`Coverage for ${topic.title}`} value={topic.coverage_status} onChange={(event) => api(`/admin/syllabus/topics/${topic.id}`, { method: 'PUT', body: JSON.stringify({ coverageStatus: event.target.value }) }).then(loadCatalog).catch((err) => setNotice(errorMessage(err)))}>{coverageOptions.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></>}</div>)}<form className="syllabus-inline-form" onSubmit={addTopic}><strong>Add topic</strong><div><input required placeholder="Official topic title" value={topicForm.title} onChange={(event) => setTopicForm({ ...topicForm, title: event.target.value })} /><input type="number" min="0" aria-label="Topic position" value={topicForm.position} onChange={(event) => setTopicForm({ ...topicForm, position: event.target.value })} /><button className="secondary-button"><Plus size={14} /> Add</button></div><input placeholder="Source page / section" value={topicForm.sourceLocator} onChange={(event) => setTopicForm({ ...topicForm, sourceLocator: event.target.value })} /></form></section>}
            </>}
          </section>
          <section className="resource-link-editor"><div className="eyebrow">FUTURE LEARNING LINKS</div><h3>Notes, PDFs, audio, diagrams, MCQs &amp; quizzes</h3><form onSubmit={addResource}><select value={resourceForm.resourceType} onChange={(event) => setResourceForm({ ...resourceForm, resourceType: event.target.value })}><option value="notes">Notes</option><option value="pdf">PDF</option><option value="audio">Audio</option><option value="diagram">Diagram</option><option value="mcq">MCQ set</option><option value="quiz">Quiz</option></select><input required placeholder="Link label" value={resourceForm.label} onChange={(event) => setResourceForm({ ...resourceForm, label: event.target.value })} /><input placeholder="Optional URL (e.g. /notes/1)" value={resourceForm.resourceUrl} onChange={(event) => setResourceForm({ ...resourceForm, resourceUrl: event.target.value })} /><button className="secondary-button"><Plus size={14} /> Link</button></form>{selectedPaper?.resources.map((resource) => <div className="syllabus-linked-resource" key={resource.id}><span>{resource.resource_type} · {resource.label}</span><button type="button" className="syllabus-icon-action danger" aria-label={`Remove ${resource.label}`} onClick={() => deleteResource(resource)}><Trash2 size={13} /></button></div>)}</section>
        </div>
        <aside className="syllabus-manager-aside"><div className="syllabus-aside-card"><span className={`syllabus-badge ${statusClass(selectedPaper?.verification_status || 'pending')}`}>{verificationLabel(selectedPaper?.verification_status || 'pending')}</span><h3>Source record</h3>{selectedPaper?.document_title ? <><strong>{selectedPaper.document_title}</strong><small>Academic session: {selectedPaper.source_session || selectedPaper.academic_session || 'not recorded'}</small><small>Source status: {selectedPaper.source_status || 'no linked source'}</small>{selectedPaper.source_url && <a href={selectedPaper.source_url} target="_blank" rel="noreferrer">Open syllabus PDF <ArrowUpRight size={14} /></a>}</> : <p>No source is linked. Add and review a source before verification.</p>}</div><div className="syllabus-aside-card"><h3>Source index</h3><p>Official university syllabus index. Use the matching programme and academic session.</p><a href={sourcePage} target="_blank" rel="noreferrer">Open index <ArrowUpRight size={14} /></a></div><div className="syllabus-aside-warning"><CircleAlert size={16} /><p>Some paper titles/codes are provisional transcriptions from the official Mathematics and Physics overview tables. Check each source page before verification. Chemistry Semester 1-6 titles and all unit/topic details remain pending transcription.</p></div></aside>
      </div>
    </> : <div className="syllabus-source-manager">
      <aside className="source-list"><div className="source-list-header"><strong>Registered sources</strong><button className="text-button" onClick={() => { setSourceId(''); setSourceForm(emptySource()); }}><Plus size={14} /> New</button></div>{catalog?.sources.map((source) => <button className={String(source.id) === sourceId ? 'selected' : ''} key={source.id} onClick={() => chooseSource(String(source.id))}><strong>{source.document_title}</strong><small>{source.academic_session}</small><span className={`syllabus-badge ${statusClass(source.source_status)}`}>{source.source_status === 'content_reviewed' ? 'Content reviewed' : source.source_status === 'superseded' ? 'Superseded' : 'Link listed'}</span></button>)}</aside>
      <form className="source-editor" onSubmit={saveSource}><div className="eyebrow">SOURCE PROVENANCE</div><h2>{sourceId ? 'Edit syllabus source' : 'Register a syllabus source'}</h2><label>Document title<input required value={sourceForm.documentTitle} onChange={(event) => setSourceForm({ ...sourceForm, documentTitle: event.target.value })} /></label><label>Document URL<input type="url" required value={sourceForm.sourceUrl} onChange={(event) => setSourceForm({ ...sourceForm, sourceUrl: event.target.value })} /></label><label>Official index / publication page URL<input type="url" required value={sourceForm.sourcePageUrl} onChange={(event) => setSourceForm({ ...sourceForm, sourcePageUrl: event.target.value })} /></label><label>Academic session<input required placeholder="e.g. 2025-26" value={sourceForm.academicSession} onChange={(event) => setSourceForm({ ...sourceForm, academicSession: event.target.value })} /></label><label>Source content status<select value={sourceForm.sourceStatus} onChange={(event) => setSourceForm({ ...sourceForm, sourceStatus: event.target.value })}><option value="official_listed">Official link listed — contents not reviewed</option><option value="content_reviewed">Document contents reviewed</option><option value="superseded">Superseded document</option></select></label><label>Source review notes<textarea required={sourceForm.sourceStatus === 'content_reviewed'} rows="5" placeholder="Record what you checked (for example: programme, session, page range, units and practical sections)." value={sourceForm.sourceNotes} onChange={(event) => setSourceForm({ ...sourceForm, sourceNotes: event.target.value })} /></label><div className="source-review-hint"><CircleAlert size={16} /> Marking the link as officially listed does not verify its contents. This review status is required before individual papers can be verified.</div><button className="primary-button" disabled={busy}><Save size={15} /> Save source status</button></form>
    </div>}
  </div>;
}

function emptyPaper() {
  return { subjectId: '', sourceId: '', academicSession: '', paperTitle: '', paperCode: '', paperType: 'unclassified', verificationStatus: 'pending', sourceLocator: '', verificationNotes: '' };
}
function fromPaper(paper) {
  return { subjectId: String(paper.subject_id), sourceId: paper.source_id ? String(paper.source_id) : '', academicSession: paper.academic_session || '', paperTitle: paper.paper_title || '', paperCode: paper.paper_code || '', paperType: paper.paper_type || 'unclassified', verificationStatus: paper.verification_status || 'pending', sourceLocator: paper.source_locator || '', verificationNotes: paper.verification_notes || '' };
}
function emptySource() {
  return { documentTitle: '', sourceUrl: '', sourcePageUrl: sourcePage, academicSession: '', sourceStatus: 'official_listed', sourceNotes: '' };
}
function fromSource(source) {
  return { documentTitle: source.document_title, sourceUrl: source.source_url, sourcePageUrl: source.source_page_url, academicSession: source.academic_session, sourceStatus: source.source_status, sourceNotes: source.source_notes };
}
function emptyUnit() { return { title: '', position: 0, coverageStatus: 'pending', sourceLocator: '' }; }
function emptyTopic() { return { title: '', position: 0, coverageStatus: 'pending', sourceLocator: '' }; }
function emptyResource() { return { resourceType: 'notes', label: '', resourceUrl: '' }; }
