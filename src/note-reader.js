const devanagari = /[\u0900-\u097f]/u;

export function localizeNotebookText(value, language) {
  if (typeof value !== 'string') return value;
  const bilingual = value.match(/^(.*?)\s(?:\/|\|)\s(.+)$/su);
  if (!bilingual || !devanagari.test(bilingual[2])) return value;
  return language === 'hi' ? bilingual[2] : bilingual[1];
}

export function localizeNotebookBlocks(blocks, language) {
  return blocks.flatMap((block) => {
    const languageIndependent = ['formula', 'diagram', 'image'].includes(block.type);
    if (!languageIndependent && ((language === 'hi' && block.language === 'en') ||
        (language === 'en' && block.language === 'hi'))) return [];

    const localized = { ...block };
    for (const key of ['title', 'label', 'answer', 'explanation', ...(block.type === 'table' ? [] : ['text'])]) {
      if (typeof localized[key] === 'string') {
        localized[key] = localizeNotebookText(localized[key], language);
      }
    }
    if (languageIndependent && block.language && block.language !== language) {
      localized.language = undefined;
    }
    if (block.type === 'diagram') localized.diagramTitle = block.title;
    if (Array.isArray(block.options)) {
      localized.options = block.options.map((option) => localizeNotebookText(option, language));
    }
    return [localized];
  });
}

export function adjacentTopicNotes(notes, currentNoteId) {
  const currentIndex = notes.findIndex((note) => Number(note.id) === Number(currentNoteId));
  if (currentIndex < 0) return { previous: null, next: null };
  const topicKeyFor = (note) => `${note.unit_name || ''}\u0000${note.topic_name ?? note.topic_id}`;
  const topics = [];
  const seenTopics = new Set();
  for (const note of notes) {
    const topicKey = topicKeyFor(note);
    if (!seenTopics.has(topicKey)) {
      seenTopics.add(topicKey);
      topics.push(note);
    }
  }
  const currentTopicKey = topicKeyFor(notes[currentIndex]);
  const currentTopicIndex = topics.findIndex((note) => topicKeyFor(note) === currentTopicKey);
  return {
    previous: currentTopicIndex > 0 ? topics[currentTopicIndex - 1] : null,
    next: currentTopicIndex >= 0 && currentTopicIndex < topics.length - 1 ? topics[currentTopicIndex + 1] : null
  };
}
