const diagramAdditions = [
  {
    subject: 'Mathematics',
    title: 'Unit III: Mean value theorems, Taylor series and partial differentiation',
    diagram: {
      title: 'Taylor approximation diagram / टेलर सन्निकटन आरेख',
      text: 'A smooth curve and its local polynomial approximation agree near the expansion point; the gap grows away from the center. / प्रसार-बिंदु के निकट वक्र और उसका बहुपद सन्निकटन पास होते हैं; केंद्र से दूर अंतर बढ़ सकता है।'
    }
  },
  {
    subject: 'Mathematics',
    title: 'Unit V: Definite integrals and the fundamental theorem',
    diagram: {
      title: 'Definite integral as signed area / निश्चित समाकल और चिह्नित क्षेत्रफल',
      text: 'The shaded region between a curve and the x-axis represents the signed accumulation over the interval. / वक्र और x-अक्ष के बीच छायांकित भाग अंतराल पर चिह्नित संचय दर्शाता है।'
    }
  },
  {
    subject: 'Mathematics',
    title: 'Unit VI: Improper integrals and beta/gamma functions',
    diagram: {
      title: 'Improper integral tail / अप्रकृत समाकल का tail',
      text: 'An unbounded interval is handled by a limit; the decreasing 1/x² tail has finite area, unlike the 1/x comparison tail. / अपरिबद्ध अंतराल को सीमा से लेते हैं; 1/x² का घटता tail सीमित क्षेत्रफल देता है, जबकि 1/x का तुलना-tail नहीं।'
    }
  },
  {
    subject: 'Mathematics',
    title: 'Unit VII: Applications of integration and multiple integrals',
    diagram: {
      title: 'Double integral over a region / क्षेत्र पर द्वि-समाकल',
      text: 'A double integral accumulates the surface height over a planar region; for integrand 1, it gives the region area. / द्वि-समाकल समतलीय क्षेत्र पर सतह की ऊँचाई का संचय करता है; समाकल्य 1 हो तो क्षेत्रफल मिलता है।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit II: Vector Calculus',
    diagram: {
      title: 'Vector calculus field / सदिश कलन क्षेत्र',
      text: 'Outward arrows illustrate positive divergence near a source; circulation around a loop illustrates curl. / बाहर जाती तीरें source के पास धनात्मक divergence और बंद पथ के चारों ओर घूमाव curl समझाता है।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit III: Coordinate systems',
    diagram: {
      title: 'Coordinate systems / निर्देशांक प्रणालियाँ',
      text: 'The same point can be located with Cartesian axes or by radius and angles; curvilinear scale factors enter the volume element. / एक बिंदु को Cartesian अक्षों या त्रिज्या-कोणों से दर्शाया जा सकता है; वक्ररेखीय scale factors आयतन अवयव में आते हैं।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit IV: Introduction to tensors',
    diagram: {
      title: 'Tensor transformation / टेन्सर रूपांतरण',
      text: 'A second-rank tensor maps an input direction to an output vector; its components change with basis while the physical mapping remains invariant. / द्वितीय-कोटि टेन्सर इनपुट दिशा को आउटपुट सदिश में बदलता है; आधार बदलने पर अवयव बदलते हैं, भौतिक mapping अपरिवर्तित रहती है।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit V: Dynamics of a system of particles',
    diagram: {
      title: 'Center of mass / द्रव्यमान-केंद्र',
      text: 'The center of mass lies at the mass-weighted position and moves according to the net external force. / द्रव्यमान-केंद्र mass-weighted position पर होता है और कुल बाहरी बल के अनुसार चलता है।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit VI: Dynamics of a rigid body',
    diagram: {
      title: 'Rigid body rotation / दृढ़ पिंड घूर्णन',
      text: 'A rigid body rotates about an axis; angular velocity and torque are directed along the axis by the right-hand rule. / दृढ़ पिंड अक्ष के चारों ओर घूमता है; right-hand rule से कोणीय वेग और torque की दिशा अक्ष के अनुदिश होती है।'
    }
  },
  {
    subject: 'Physics',
    title: 'Unit VII: Motion of planets and satellites',
    diagram: {
      title: 'Planetary orbit / ग्रह कक्षा',
      text: 'A bound Kepler orbit is an ellipse with the attracting focus off-center; the radius vector sweeps equal areas in equal times. / आबद्ध Kepler कक्षा दीर्घवृत्त है जिसमें आकर्षक पिंड एक focus पर है; त्रिज्या-सदिश समान समय में समान क्षेत्रफल तय करता है।'
    }
  }
];

const chapterDiagramTitles = new Set([
  'Taylor approximation diagram / टेलर सन्निकटन आरेख',
  'Definite integral as signed area / निश्चित समाकल और चिह्नित क्षेत्रफल',
  'Improper integral tail / अप्रकृत समाकल का tail',
  'Double integral over a region / क्षेत्र पर द्वि-समाकल',
  'Vector calculus field / सदिश कलन क्षेत्र',
  'Coordinate systems / निर्देशांक प्रणालियाँ',
  'Tensor transformation / टेन्सर रूपांतरण',
  'Center of mass / द्रव्यमान-केंद्र',
  'Rigid body rotation / दृढ़ पिंड घूर्णन',
  'Planetary orbit / ग्रह कक्षा'
]);

export function appendChapterQualityDiagrams(db, courseId) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const findNote = db.prepare(`SELECT n.id,n.content FROM notes n
      JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
      JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name=? AND n.title=?`);
    const updateNote = db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?');

    for (const addition of diagramAdditions) {
      const note = findNote.get(courseId, addition.subject, addition.title);
      if (!note) throw new Error(`Cannot add chapter diagram: existing note not found: ${addition.title}`);
      const blocks = JSON.parse(note.content);
      if (!Array.isArray(blocks)) throw new Error(`Cannot add chapter diagram to invalid note content: ${addition.title}`);
      if (blocks.some((block) => block.type === 'diagram' &&
          chapterDiagramTitles.has(block.title))) continue;
      if (blocks.some((block) => block.type === 'diagram')) continue;
      updateNote.run(JSON.stringify([...blocks, { type: 'diagram', ...addition.diagram }]), note.id);
    }
    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
