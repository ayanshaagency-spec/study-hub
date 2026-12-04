const sourceUrl = 'https://msuniversity.ac.in/uploads/pdflist/pdf/1760426461_2ddd020bf671b1f599c9.pdf';
const sourcePageUrl = 'https://msuniversity.ac.in/academic-syllabus/syllabus-fyup';
const sourceTitle = 'Under-Graduation in Chemistry (2022-23), Semester I';
const session = '2022-23';

const theoryUnits = [
  {
    roman: 'I',
    title: 'Molecular Polarity and Weak Chemical Forces',
    locator: 'PDF pp. 10-11, Unit I',
    topics: 'Resonance and resonance energy; formal charge; van der Waals, ion-dipole, dipole-dipole and induced-dipole forces; dipole moment and molecular structure; percentage ionic character; polarizing power and polarizability; Fajans’ rules; hydrogen bonding.',
    concept: 'A polar bond has a non-zero bond dipole, but molecular polarity is the vector sum of all bond dipoles and depends on molecular geometry. Resonance represents delocalisation using contributing structures; formal charges help compare those structures but do not indicate isolated, interconverting molecules. Weak intermolecular forces influence boiling points, solubility and association.',
    definitions: 'Bond dipole: separation of partial charge along a bond. Dipole moment μ=q·r is a vector. Polarizability measures how readily an electron cloud is distorted. Polarizing power is the ability of a cation to distort an anion. Hydrogen bonding is a directional attraction involving H bonded to a suitable electronegative donor and a lone-pair acceptor.',
    formulas: [
      ['Dipole moment / द्विध्रुव आघूर्ण', '\\mu=q r'],
      ['Percentage ionic character (dipole estimate) / आयनिक चरित्र', '\\%\\,ionic=\\frac{\\mu_{observed}}{\\mu_{full\\ charge}}\\times100']
    ],
    derivation: 'For a diatomic AB with partial charges ±q separated by r, the dipole moment magnitude is μ=q r. In a polyatomic molecule, add each bond-dipole vector; equal bond dipoles can cancel by symmetry even when each bond is polar.',
    example: 'For a model HCl bond with q=0.20e and r=127 pm, μ=(0.20)(1.602×10⁻¹⁹ C)(127×10⁻¹² m)=4.07×10⁻³⁰ C m, about 1.22 D using 1 D=3.336×10⁻³⁰ C m. The assumed charge is illustrative, not an experimental value.',
    diagram: ['Molecular polarity and dipole vectors', 'H–Cl bond dipole points toward the more electronegative Cl; vector addition determines the molecular dipole.'],
    short: 'Define dipole moment and polarizability. Distinguish polarizing power from polarizability. State two consequences of hydrogen bonding.',
    long: 'Explain how geometry determines molecular polarity, using a symmetric and an asymmetric example. Discuss Fajans’ rules and compare the principal weak intermolecular forces.',
    revision: 'Bond dipoles are vectors. Molecular μ is their vector sum. Greater cation charge/smaller radius generally increases polarization; larger anions are more polarizable. Resonance delocalises electron density. Hydrogen bonds are directional.',
    questions: [
      ['Which quantity is a vector sum in a polyatomic molecule? / बहुपरमाणुक अणु में किसका सदिश योग होता है?', ['Bond dipole moments / बन्ध द्विध्रुव आघूर्ण', 'Atomic masses / परमाणु द्रव्यमान', 'Formal charges only / केवल औपचारिक आवेश', 'Bond lengths / बन्ध लंबाइयाँ'], 0, 'Molecular dipole moment is the vector sum of bond dipoles and depends on geometry. / अणु का द्विध्रुव आघूर्ण बन्ध-द्विध्रुवों का सदिश योग है।'],
      ['Polarizability describes / ध्रुवणशीलता बताती है', ['Ease of distorting an electron cloud / इलेक्ट्रॉन बादल के विकृत होने की सरलता', 'Cation charge alone / केवल धनायन आवेश', 'Bond order only / केवल बन्ध-क्रम', 'Nuclear spin / नाभिकीय स्पिन'], 0, 'Polarizability measures how readily the electron distribution is distorted. / ध्रुवणशीलता इलेक्ट्रॉन वितरण के विकृत होने की प्रवृत्ति है।'],
      ['A highly symmetric molecule can be nonpolar even if its bonds are polar because / सममित अणु अध्रुवीय हो सकता है क्योंकि', ['Bond dipoles may cancel / बन्ध-द्विध्रुव निरस्त हो सकते हैं', 'Its bonds have no electrons / बन्धों में इलेक्ट्रॉन नहीं होते', 'It has no nuclei / उसमें नाभिक नहीं होते', 'Formal charge is always zero / औपचारिक आवेश सदैव शून्य है'], 0, 'Geometry can make equal bond-dipole vectors cancel. / ज्यामिति समान बन्ध-द्विध्रुवों को निरस्त कर सकती है।'],
      ['Which interaction involves a permanent ion and a polar molecule? / स्थायी आयन और ध्रुवीय अणु के बीच कौन-सा आकर्षण है?', ['Ion-dipole / आयन-द्विध्रुव', 'London only / केवल लंदन', 'Covalent / सहसंयोजक', 'Metallic / धात्विक'], 0, 'Ion-dipole attraction occurs between an ion and a permanent molecular dipole. / आयन-द्विध्रुव आकर्षण आयन और स्थायी द्विध्रुव के बीच होता है।'],
      ['In Fajans’ rules, a small highly charged cation tends to / फाजन्स नियमों में छोटा उच्च-आवेशित धनायन', ['Polarize an anion strongly / ऋणायन को अधिक ध्रुवित करता है', 'Prevent all electron distortion / इलेक्ट्रॉन-विकृति रोकता है', 'Increase neutron number / न्यूट्रॉन संख्या बढ़ाता है', 'Remove resonance / अनुनाद हटाता है'], 0, 'High charge density increases the cation’s polarizing power. / उच्च आवेश-घनत्व धनायन की ध्रुवण शक्ति बढ़ाता है।']
    ]
  },
  {
    roman: 'II',
    title: 'Simple Bonding Theories of Molecules',
    locator: 'PDF p. 11, Unit II',
    topics: 'Atomic orbitals and Aufbau principle; σ and π multiple bonding; bond lengths; valence-bond theory; hybridization and geometry; Bent’s rule; VSEPR; shapes of H₂O, NH₃, PCl₅, SF₆, SF₄, ClF₃, I₃⁻ and H₃O⁺; molecular-orbital theory and diagrams/bond orders for N₂, O₂, C₂, B₂, F₂, CO, NO and ions.',
    concept: 'Valence-bond theory describes bonds as orbital overlap and uses hybrid orbitals to account for directionality. VSEPR predicts arrangements by minimizing repulsions among electron domains; lone pairs usually repel more strongly than bonding pairs. Molecular-orbital theory places electrons in orbitals extending over the molecule and predicts bond order and magnetism.',
    definitions: 'A σ bond has electron density along the internuclear axis; a π bond has a nodal plane containing that axis. Hybridization is a useful orbital-mixing model. Bond order in elementary MO theory is half the difference between bonding and antibonding electron counts.',
    formulas: [
      ['MO bond order / आणविक कक्षक बन्ध-क्रम', 'BO=\\frac{N_b-N_a}{2}'],
      ['Formal charge / औपचारिक आवेश', 'FC=V-N-\\frac{B}{2}']
    ],
    derivation: 'For O₂ in its ground-state MO filling, there are eight bonding and four antibonding valence electrons. BO=(8−4)/2=2. Two electrons remain unpaired in the degenerate antibonding π* orbitals, explaining paramagnetism.',
    example: 'For NH₃, nitrogen has four electron domains (three N–H bonds and one lone pair). The electron-domain arrangement is approximately tetrahedral; the molecular shape is trigonal pyramidal because the lone pair is not an atom.',
    diagram: ['Bonding theories: VSEPR and molecular orbitals', 'Electron domains set molecular shape; constructive orbital overlap creates bonding MOs and raises bond order.'],
    short: 'Distinguish σ and π bonds. State the VSEPR shape of H₂O and SF₄. Define bond order in MO theory.',
    long: 'Compare valence-bond and molecular-orbital descriptions. Predict geometry for H₂O, NH₃, SF₄, ClF₃ and I₃⁻; show the domain count. Explain O₂ bond order and paramagnetism.',
    revision: 'VSEPR count includes lone pairs; shape names include atoms only. σ overlap is axial; π overlap is lateral. BO=(Nb−Na)/2. Unpaired MO electrons imply paramagnetism.',
    questions: [
      ['The bond order of a species with 8 bonding and 4 antibonding electrons is / 8 बन्धकारी और 4 प्रतिबन्धकारी इलेक्ट्रॉनों का बन्ध-क्रम', ['1', '2', '4', '6'], 1, 'BO=(8−4)/2=2. / BO=(8−4)/2=2।'],
      ['The molecular shape of NH₃ is / NH₃ का अणु-आकार है', ['Trigonal planar / त्रिकोणीय समतलीय', 'Trigonal pyramidal / त्रिकोणीय पिरामिडीय', 'Linear / रैखिक', 'Square planar / वर्ग समतलीय'], 1, 'Three bonds and one lone pair give a trigonal-pyramidal molecular shape. / तीन बन्ध और एक एकाकी युग्म त्रिकोणीय पिरामिडीय आकार देते हैं।'],
      ['A π bond is formed mainly by / π-बन्ध मुख्यतः बनता है', ['Lateral overlap / पार्श्व अतिव्यापन', 'Spherical overlap only / केवल गोलाकार अतिव्यापन', 'Nuclear fusion / नाभिकीय संलयन', 'Ionic dissociation / आयनिक वियोजन'], 0, 'A π bond results from lateral overlap of suitable orbitals. / π-बन्ध उपयुक्त कक्षकों के पार्श्व अतिव्यापन से बनता है।'],
      ['Which species is paramagnetic in the simple MO account? / सरल MO विवेचन में कौन अनुचुम्बकीय है?', ['N₂', 'O₂', 'CO₂', 'Ne₂'], 1, 'Ground-state O₂ has two unpaired electrons in π* orbitals. / मूल अवस्था O₂ में π* कक्षकों में दो अयुग्मित इलेक्ट्रॉन हैं।'],
      ['For SF₄, the central atom has how many electron domains? / SF₄ में केंद्रीय परमाणु के कितने इलेक्ट्रॉन क्षेत्र हैं?', ['2', '3', '4', '5'], 3, 'SF₄ has four bonding pairs and one lone pair: five domains. / SF₄ में चार बन्ध-युग्म और एक एकाकी युग्म, कुल पाँच क्षेत्र हैं।']
    ]
  },
  {
    roman: 'III',
    title: 'Periodic Properties of Atoms',
    locator: 'PDF p. 11, Unit III',
    topics: 'Periodic trends for s- and p-block elements; effective nuclear charge; shielding/screening and Slater rules; atomic and ionic radii; Pauling and Allred–Rochow electronegativity scales; ionization enthalpy; electron-gain enthalpy.',
    concept: 'Periodic trends reflect the balance between nuclear attraction, shielding and electron-shell distance. Effective nuclear charge is the net attraction experienced by an electron after shielding. Trends are useful guides, not exception-free rules: subshell stability, pairing and configuration can produce local irregularities.',
    definitions: 'Ionization enthalpy is the enthalpy change for removing an electron from a gaseous atom/ion. Electron-gain enthalpy is the enthalpy change when a gaseous species gains an electron. Electronegativity is a relative measure of attraction for shared bonding electrons.',
    formulas: [
      ['Effective nuclear charge / प्रभावी नाभिकीय आवेश', 'Z_{eff}=Z-S'],
      ['Coulombic attraction trend / कूलॉम आकर्षण', 'F\\propto\\frac{Z_{eff}}{r^2}']
    ],
    derivation: 'Across a period, proton number rises while added valence electrons enter the same principal shell and do not fully cancel the increased nuclear charge. Shielding changes less sharply, so Zeff generally rises and atomic size tends to decrease.',
    example: 'For an illustrative Slater estimate of a 3p electron in Cl, Z=17. Using same-shell shielding 6×0.35 and inner-shell shielding 10×0.85 gives S≈10.6 and Zeff≈6.4. This approximate model is not a measured charge.',
    diagram: ['Periodic properties trend map', 'Across a period Zeff generally increases and radius decreases; down a group, added shells increase radius.'],
    short: 'Define effective nuclear charge and shielding. State the general radius trend across a period. What does electronegativity describe?',
    long: 'Explain periodic variation in atomic/ionic radii, ionization enthalpy and electron-gain enthalpy. Describe how Slater rules estimate screening and identify why trends have exceptions.',
    revision: 'Zeff=Z−S. Across: Zeff generally ↑, radius generally ↓, ionization enthalpy generally ↑. Down: shell number and radius generally ↑. Explain anomalies using configurations, pairing and shielding.',
    questions: [
      ['Effective nuclear charge is commonly approximated by / प्रभावी नाभिकीय आवेश का सामान्य सन्निकटन', ['Z+S', 'Z−S', 'S−Z', 'Z/S'], 1, 'Shielding reduces nuclear charge felt by the electron: Zeff≈Z−S. / परिरक्षण इलेक्ट्रॉन द्वारा अनुभव आवेश घटाता है: Zeff≈Z−S।'],
      ['Atomic radius generally decreases across a period because / आवर्त में परमाणु त्रिज्या सामान्यतः घटती है क्योंकि', ['Effective nuclear attraction rises / प्रभावी नाभिकीय आकर्षण बढ़ता है', 'Principal shell decreases / मुख्य कोश घटता है', 'Nuclei lose protons / नाभिक प्रोटॉन खोते हैं', 'Shielding becomes infinite / परिरक्षण अनन्त होता है'], 0, 'Increasing effective nuclear charge draws valence density inward. / बढ़ता प्रभावी नाभिकीय आवेश संयोजक इलेक्ट्रॉन घनत्व को भीतर खींचता है।'],
      ['Electronegativity refers to an atom’s attraction for / विद्युतऋणात्मकता किसके प्रति आकर्षण है?', ['Shared bonding electrons / साझा बन्धकारी इलेक्ट्रॉन', 'Neutrons / न्यूट्रॉन', 'Free protons / मुक्त प्रोटॉन', 'Core nuclei in another atom / दूसरे परमाणु के नाभिक'], 0, 'Electronegativity is a relative attraction for bonding electrons. / विद्युतऋणात्मकता बन्धकारी इलेक्ट्रॉनों के प्रति सापेक्ष आकर्षण है।'],
      ['First ionization enthalpy refers to electron removal from / प्रथम आयनीकरण एन्थैल्पी में इलेक्ट्रॉन हटता है', ['A gaseous atom / गैसीय परमाणु', 'A solid metal lattice only / केवल ठोस धातु जालक', 'A liquid molecule only / केवल द्रव अणु', 'A neutron / न्यूट्रॉन'], 0, 'The standard definition uses an isolated gaseous atom. / मानक परिभाषा पृथक गैसीय परमाणु के लिए है।'],
      ['Down a group, atomic radius generally increases mainly because / समूह में नीचे परमाणु त्रिज्या बढ़ती है क्योंकि', ['An additional occupied shell is added / नया भरा कोश जुड़ता है', 'Nuclear charge becomes zero / नाभिकीय आवेश शून्य होता है', 'All valence electrons disappear / संयोजक इलेक्ट्रॉन समाप्त होते हैं', 'The atom becomes an anion / परमाणु ऋणायन बनता है'], 0, 'Successive elements add an occupied principal shell. / क्रमशः तत्वों में नया मुख्य कोश जुड़ता है।']
    ]
  },
  {
    roman: 'IV',
    title: 'Recapitulation of Basics of Organic Chemistry',
    locator: 'PDF p. 11, Unit IV',
    topics: 'Hybridization, bond lengths/angles/energy; localized and delocalized bonding; van der Waals interactions; inclusion compounds, clathrates and charge-transfer complexes; hyperconjugation and dipole moment; inductive, electromeric, resonance/mesomeric effects and applications.',
    concept: 'Organic structure is interpreted using connectivity, orbital hybridization and electron displacement. Inductive effects are transmitted through σ bonds and weaken with distance; resonance requires conjugated orbitals and is represented by contributors differing only in electron placement; hyperconjugation involves donation from an adjacent σ bond into a suitable orbital.',
    definitions: 'Localized bonding is concentrated between particular atoms; delocalized electrons extend over several atoms. An electrophilic effect shifts a π-electron pair temporarily under an attacking reagent. A charge-transfer complex features donor-to-acceptor electron-density interaction.',
    formulas: [
      ['sp³ ideal angle / sp³ आदर्श कोण', '\\theta\\approx109.5^\\circ'],
      ['Dipole moment / द्विध्रुव आघूर्ण', '\\mu=q r']
    ],
    derivation: 'Compare the two resonance contributors of an allylic cation, CH₂=CH–CH₂⁺ ↔ ⁺CH₂–CH=CH₂. Keep atom positions fixed and move only π electrons. The actual electron density is delocalized over the three-carbon framework.',
    example: 'Rank the C–C bond lengths in ethane, ethene and ethyne qualitatively. Increasing bond order (single < double < triple) generally shortens the bond for the same atom pair; hybridization and environment also affect exact values.',
    diagram: ['Organic electron displacement', 'Inductive influence travels along σ bonds; resonance delocalizes π electrons across a conjugated framework.'],
    short: 'Distinguish inductive and resonance effects. Define hyperconjugation. What does a bond angle describe?',
    long: 'Compare inductive, electromeric, resonance and hyperconjugative effects with structures. Explain how hybridization relates to geometry and bond length.',
    revision: 'Resonance moves electrons, not nuclei. Inductive effect travels through σ framework and decays with distance. Hyperconjugation requires an adjacent σ donor and suitable acceptor orbital. Higher bond order is generally shorter.',
    questions: [
      ['Resonance contributors differ in / अनुनाद संरचनाओं में अन्तर होता है', ['Electron placement, not nuclear positions / इलेक्ट्रॉन व्यवस्था, न कि नाभिकीय स्थान', 'Number of nuclei / नाभिकों की संख्या', 'Molecular formula / आणविक सूत्र', 'Isotope identity / समस्थानिक पहचान'], 0, 'Resonance structures keep the atom framework fixed and differ in electron distribution. / अनुनाद में परमाणु ढाँचा स्थिर रहता है, इलेक्ट्रॉन वितरण बदलता है।'],
      ['The inductive effect is transmitted primarily through / प्रेरणिक प्रभाव मुख्यतः किससे संचरित होता है?', ['σ bonds / σ-बन्ध', 'Free neutrons / मुक्त न्यूट्रॉन', 'Hydrogen bonds only / केवल हाइड्रोजन बन्ध', 'Nuclear radiation / नाभिकीय विकिरण'], 0, 'Inductive polarization propagates through sigma bonds. / प्रेरणिक ध्रुवण सिग्मा बन्धों से संचरित होता है।'],
      ['A typical ideal tetrahedral angle is closest to / आदर्श चतुष्फलकीय कोण लगभग है', ['90°', '109.5°', '120°', '180°'], 1, 'The ideal tetrahedral angle is about 109.5°. / आदर्श चतुष्फलकीय कोण लगभग 109.5° है।'],
      ['Hyperconjugation commonly involves donation from / अतिसंयुग्मन में सामान्यतः दान होता है', ['An adjacent σ bond / समीपस्थ σ-बन्ध', 'A nucleus / नाभिक', 'An inner-shell proton / आन्तरिक कोश प्रोटॉन', 'A lone neutron / एकाकी न्यूट्रॉन'], 0, 'A neighboring sigma bond can donate electron density into a suitable adjacent orbital. / समीपस्थ सिग्मा बन्ध उपयुक्त पास के कक्षक में इलेक्ट्रॉन घनत्व दे सकता है।'],
      ['For the same two atoms, a triple bond is generally ___ than a single bond / समान परमाणुओं में त्रिबन्ध सामान्यतः एकल बन्ध से', ['Shorter / छोटा', 'Longer / बड़ा', 'Unrelated to distance / दूरी से असम्बद्ध', 'Always ionic / सदैव आयनिक'], 0, 'Greater bond order generally corresponds to shorter bond length for a given atom pair. / समान परमाणु-युग्म में अधिक बन्ध-क्रम सामान्यतः छोटी लंबाई देता है।']
    ]
  },
  {
    roman: 'V',
    title: 'Mechanism of Organic Reactions',
    locator: 'PDF p. 11, Unit V',
    topics: 'Curved-arrow notation; half-headed and double-headed arrows; homolytic/heterolytic fission; electrophiles/nucleophiles; reaction types and energy; carbocations, carbanions, radicals, carbenes, arynes and nitrenes with examples.',
    concept: 'A reaction mechanism is a sequence of elementary bond-making and bond-breaking events. Full-headed curved arrows track an electron pair; fish-hook arrows track one electron. Homolysis divides a bonding pair equally; heterolysis sends both electrons to one fragment. Reaction coordinate diagrams distinguish activation barriers from overall reaction energy.',
    definitions: 'Nucleophile: electron-pair donor in a bond-forming step. Electrophile: electron-pair acceptor. A transition state is a high-energy configuration along a pathway; an intermediate is a local energy minimum. Carbocations are electron-deficient carbon cations; radicals have an unpaired electron.',
    formulas: [
      ['Arrhenius rate form / आर्हेनियस दर समीकरण', 'k=Ae^{-E_a/(RT)}'],
      ['Reaction enthalpy / अभिक्रिया एन्थैल्पी', '\\Delta H_{rxn}=H_{products}-H_{reactants}']
    ],
    derivation: 'For heterolytic cleavage of H–Br, draw a full-headed arrow from the H–Br bond to Br. Both bonding electrons move to bromine, giving H⁺ and Br⁻ in the formal ionic representation. For homolysis, use two fish-hook arrows, one to each atom.',
    example: 'In a generic SN2 step Nu⁻ + R–LG → R–Nu + LG⁻, draw one full-headed arrow from the nucleophile lone pair to the electrophilic carbon and a second from the C–LG bond to the leaving group. The arrows show a concerted electron redistribution.',
    diagram: ['Reaction mechanism energy profile', 'Two-electron arrows begin at electron sources; a one-step pathway has a transition-state maximum and no intermediate minimum.'],
    short: 'What do full-headed and fish-hook arrows represent? Distinguish homolysis from heterolysis. Define nucleophile.',
    long: 'Show electron movement for homolytic and heterolytic bond cleavage. Explain transition state, intermediate and activation energy using a reaction-coordinate sketch. Describe common organic reaction classes.',
    revision: 'Arrow tail starts at electrons; arrowhead points where electrons go. One bar = one electron; full head = electron pair. Homolysis gives radicals; heterolysis gives ions. Catalysts change pathway/barrier, not overall ΔH.',
    questions: [
      ['A full-headed curved arrow represents / पूर्ण-शीर्ष वक्र तीर दर्शाता है', ['An electron pair / इलेक्ट्रॉन-युग्म', 'One proton / एक प्रोटॉन', 'One neutron / एक न्यूट्रॉन', 'A whole atom / पूरा परमाणु'], 0, 'A double-barbed arrow tracks movement of two electrons. / दो नोक वाला तीर दो इलेक्ट्रॉनों की गति दिखाता है।'],
      ['Homolytic bond fission forms / समांश बन्ध-विखंडन बनाता है', ['Two radicals / दो मूलक', 'Two cations only / केवल दो धनायन', 'A neutron pair / न्यूट्रॉन युग्म', 'A salt bridge / लवण सेतु'], 0, 'Each atom takes one electron from the shared pair, forming radicals. / साझा युग्म से प्रत्येक परमाणु एक इलेक्ट्रॉन लेकर मूलक बनाता है।'],
      ['A nucleophile is conventionally an / न्यूक्लियोफाइल सामान्यतः है', ['Electron-pair donor / इलेक्ट्रॉन-युग्म दाता', 'Electron-pair acceptor only / केवल इलेक्ट्रॉन-युग्म ग्राही', 'Proton source always / सदैव प्रोटॉन स्रोत', 'Inert gas / निष्क्रिय गैस'], 0, 'A nucleophile donates an electron pair to form a bond. / न्यूक्लियोफाइल बन्ध बनाने हेतु इलेक्ट्रॉन-युग्म देता है।'],
      ['The highest-energy point along a simple reaction coordinate is the / सरल अभिक्रिया निर्देशांक का उच्चतम ऊर्जा बिन्दु है', ['Transition state / संक्रमण अवस्था', 'Reactant ground state / अभिकारक मूल अवस्था', 'Solvent shell / विलायक आवरण', 'Product minimum only / केवल उत्पाद न्यूनतम'], 0, 'The transition state lies near the top of the activation barrier. / संक्रमण अवस्था सक्रियण अवरोध के शिखर के निकट होती है।'],
      ['A fish-hook arrow represents movement of / फिश-हुक तीर दर्शाता है', ['One electron / एक इलेक्ट्रॉन', 'An electron pair / इलेक्ट्रॉन-युग्म', 'A proton pair / प्रोटॉन-युग्म', 'A whole bond / पूरा बन्ध'], 0, 'A single-barbed arrow tracks one electron. / एक नोक वाला तीर एक इलेक्ट्रॉन दिखाता है।']
    ]
  },
  {
    roman: 'VI',
    title: 'Stereochemistry',
    locator: 'PDF pp. 11-12, Unit VI',
    topics: 'Isomerism; symmetry and chirality; enantiomers, stereogenic centres, optical activity; two-centre chirality, diastereomers, threo/erythro, meso compounds, resolution; inversion, retention, racemization; relative/absolute configuration; sequence rules and D/L, R/S; geometric E/Z isomerism including oximes/alicyclic compounds; conformations of ethane, n-butane and cyclohexane; axial/equatorial bonds; Newman, Sawhorse, Fischer and flying-wedge drawings; configuration vs conformation.',
    concept: 'Stereoisomers share connectivity but differ in spatial arrangement. Enantiomers are non-superimposable mirror images; diastereomers are stereoisomers that are not mirror images. A meso structure has stereogenic centres but is achiral due to internal symmetry. Configuration changes require bond changes; conformations interconvert by rotation about suitable single bonds.',
    definitions: 'Chirality: non-superimposability on the mirror image. R/S: absolute configuration assigned using CIP priority and viewing the lowest-priority group away. E/Z: geometry across a restricted double bond using higher-priority substituents. Racemization produces both enantiomers and reduces enantiomeric excess.',
    formulas: [
      ['Enantiomeric excess / एनैन्टियोमर आधिक्य', 'ee=|\\%R-\\%S|'],
      ['Number of possible stereoisomers (upper bound) / अधिकतम त्रिविम समावयवी', '2^n']
    ],
    derivation: 'Assign an R/S descriptor: rank substituents by atomic number; resolve ties by the next atoms; orient priority 4 away; trace 1→2→3. Clockwise is R and counter-clockwise S. If priority 4 points toward the viewer, reverse the observed direction.',
    example: 'For a Fischer projection with priority 1 at top, 2 at right, 3 at bottom and 4 at left, 1→2→3 is clockwise. Horizontal groups project toward the viewer, so group 4 is toward; reverse the result to S.',
    diagram: ['Stereochemistry projections and cyclohexane', 'Fischer horizontal bonds project toward and vertical bonds away; chair positions alternate axial and equatorial.'],
    short: 'Distinguish enantiomers and diastereomers. What is a meso compound? Distinguish configuration from conformation.',
    long: 'Assign R/S from a Fischer projection and E/Z to an alkene. Explain enantiomers, diastereomers, meso compounds and racemization. Compare chair conformations and axial/equatorial substituents.',
    revision: 'CIP: higher atomic number = higher priority. Fischer horizontal = toward, vertical = away. Enantiomer pair: mirror images; meso: achiral by symmetry. E/Z uses CIP. Chair flips exchange axial/equatorial but retain up/down.',
    questions: [
      ['In a Fischer projection, horizontal bonds point / फिशर प्रक्षेप में क्षैतिज बन्ध', ['Toward the viewer / दर्शक की ओर', 'Away from the viewer / दर्शक से दूर', 'Along the page only / केवल पृष्ठ के समानांतर', 'At 90° to all bonds / सभी बन्धों से 90°'], 0, 'Horizontal Fischer bonds project toward the viewer; vertical bonds project away. / क्षैतिज बन्ध दर्शक की ओर और ऊर्ध्वाधर दूर होते हैं।'],
      ['Diastereomers are stereoisomers that are / डायस्टिरियोमर वे त्रिविम समावयवी हैं जो', ['Not mirror images / दर्पण प्रतिबिम्ब नहीं', 'Always identical / सदैव समान', 'Constitutional isomers only / केवल संरचनात्मक समावयवी', 'Always achiral / सदैव अचिरल'], 0, 'Diastereomers are stereoisomers that are not related as mirror images. / डायस्टिरियोमर दर्पण प्रतिबिम्ब वाले युग्म नहीं होते।'],
      ['In CIP ordering, the first comparison is usually by / CIP क्रम में पहली तुलना सामान्यतः होती है', ['Atomic number / परमाणु क्रमांक', 'Atomic mass only / केवल परमाणु द्रव्यमान', 'Bond length / बन्ध लंबाई', 'Colour / रंग'], 0, 'Higher atomic number receives higher priority at the first point of difference. / पहले अंतर पर अधिक परमाणु क्रमांक को उच्च प्राथमिकता मिलती है।'],
      ['A meso compound is achiral mainly because it has / मेसो यौगिक अचिरल होता है क्योंकि उसमें', ['An internal symmetry element / आंतरिक सममिति तत्व', 'No atoms / परमाणु नहीं', 'Only one bond / केवल एक बन्ध', 'No stereogenic centres ever / कभी स्टीरियोजेनिक केंद्र नहीं'], 0, 'Internal symmetry can make a molecule with stereogenic centres achiral. / आंतरिक सममिति स्टीरियोजेनिक केंद्रों वाले अणु को अचिरल बना सकती है।'],
      ['A chair flip of cyclohexane interconverts / साइक्लोहेक्सेन chair flip में परस्पर बदलते हैं', ['Axial and equatorial positions / अक्षीय और विषुवतीय स्थान', 'R and S configuration at every centre / हर केंद्र का R और S विन्यास', 'Carbon and hydrogen atoms / कार्बन और हाइड्रोजन परमाणु', 'Covalent and ionic bonds / सहसंयोजक और आयनिक बन्ध'], 0, 'Chair inversion exchanges axial/equatorial positions while preserving up/down orientation. / chair inversion axial/equatorial बदलता है, up/down दिशा बनी रहती है।']
    ]
  },
  {
    roman: 'VII',
    title: 'Basic Computer System (in brief)',
    locator: 'PDF p. 12, Unit VII',
    topics: 'Hardware/software; input, storage and output devices; CPU with Control Unit and Arithmetic Logic Unit; binary, octal and hexadecimal number systems; operating systems; BCD and ASCII; numeric/string constants and variables; DOS, Windows and Linux; machine, assembly and high-level languages including QBASIC and FORTRAN; Office, ChemSketch, Scilab, MATLAB, HyperChem and internet applications.',
    concept: 'A computer system accepts encoded input, processes instructions in the CPU, accesses working/permanent storage and produces output. The Control Unit coordinates instruction flow; the ALU performs arithmetic and logic. Software represents instructions and applications; an operating system manages hardware resources and user-facing services.',
    definitions: 'Bit: binary digit 0 or 1. Byte: commonly eight bits. A number-system base determines place values. A variable names a value that may change during a calculation; a constant is fixed for that computation. BCD encodes decimal digits; ASCII encodes characters.',
    formulas: [
      ['Positional representation / स्थानिक निरूपण', '(d_nd_{n-1}\\dots d_0)_b=\\sum_{k=0}^{n}d_kb^k'],
      ['Binary-to-decimal example / द्विआधारी से दशमलव', '(1011)_2=1(2^3)+0(2^2)+1(2^1)+1(2^0)']
    ],
    derivation: 'Convert (101101)₂ to decimal by place value: 1·32+0·16+1·8+1·4+0·2+1·1=45. Verify the reverse by repeated division by 2 and reading remainders upward.',
    example: 'A laboratory workflow stores a measured absorbance as a numeric variable, computes concentration using a calibration equation, and exports a table/plot. Record units and raw data independently of the software so the result remains auditable.',
    diagram: ['Computer system data flow', 'Input and storage communicate with the CPU (Control Unit + ALU); results are sent to output devices.'],
    short: 'Distinguish hardware and software. Name the two main CPU components. Convert a binary number using positional weights.',
    long: 'Draw and explain a basic computer system. Compare binary, octal and hexadecimal representations and distinguish numeric data from character codes.',
    revision: 'CPU = CU + ALU. Input → process ↔ memory/storage → output. Binary base 2, octal base 8, hexadecimal base 16. BCD represents decimal digits; ASCII represents characters.',
    questions: [
      ['The CPU includes / CPU में शामिल हैं', ['Control Unit and ALU / नियंत्रण इकाई और ALU', 'Monitor and printer / मॉनिटर और प्रिंटर', 'Keyboard and mouse / कीबोर्ड और माउस', 'Router and modem only / केवल राउटर और मॉडेम'], 0, 'The CPU’s principal functional components include the Control Unit and ALU. / CPU के मुख्य घटकों में नियंत्रण इकाई और ALU शामिल हैं।'],
      ['The decimal value of (1011)₂ is / (1011)₂ का दशमलव मान', ['9', '10', '11', '13'], 2, '1·8+0·4+1·2+1·1=11. / 1·8+0·4+1·2+1·1=11।'],
      ['ASCII is primarily a / ASCII मुख्यतः है', ['Character encoding / अक्षर कूट', 'CPU cooling system / CPU शीतलन तंत्र', 'Number base / संख्या आधार', 'Storage device / भंडारण उपकरण'], 0, 'ASCII maps characters to numeric codes. / ASCII अक्षरों को संख्यात्मक कूट देता है।'],
      ['Which is system software? / कौन-सा सिस्टम सॉफ्टवेयर है?', ['Operating system / ऑपरेटिंग सिस्टम', 'A glass electrode / काँच इलेक्ट्रोड', 'A balance / तुला', 'A beaker / बीकर'], 0, 'An operating system manages hardware and provides system services. / ऑपरेटिंग सिस्टम हार्डवेयर और सिस्टम सेवाएँ प्रबंधित करता है।'],
      ['The base of hexadecimal is / षोडशाधारी संख्या पद्धति का आधार है', ['2', '8', '10', '16'], 3, 'Hexadecimal uses sixteen symbols (0–9 and A–F). / षोडशाधारी में सोलह प्रतीक (0–9, A–F) होते हैं।']
    ]
  },
  {
    roman: 'VIII',
    title: 'Mathematical Concepts for Chemistry',
    locator: 'PDF p. 12, Unit VIII',
    topics: 'Logarithmic relations; curve sketching; linear graphs and slopes; differentiation of kx, eˣ, xⁿ, sin x and log x; maxima/minima; partial differentiation and reciprocity relations; useful integration; permutations, combinations, factorials and probability.',
    concept: 'Mathematics supports quantitative chemistry: logarithms linearize exponential relations, graph slopes estimate rates or calibration sensitivities, derivatives describe local change and extrema, integrals accumulate quantities, and probability counts outcomes in idealized models.',
    definitions: 'A derivative is an instantaneous rate of change. A partial derivative varies one independent variable while holding others fixed. A maximum/minimum is a local or global extremum under stated domain constraints. A permutation is an ordered selection; a combination is an unordered selection.',
    formulas: [
      ['Common derivatives / अवकलज', '\\frac{d}{dx}(kx)=k,\\quad\\frac{d}{dx}e^x=e^x,\\quad\\frac{d}{dx}x^n=nx^{n-1}'],
      ['Combination / संचय', '\\binom{n}{r}=\\frac{n!}{r!(n-r)!}'],
      ['Independent event probability / स्वतंत्र घटना प्रायिकता', 'P(A\\cap B)=P(A)P(B)']
    ],
    derivation: 'For y=ln x, the derivative is 1/x (x>0). At x=2, the tangent slope is 1/2. The tangent line is y−ln2=(1/2)(x−2); use it only as a local approximation near x=2.',
    example: 'A calibration line is A=0.250c+0.010, where A is absorbance and c is concentration in the stated units. A measured A=0.510 gives c=(0.510−0.010)/0.250=2.00 in those units. Preserve the calibration range and uncertainty.',
    diagram: ['Chemistry graph: linear calibration slope', 'The slope Δy/Δx gives the change per unit x; a tangent approximates local derivative at a point.'],
    short: 'State the derivative of eˣ and ln x. Distinguish permutation from combination. Define a partial derivative.',
    long: 'Use a graph slope to interpret a calibration relation. Find stationary points of a simple function and classify them with the second derivative. Explain factorials, combinations and elementary probability.',
    revision: 'd(eˣ)/dx=eˣ; d(ln x)/dx=1/x; d(xⁿ)/dx=nxⁿ⁻¹. Linear slope=(y₂−y₁)/(x₂−x₁). nPr=n!/(n−r)!; nCr=n!/[r!(n−r)!]. Check domains and units.',
    questions: [
      ['The derivative of ln x for x>0 is / x>0 के लिए ln x का अवकलज', ['x', '1/x', 'eˣ', 'ln x'], 1, 'd(ln x)/dx=1/x for positive x. / धनात्मक x के लिए d(ln x)/dx=1/x।'],
      ['The slope between (1,2) and (3,8) is / (1,2) और (3,8) के बीच ढाल', ['2', '3', '4', '6'], 1, '(8−2)/(3−1)=6/2=3. / (8−2)/(3−1)=3।'],
      ['The number of ways to choose 2 objects from 5 without order is / 5 में से 2 वस्तु बिना क्रम चुनने के तरीके', ['10', '20', '25', '120'], 0, '⁵C₂=5!/(2!3!)=10. / ⁵C₂=10।'],
      ['For y=eˣ, dy/dx is / y=eˣ के लिए dy/dx', ['eˣ', 'xeˣ', '1/x', 'x'], 0, 'The exponential function is its own derivative. / घातांकीय फलन का अवकलज वही फलन है।'],
      ['A partial derivative changes / आंशिक अवकलज में बदला जाता है', ['One variable while holding others fixed / अन्य चर स्थिर रखकर एक चर', 'All variables necessarily together / सभी चर अनिवार्य रूप से', 'Only the units / केवल इकाइयाँ', 'No variable / कोई चर नहीं'], 0, 'A partial derivative varies one independent variable with the others held fixed. / आंशिक अवकलज में अन्य चर स्थिर रहते हैं।']
    ]
  }
];

const theoryHindi = {
  I: {
    topics: 'अनुनाद और अनुनाद ऊर्जा; औपचारिक आवेश; वान डर वाल्स, आयन-द्विध्रुव, द्विध्रुव-द्विध्रुव और प्रेरित-द्विध्रुव बल; द्विध्रुव आघूर्ण और आणविक संरचना; प्रतिशत आयनिक चरित्र; ध्रुवण शक्ति और ध्रुवणशीलता; फाजन्स नियम; हाइड्रोजन बन्धन।',
    concept: 'ध्रुवीय बन्ध का बन्ध-द्विध्रुव शून्य नहीं होता, पर अणु की ध्रुवीयता सभी बन्ध-द्विध्रुवों का सदिश योग है और ज्यामिति पर निर्भर करती है। अनुनाद में योगदानकारी संरचनाओं से इलेक्ट्रॉन-विस्थानीकरण दिखाते हैं। दुर्बल अंतराअणुक बल क्वथनांक, विलेयता और अणुओं के जुड़ाव को प्रभावित करते हैं।',
    definitions: 'बन्ध-द्विध्रुव बन्ध में आंशिक आवेशों का पृथक्करण है। द्विध्रुव आघूर्ण μ=q·r एक सदिश है। ध्रुवणशीलता इलेक्ट्रॉन-बादल के विकृत होने की सरलता है; ध्रुवण शक्ति धनायन की ऋणायन को विकृत करने की क्षमता है। हाइड्रोजन बन्ध में विद्युतऋणी दाता से जुड़ा H और एकाकी-युग्म ग्राही के बीच दिशात्मक आकर्षण होता है।',
    derivation: 'यदि द्विपरमाणुक AB में ±q आंशिक आवेश r दूरी पर हों, तो μ=q r। बहुपरमाणुक अणु में प्रत्येक बन्ध-द्विध्रुव का सदिश योग लें; सममिति से समान बन्ध-द्विध्रुव निरस्त हो सकते हैं।',
    example: 'मॉडल HCl बन्ध में q=0.20e और r=127 pm मानें। μ=(0.20)(1.602×10⁻¹⁹ C)(127×10⁻¹² m)=4.07×10⁻³⁰ C m, अर्थात लगभग 1.22 D। माना गया आवेश केवल उदाहरण है, प्रायोगिक मान नहीं।',
    diagram: 'H–Cl बन्ध-द्विध्रुव अधिक विद्युतऋणी Cl की ओर है; सदिश योग से अणु का द्विध्रुव मिलता है।',
    short: 'द्विध्रुव आघूर्ण और ध्रुवणशीलता परिभाषित कीजिए। ध्रुवण शक्ति और ध्रुवणशीलता में अन्तर बताइए। हाइड्रोजन बन्धन के दो प्रभाव लिखिए।',
    long: 'सममित और असममित उदाहरण लेकर समझाइए कि ज्यामिति अणु की ध्रुवीयता कैसे तय करती है। फाजन्स नियमों और प्रमुख दुर्बल अंतराअणुक बलों की तुलना कीजिए।',
    revision: 'बन्ध-द्विध्रुव सदिश हैं; अणु का μ उनका सदिश योग है। अधिक आवेश/छोटी त्रिज्या वाला धनायन सामान्यतः अधिक ध्रुवित करता है; बड़ा ऋणायन अधिक ध्रुवणशील होता है। अनुनाद इलेक्ट्रॉन घनत्व को विस्थानीकृत करता है।'
  },
  II: {
    topics: 'परमाणु कक्षक और आफबाउ सिद्धान्त; σ और π बहुबन्ध; बन्ध लंबाई; संयोजकता-बन्ध सिद्धान्त; संकरण और ज्यामिति; बेंट नियम; VSEPR; H₂O, NH₃, PCl₅, SF₆, SF₄, ClF₃, I₃⁻ और H₃O⁺ के आकार; N₂, O₂, C₂, B₂, F₂, CO, NO और आयनों के MO आरेख तथा बन्ध-क्रम।',
    concept: 'संयोजकता-बन्ध सिद्धान्त बन्धों को कक्षक-अतिव्यापन से समझाता है। VSEPR इलेक्ट्रॉन क्षेत्रों के प्रतिकर्षण को न्यूनतम करके व्यवस्था बताता है; एकाकी युग्म सामान्यतः बन्ध-युग्मों से अधिक प्रतिकर्षित करते हैं। आणविक-कक्षक सिद्धान्त पूरे अणु में फैले कक्षकों से बन्ध-क्रम और चुम्बकीय गुण समझाता है।',
    definitions: 'σ-बन्ध में इलेक्ट्रॉन घनत्व नाभिक-अक्ष पर होता है; π-बन्ध में उसी अक्ष से गुजरता नोडल तल होता है। संकरण कक्षकों के मिश्रण का उपयोगी मॉडल है। सरल MO सिद्धान्त में बन्ध-क्रम बन्धकारी और प्रतिबन्धकारी इलेक्ट्रॉनों के अन्तर का आधा है।',
    derivation: 'O₂ की मूल-अवस्था MO भराव में आठ बन्धकारी और चार प्रतिबन्धकारी संयोजक इलेक्ट्रॉन हैं। BO=(8−4)/2=2। अपभ्रष्ट π* कक्षकों में दो इलेक्ट्रॉन अयुग्मित रहते हैं, इसलिए O₂ अनुचुम्बकीय है।',
    example: 'NH₃ में नाइट्रोजन के चार इलेक्ट्रॉन क्षेत्र हैं: तीन N–H बन्ध और एक एकाकी युग्म। क्षेत्र-विन्यास लगभग चतुष्फलकीय है; अणु का आकार त्रिकोणीय पिरामिडीय होता है।',
    diagram: 'इलेक्ट्रॉन क्षेत्र अणु का आकार तय करते हैं; रचनात्मक कक्षक-अतिव्यापन बन्धकारी MO बनाकर बन्ध-क्रम बढ़ाता है।',
    short: 'σ और π बन्ध में अन्तर बताइए। VSEPR के अनुसार H₂O और SF₄ का आकार लिखिए। MO सिद्धान्त में बन्ध-क्रम परिभाषित कीजिए।',
    long: 'संयोजकता-बन्ध और आणविक-कक्षक वर्णनों की तुलना कीजिए। H₂O, NH₃, SF₄, ClF₃ और I₃⁻ की इलेक्ट्रॉन-क्षेत्र संख्या सहित ज्यामिति बताइए। O₂ का बन्ध-क्रम और अनुचुम्बकत्व समझाइए।',
    revision: 'VSEPR में एकाकी युग्म भी गिनें, पर आकार का नाम परमाणुओं पर आधारित है। σ अतिव्यापन अक्षीय, π पार्श्व होता है। BO=(Nb−Na)/2। अयुग्मित MO इलेक्ट्रॉन अनुचुम्बकत्व दर्शाते हैं।'
  },
  III: {
    topics: 's- और p-ब्लॉक में आवर्ती प्रवृत्तियाँ; प्रभावी नाभिकीय आवेश; परिरक्षण और स्लेटर नियम; परमाणु तथा आयनिक त्रिज्या; पॉलिंग और ऑलरेड–रोचो विद्युतऋणात्मकता मापक्रम; आयनीकरण एन्थैल्पी; इलेक्ट्रॉन-ग्रहण एन्थैल्पी।',
    concept: 'आवर्ती प्रवृत्तियाँ नाभिकीय आकर्षण, परिरक्षण और कोश-दूरी के संतुलन से बनती हैं। प्रभावी नाभिकीय आवेश परिरक्षण के बाद इलेक्ट्रॉन द्वारा अनुभव किया गया शुद्ध आकर्षण है। प्रवृत्तियाँ मार्गदर्शक हैं, अपवादरहित नियम नहीं; उपकोश स्थिरता और युग्मन से अपवाद आ सकते हैं।',
    definitions: 'आयनीकरण एन्थैल्पी गैसीय परमाणु/आयन से इलेक्ट्रॉन हटाने का एन्थैल्पी परिवर्तन है। इलेक्ट्रॉन-ग्रहण एन्थैल्पी गैसीय प्रजाति द्वारा इलेक्ट्रॉन लेने का परिवर्तन है। विद्युतऋणात्मकता साझा बन्धकारी इलेक्ट्रॉनों के प्रति सापेक्ष आकर्षण है।',
    derivation: 'आवर्त में प्रोटॉन संख्या बढ़ती है; नए संयोजक इलेक्ट्रॉन उसी मुख्य कोश में आते हैं और बढ़े नाभिकीय आवेश को पूरी तरह निरस्त नहीं करते। इसलिए Zeff सामान्यतः बढ़ता और परमाणु आकार घटता है।',
    example: 'Cl के 3p इलेक्ट्रॉन के लिए उदाहरणात्मक स्लेटर अनुमान लें: Z=17। समान कोश परिरक्षण 6×0.35 और भीतरी कोश 10×0.85 से S≈10.6 तथा Zeff≈6.4 मिलता है। यह सन्निकटन है, मापा हुआ आवेश नहीं।',
    diagram: 'आवर्त में Zeff सामान्यतः बढ़ता और त्रिज्या घटती है; समूह में नीचे नया कोश जुड़ने से त्रिज्या बढ़ती है।',
    short: 'प्रभावी नाभिकीय आवेश और परिरक्षण परिभाषित कीजिए। आवर्त में त्रिज्या की सामान्य प्रवृत्ति लिखिए। विद्युतऋणात्मकता क्या बताती है?',
    long: 'परमाणु/आयनिक त्रिज्या, आयनीकरण एन्थैल्पी और इलेक्ट्रॉन-ग्रहण एन्थैल्पी की आवर्ती भिन्नता समझाइए। स्लेटर नियमों से परिरक्षण का अनुमान और प्रवृत्ति के अपवाद बताइए।',
    revision: 'Zeff=Z−S। आवर्त में Zeff सामान्यतः बढ़ता, त्रिज्या घटती और आयनीकरण एन्थैल्पी बढ़ती है। समूह में नीचे कोश संख्या और त्रिज्या बढ़ती है। अपवाद विन्यास, युग्मन और परिरक्षण से समझें।'
  },
  IV: {
    topics: 'संकरण, बन्ध लंबाई/कोण/ऊर्जा; स्थानीय और विस्थानीकृत बन्धन; वान डर वाल्स आकर्षण; समावेशन यौगिक, क्लैथरेट और आवेश-स्थानांतरण संकुल; अतिसंयुग्मन और द्विध्रुव आघूर्ण; प्रेरणिक, इलेक्ट्रोमेरिक, अनुनादी/मेसोमेरिक प्रभाव और उपयोग।',
    concept: 'कार्बनिक संरचना को परमाणु संयोजकता, कक्षक संकरण और इलेक्ट्रॉन-विस्थापन से समझते हैं। प्रेरणिक प्रभाव σ-बन्धों से जाता और दूरी के साथ घटता है; अनुनाद संयुग्मित कक्षक माँगता है और संरचनाओं में केवल इलेक्ट्रॉन व्यवस्था बदलती है; अतिसंयुग्मन में पास का σ-बन्ध उपयुक्त कक्षक को इलेक्ट्रॉन घनत्व देता है।',
    definitions: 'स्थानीय बन्धन विशेष परमाणुओं के बीच केन्द्रित होता है; विस्थानीकृत इलेक्ट्रॉन कई परमाणुओं पर फैले होते हैं। इलेक्ट्रोमेरिक प्रभाव में आक्रमणकारी अभिकर्मक के कारण π-इलेक्ट्रॉन युग्म अस्थायी रूप से खिसकता है। आवेश-स्थानांतरण संकुल में दाता से ग्राही की ओर इलेक्ट्रॉन घनत्व का अन्तःक्रिया होती है।',
    derivation: 'ऐलिल धनायन CH₂=CH–CH₂⁺ ↔ ⁺CH₂–CH=CH₂ की दो अनुनादी संरचनाएँ देखें। परमाणुओं के स्थान स्थिर रखकर केवल π-इलेक्ट्रॉन चलाएँ। वास्तविक इलेक्ट्रॉन घनत्व तीन-कार्बन ढाँचे पर विस्थानीकृत है।',
    example: 'एथेन, एथीन और एथाइन में C–C बन्ध लंबाई का गुणात्मक क्रम लगाएँ। समान परमाणु-युग्म में बन्ध-क्रम एकल < द्वि < त्रि बढ़ने पर बन्ध सामान्यतः छोटा होता है; सटीक मान संकरण और परिवेश से भी बदलते हैं।',
    diagram: 'प्रेरणिक प्रभाव σ-बन्धों से जाता है; अनुनाद संयुग्मित ढाँचे में π-इलेक्ट्रॉन फैलाता है।',
    short: 'प्रेरणिक और अनुनाद प्रभाव में अन्तर बताइए। अतिसंयुग्मन परिभाषित कीजिए। बन्ध कोण क्या बताता है?',
    long: 'संरचनाओं सहित प्रेरणिक, इलेक्ट्रोमेरिक, अनुनाद और अतिसंयुग्मन प्रभावों की तुलना कीजिए। संकरण, ज्यामिति और बन्ध लंबाई का सम्बन्ध समझाइए।',
    revision: 'अनुनाद में इलेक्ट्रॉन चलते हैं, नाभिक नहीं। प्रेरणिक प्रभाव σ ढाँचे से संचरित होकर दूरी पर घटता है। अतिसंयुग्मन में पास का σ-दाता और उपयुक्त ग्राही कक्षक चाहिए। अधिक बन्ध-क्रम सामान्यतः छोटी लंबाई देता है।'
  },
  V: {
    topics: 'वक्र-तीर संकेत; एक-नोक और दो-नोक तीर; समांश/विषमांश विखंडन; इलेक्ट्रोफाइल/न्यूक्लियोफाइल; अभिक्रिया के प्रकार और ऊर्जा; कार्बधनायन, कार्बऋणायन, मूलक, कार्बीन, एरीन और नाइट्रीन के उदाहरण।',
    concept: 'अभिक्रिया-क्रियाविधि बन्ध बनने और टूटने की प्राथमिक घटनाओं का क्रम है। पूर्ण-शीर्ष वक्र-तीर इलेक्ट्रॉन-युग्म और फिश-हुक तीर एक इलेक्ट्रॉन दिखाते हैं। समांश विखंडन में बन्ध-युग्म बराबर बँटता है; विषमांश में दोनों इलेक्ट्रॉन एक खंड को जाते हैं।',
    definitions: 'न्यूक्लियोफाइल बन्ध बनाने के चरण में इलेक्ट्रॉन-युग्म दाता है; इलेक्ट्रोफाइल इलेक्ट्रॉन-युग्म ग्राही है। संक्रमण अवस्था मार्ग की उच्च-ऊर्जा संरचना है; मध्यवर्ती स्थानीय ऊर्जा न्यूनतम है। मूलक में अयुग्मित इलेक्ट्रॉन होता है।',
    derivation: 'H–Br के विषमांश विखंडन में H–Br बन्ध से Br की ओर पूर्ण-शीर्ष तीर बनाएँ। दोनों बन्धकारी इलेक्ट्रॉन Br को मिलते हैं और औपचारिक रूप से H⁺ तथा Br⁻ बनते हैं। समांश विखंडन में हर परमाणु की ओर एक फिश-हुक तीर बनाएँ।',
    example: 'सामान्य SN2 चरण Nu⁻ + R–LG → R–Nu + LG⁻ में न्यूक्लियोफाइल के एकाकी युग्म से कार्बन तक और C–LG बन्ध से जाने वाले समूह तक पूर्ण-शीर्ष तीर बनाएँ।',
    diagram: 'इलेक्ट्रॉन-युग्म तीर इलेक्ट्रॉन स्रोत से शुरू होते हैं; एक-चरण मार्ग में संक्रमण-अवस्था का शिखर होता है, मध्यवर्ती न्यूनतम नहीं।',
    short: 'पूर्ण-शीर्ष और फिश-हुक तीर क्या दर्शाते हैं? समांश और विषमांश विखंडन में अन्तर बताइए। न्यूक्लियोफाइल परिभाषित कीजिए।',
    long: 'समांश और विषमांश बन्ध-विखंडन में इलेक्ट्रॉन गति दिखाइए। ऊर्जा-निर्देशांक से संक्रमण अवस्था, मध्यवर्ती और सक्रियण ऊर्जा समझाइए। सामान्य कार्बनिक अभिक्रिया वर्ग बताइए।',
    revision: 'तीर की पूँछ इलेक्ट्रॉन स्रोत पर और सिरा गंतव्य पर रखें। एक नोक = एक इलेक्ट्रॉन; पूर्ण सिरा = इलेक्ट्रॉन-युग्म। समांश से मूलक, विषमांश से आयन बनते हैं। उत्प्रेरक मार्ग/अवरोध बदलता है, कुल ΔH नहीं।'
  },
  VI: {
    topics: 'समावयवता; सममिति और काइरैलिटी; एनैन्टियोमर, स्टीरियोजेनिक केंद्र, प्रकाशीय सक्रियता; डायस्टिरियोमर और मेसो यौगिक; प्रतिलोमन, प्रतिधारण, रेसिमीकरण; D/L, R/S और E/Z नामकरण; एथेन, n-ब्यूटेन और साइक्लोहेक्सेन के संरूप; अक्षीय/विषुवतीय बन्ध; Newman, Sawhorse, Fischer और wedge सूत्र; विन्यास व संरूप का अन्तर।',
    concept: 'त्रिविम समावयवों में परमाणु संयोजकता समान पर स्थानिक व्यवस्था अलग होती है। एनैन्टियोमर अध्यारोपित न होने वाले दर्पण प्रतिबिम्ब हैं; डायस्टिरियोमर दर्पण प्रतिबिम्ब नहीं हैं। मेसो संरचना में स्टीरियोजेनिक केंद्र होते हैं, फिर भी आंतरिक सममिति से वह अचिरल होती है।',
    definitions: 'काइरैलिटी दर्पण प्रतिबिम्ब पर अध्यारोपित न हो पाना है। R/S, CIP प्राथमिकता से दिया गया निरपेक्ष विन्यास है। E/Z प्रतिबन्धित द्विबन्ध के दोनों ओर उच्च-प्राथमिकता समूहों की व्यवस्था है। रेसिमीकरण दोनों एनैन्टियोमर बनाकर एनैन्टियोमेरिक आधिक्य घटाता है।',
    derivation: 'R/S देने के लिए परमाणु क्रमांक से प्राथमिकता तय करें; बराबरी हो तो आगे के परमाणु देखें; समूह 4 पीछे रखें; 1→2→3 का पथ देखें। दक्षिणावर्त R और वामावर्त S है। समूह 4 सामने हो तो परिणाम उलटें।',
    example: 'Fischer प्रक्षेप में प्राथमिकता 1 ऊपर, 2 दाएँ, 3 नीचे और 4 बाएँ हो तो 1→2→3 दक्षिणावर्त है। क्षैतिज समूह दर्शक की ओर आते हैं, इसलिए 4 सामने है; दिशा उलटने पर S मिलता है।',
    diagram: 'Fischer में क्षैतिज बन्ध सामने और ऊर्ध्वाधर पीछे होते हैं; chair में अक्षीय और विषुवतीय स्थान बारी-बारी आते हैं।',
    short: 'एनैन्टियोमर और डायस्टिरियोमर में अन्तर बताइए। मेसो यौगिक क्या है? विन्यास और संरूप में अन्तर बताइए।',
    long: 'Fischer प्रक्षेप से R/S और ऐल्कीन का E/Z निर्धारित कीजिए। एनैन्टियोमर, डायस्टिरियोमर, मेसो यौगिक और रेसिमीकरण समझाइए। chair संरूप और अक्षीय/विषुवतीय प्रतिस्थापियों की तुलना कीजिए।',
    revision: 'CIP में अधिक परमाणु क्रमांक को उच्च प्राथमिकता। Fischer क्षैतिज = सामने, ऊर्ध्वाधर = पीछे। एनैन्टियोमर दर्पण प्रतिबिम्ब; मेसो सममिति से अचिरल। chair flip axial/equatorial बदलता है, ऊपर/नीचे दिशा नहीं।'
  },
  VII: {
    topics: 'हार्डवेयर/सॉफ्टवेयर; निवेश, भंडारण और निर्गम उपकरण; नियंत्रण इकाई और अंकगणित-तर्क इकाई वाला CPU; द्विआधारी, अष्टाधारी, षोडशाधारी पद्धतियाँ; ऑपरेटिंग सिस्टम; BCD और ASCII; संख्यात्मक/स्ट्रिंग नियतांक और चर; DOS, Windows, Linux; मशीन, असेम्बली और उच्च-स्तरीय भाषाएँ जिनमें QBASIC और FORTRAN; Office, ChemSketch, Scilab, MATLAB, HyperChem तथा इंटरनेट उपयोग।',
    concept: 'कम्प्यूटर कूटबद्ध निवेश लेता, CPU में निर्देश संसाधित करता, कार्यशील/स्थायी भंडारण का उपयोग करता और निर्गम देता है। नियंत्रण इकाई निर्देश-प्रवाह समन्वित करती है; ALU अंकगणित और तर्क करता है। ऑपरेटिंग सिस्टम हार्डवेयर संसाधन तथा उपयोगकर्ता सेवाएँ सँभालता है।',
    definitions: 'बिट द्विआधारी अंक 0 या 1 है; बाइट सामान्यतः आठ बिट का समूह है। संख्या-पद्धति का आधार स्थानीय मान तय करता है। चर का मान गणना में बदल सकता है; नियतांक स्थिर रहता है। BCD दशमलव अंक और ASCII अक्षर कूटबद्ध करता है।',
    derivation: '(101101)₂ को स्थानीय मान से दशमलव में बदलें: 1·32+0·16+1·8+1·4+0·2+1·1=45। उलटी जाँच के लिए 2 से बार-बार भाग दें और शेष नीचे से ऊपर पढ़ें।',
    example: 'प्रयोगशाला में मापा absorbance संख्यात्मक चर के रूप में रखें, calibration समीकरण से सांद्रता निकालें और सारणी/ग्राफ निर्यात करें। इकाइयाँ और मूल आँकड़े सॉफ्टवेयर से अलग भी लिखें ताकि परिणाम की जाँच हो सके।',
    diagram: 'निवेश और भंडारण CPU (नियंत्रण इकाई + ALU) से जुड़ते हैं; परिणाम निर्गम उपकरणों तक जाते हैं।',
    short: 'हार्डवेयर और सॉफ्टवेयर में अन्तर बताइए। CPU के दो मुख्य घटक लिखिए। स्थानीय मान से द्विआधारी संख्या बदलें।',
    long: 'मूल कम्प्यूटर प्रणाली का आरेख बनाकर समझाइए। द्विआधारी, अष्टाधारी और षोडशाधारी निरूपण की तुलना तथा संख्यात्मक आँकड़े और अक्षर-कूट में अन्तर बताइए।',
    revision: 'CPU = नियंत्रण इकाई + ALU। निवेश → संसाधन ↔ स्मृति/भंडारण → निर्गम। द्विआधारी आधार 2, अष्टाधारी 8, षोडशाधारी 16। BCD दशमलव अंक और ASCII अक्षर दिखाता है।'
  },
  VIII: {
    topics: 'लघुगणकीय सम्बन्ध; वक्र आलेखन; रैखिक आलेख और ढाल; kx, eˣ, xⁿ, sin x, log x का अवकलन; अधिकतम/न्यूनतम; आंशिक अवकलन और पारस्परिकता सम्बन्ध; उपयोगी समाकलन; क्रमचय, संचय, क्रमगुणित और प्रायिकता।',
    concept: 'गणित मात्रात्मक रसायन का आधार है: लघुगणक घातांकीय सम्बन्धों को रैखिक बनाते हैं; आलेख की ढाल दर या calibration संवेदनशीलता बताती है; अवकलज स्थानीय परिवर्तन और चरम मान, समाकल संचय और प्रायिकता आदर्श परिणामों की गणना बताती है।',
    definitions: 'अवकलज तात्कालिक परिवर्तन-दर है। आंशिक अवकलज में अन्य चर स्थिर रखकर एक स्वतंत्र चर बदलते हैं। अधिकतम/न्यूनतम परिभाषा-सीमा में स्थानीय या वैश्विक चरम मान है। क्रमचय क्रम सहित और संचय क्रम रहित चयन है।',
    derivation: 'y=ln x का अवकलज 1/x है (x>0)। x=2 पर स्पर्शरेखा की ढाल 1/2 है। स्पर्शरेखा y−ln2=(1/2)(x−2) होगी; यह x=2 के पास स्थानीय सन्निकटन है।',
    example: 'Calibration रेखा A=0.250c+0.010 है, जहाँ A absorbance और c दी गई इकाई की सांद्रता है। A=0.510 पर c=(0.510−0.010)/0.250=2.00 मिलता है। calibration सीमा और अनिश्चितता भी लिखें।',
    diagram: 'ढाल Δy/Δx, x की प्रति इकाई परिवर्तन बताती है; किसी बिन्दु पर स्पर्शरेखा स्थानीय अवकलज का सन्निकटन है।',
    short: 'eˣ और ln x के अवकलज लिखिए। क्रमचय और संचय में अन्तर बताइए। आंशिक अवकलज परिभाषित कीजिए।',
    long: 'Calibration सम्बन्ध समझने के लिए आलेख की ढाल उपयोग कीजिए। सरल फलन के स्थिर बिन्दु निकालकर द्वितीय अवकलज से वर्गीकृत कीजिए। क्रमगुणित, संचय और मूल प्रायिकता समझाइए।',
    revision: 'd(eˣ)/dx=eˣ; d(ln x)/dx=1/x; d(xⁿ)/dx=nxⁿ⁻¹। रैखिक ढाल=(y₂−y₁)/(x₂−x₁)। nPr=n!/(n−r)!; nCr=n!/[r!(n−r)!]। परिभाषा-क्षेत्र और इकाइयाँ जाँचें।'
  }
};

const practicalUnits = [
  {
    roman: 'I',
    title: 'Water Quality Analysis',
    locator: 'PDF p. 14, Practical Unit I',
    experiments: [
      {
        title: 'Estimation of hardness of water by EDTA',
        principle: 'At a suitable buffered pH, EDTA complexes Ca²⁺ and Mg²⁺ approximately 1:1; the indicator endpoint signals complexation. Report total hardness as CaCO₃ equivalent.',
        apparatus: 'Burette, pipette, conical flask, volumetric flask, measuring cylinder, suitable buffer and indicator supplied by the instructor.',
        procedure: 'Rinse and fill the burette with standardized EDTA. Pipette a measured water aliquot into a flask, add the prescribed buffer and indicator, then titrate with swirling to the specified endpoint. Repeat concordant trials. Follow the local method for any preliminary dilution.',
        observation: 'Record sample volume, EDTA molarity, initial/final burette readings and concordant EDTA volume. Note the indicator colour before and at the endpoint.',
        calculation: 'Hardness (mg L⁻¹ as CaCO₃)=V_EDTA(mL)×M_EDTA(mol L⁻¹)×100.09(g mol⁻¹)×1000(mg g⁻¹)/V_sample(mL). Apply any dilution factor.',
        precautions: 'Use the specified pH buffer and fresh indicator; rinse glassware with the solution it will contain; avoid overshooting; dispose of metal/EDTA waste as instructed.'
      },
      {
        title: 'Determination of chemical oxygen demand (COD)',
        principle: 'COD estimates the oxygen equivalent of chemically oxidizable matter under a defined digestion method. A blank and sample are processed in parallel and the residual oxidant is measured by the prescribed standard method.',
        apparatus: 'COD digestion apparatus with approved reflux vessels, heating block, pipettes, burette, fume hood, splash protection and the instructor-prepared analytical reagents.',
        procedure: 'Use only the institution’s validated closed-reflux or approved method. Prepare blank and sample aliquots, add only premeasured reagents under supervision in a fume hood, digest for the prescribed time, cool, and determine residual oxidant by the specified titration or instrument method.',
        observation: 'Record sample identity and volume, blank and sample readings, reagent standardization, digestion time/temperature from the lab protocol, and any dilution.',
        calculation: 'For the standard titrimetric expression, COD (mg O₂ L⁻¹)=(V_blank−V_sample)×N_titrant×8000/V_aliquot(mL), with all method-specific factors and dilution applied.',
        precautions: 'Dichromate/strong-acid COD reagents are hazardous and must be handled only by trained staff with approved PPE, fume-hood controls and segregated hazardous-waste collection. Never improvise reagent recipes.'
      },
      {
        title: 'Determination of biological oxygen demand (BOD)',
        principle: 'BOD₅ estimates dissolved oxygen consumed by biological oxidation during a defined five-day incubation. A properly diluted sample is measured initially and after incubation.',
        apparatus: 'Calibrated dissolved-oxygen meter or approved titration set, BOD bottles, incubator controlled at 20±1 °C, dilution water and approved seed where required.',
        procedure: 'Prepare suitable dilution(s) using the prescribed method, fill BOD bottles without trapping air, determine initial DO, incubate sealed bottles in darkness for five days at 20±1 °C, then measure final DO. Include dilution-water and seed controls as required.',
        observation: 'Record dilution fraction P, initial DO D₁, final DO D₂, blank/control readings, incubation temperature and any seed correction.',
        calculation: 'Without seed correction, BOD₅ (mg L⁻¹)=(D₁−D₂)/P. With seed correction, subtract the method-defined seed oxygen uptake before dividing by P.',
        precautions: 'Avoid bubbles and temperature excursions; use clean bottles and method controls; do not open during incubation; disinfect and dispose of biological samples as directed.'
      }
    ]
  },
  {
    roman: 'II',
    title: 'Estimation of Metal Ions',
    locator: 'PDF p. 14, Practical Unit II',
    experiments: [
      {
        title: 'Estimation of ferrous and ferric ions by dichromate method',
        principle: 'In acid medium dichromate oxidizes Fe²⁺ to Fe³⁺. Ferrous iron is measured directly; total iron can be measured after a validated reduction of Fe³⁺ to Fe²⁺, with ferric iron obtained by difference.',
        apparatus: 'Burette, pipette, volumetric flask, conical flask, analytical balance, prescribed acid medium and indicator; use a supplied reducing reagent only when the method requires it.',
        procedure: 'Prepare the sample according to the official lab protocol. Titrate an aliquot for Fe²⁺ using standardized dichromate and the specified endpoint. For total Fe, reduce a separate aliquot by the approved method and titrate; calculate Fe³⁺ by difference.',
        observation: 'Record aliquot volume, dichromate normality, direct Fe²⁺ titre, total-iron titre and any dilution/reduction details.',
        calculation: 'Fe (mg)=V_dichromate(mL)×N×55.845 (mg per meq-equivalent under the Fe²⁺→Fe³⁺ one-electron reaction), adjusted for aliquot and dilution. Fe³⁺=total Fe−Fe²⁺.',
        precautions: 'Dichromate is toxic and a strong oxidant: use designated PPE and waste containers. Maintain the specified acid conditions and do not substitute a reduction procedure.'
      },
      {
        title: 'Estimation of copper using thiosulphate',
        principle: 'Iodide reduces Cu²⁺ to CuI while liberating iodine: 2Cu²⁺+4I⁻→2CuI+I₂. Iodine is titrated with thiosulphate: I₂+2S₂O₃²⁻→2I⁻+S₄O₆²⁻.',
        apparatus: 'Burette, pipette, conical flask, volumetric flask, starch indicator added near the endpoint and approved iodide/thiosulphate reagents.',
        procedure: 'Take a measured copper-sample aliquot, add the prescribed iodide reagent under the lab method, and titrate liberated iodine with standardized thiosulphate. Add starch only near the pale endpoint and continue dropwise until the blue colour disappears.',
        observation: 'Record sample aliquot, thiosulphate concentration, titre, blank if specified, and the colour changes at iodine liberation and endpoint.',
        calculation: 'From the reactions, n(Cu²⁺)=2n(S₂O₃²⁻). Copper mass (mg)=2×M_thio(mol L⁻¹)×V_thio(mL)×63.546, adjusted for aliquot and dilution.',
        precautions: 'Protect iodine mixtures from strong light and titrate promptly; add starch near the endpoint; keep copper-containing waste separate as required.'
      }
    ]
  },
  {
    roman: 'III',
    title: 'Estimation of Acids and Alkali Contents',
    locator: 'PDF p. 14, Practical Unit III',
    experiments: [
      {
        title: 'Acetic acid in commercial vinegar using NaOH',
        principle: 'Acetic acid neutralizes sodium hydroxide in a 1:1 mole ratio: CH₃COOH+OH⁻→CH₃COO⁻+H₂O. A suitable indicator identifies the endpoint.',
        apparatus: 'Burette, volumetric pipette, conical flask, volumetric flask, standardized NaOH and the indicator specified in the lab manual.',
        procedure: 'Dilute a measured vinegar aliquot as directed. Pipette a known portion into a flask, add the specified indicator, titrate with standardized NaOH to the persistent endpoint, and repeat for concordant titres.',
        observation: 'Record original sample volume, dilution, aliquot, NaOH concentration, indicator and initial/final burette readings.',
        calculation: 'C_acid=C_NaOH×V_NaOH/V_acid after applying dilution. Mass concentration (g L⁻¹)=C_acid×60.052 g mol⁻¹.',
        precautions: 'Use freshly standardized alkali, protect it from atmospheric CO₂, rinse the burette properly and use the endpoint defined by the instructor.'
      },
      {
        title: 'Alkali content of an antacid tablet using HCl',
        principle: 'A measured excess of standardized HCl reacts with basic antacid components. The remaining acid is back-titrated with standardized alkali; consumed acid equivalents represent neutralizing capacity.',
        apparatus: 'Analytical balance, mortar, burette, pipettes, volumetric flask, conical flask, standardized HCl/NaOH and the method-specified indicator.',
        procedure: 'Weigh and finely disperse a tablet portion as directed. Add a measured excess of standard HCl, allow the prescribed reaction time, and back-titrate the unreacted acid with standard NaOH. Run a reagent blank and repeat.',
        observation: 'Record tablet mass, HCl volume/concentration, blank and sample back-titres, NaOH concentration and dilution.',
        calculation: 'Acid consumed (mol)=C_HClV_HCl−C_NaOHV_NaOH, with volumes in litres and blank correction as required. Report neutralizing capacity per tablet or per gram.',
        precautions: 'Allow gas-forming tablets to react fully before titration; avoid sample loss during effervescence; use blank correction and do not assume one active ingredient unless label/method specifies it.'
      },
      {
        title: 'Oxalic acid by titration with KMnO₄',
        principle: 'In acidic medium permanganate oxidizes oxalate: 2MnO₄⁻+5C₂O₄²⁻+16H⁺→2Mn²⁺+10CO₂+8H₂O. Permanganate is self-indicating at a faint persistent pink endpoint.',
        apparatus: 'Burette, pipette, conical flask, approved dilute acid medium, standardized KMnO₄ and a temperature-controlled water bath if specified.',
        procedure: 'Pipette a measured oxalic-acid aliquot, add the prescribed acid, warm only as directed by the method, then titrate with standardized KMnO₄ while swirling to a faint pink endpoint persisting for the stipulated interval.',
        observation: 'Record aliquot, KMnO₄ molarity/normality, temperature condition, titre and endpoint persistence.',
        calculation: 'At equivalence, n(oxalic acid)=5/2×n(MnO₄⁻). Calculate concentration from standardized titre and the measured aliquot.',
        precautions: 'Use only the specified acid and controlled warming; do not substitute hydrochloric acid; avoid overheating and endpoint overshoot; handle oxidizer with eye protection.'
      }
    ]
  },
  {
    roman: 'IV',
    title: 'Estimation of Inorganic Salts and Hydrated Water',
    locator: 'PDF p. 14, Practical Unit IV',
    experiments: [
      {
        title: 'Sodium carbonate and sodium hydrogen carbonate in a mixture',
        principle: 'A two-indicator acid titration separates carbonate conversion to bicarbonate from total neutralization. At the first endpoint n(CO₃²⁻)=N_acid V_P; at the total endpoint N_acid V_T=2n(CO₃²⁻)+n(HCO₃⁻).',
        apparatus: 'Burette, pipette, volumetric flask, conical flask, standardized acid and the two indicators prescribed by the laboratory method.',
        procedure: 'Dissolve a measured mixture sample and make to volume. Titrate an aliquot to the first indicator endpoint and record V_P; continue or titrate a fresh aliquot to the total endpoint and record V_T, following the manual’s endpoint protocol.',
        observation: 'Record sample mass, aliquot/dilution, acid normality, first endpoint titre V_P, total endpoint titre V_T and indicator colours.',
        calculation: 'For acid volume in litres: n(Na₂CO₃)=N V_P; n(NaHCO₃)=N(V_T−2V_P). Convert to mass using molar masses and scale to the original sample.',
        precautions: 'Use the prescribed endpoint sequence and standardized acid; avoid prolonged exposure of alkaline mixture to air; check whether the method reports mass or percentage.'
      },
      {
        title: 'Calcium in chalk as calcium oxalate by permanganometry',
        principle: 'Calcium is separated as calcium oxalate. Under the prescribed acidic titration conditions, oxalate is oxidized by permanganate; 2MnO₄⁻:5C₂O₄²⁻ and one mole oxalate corresponds to one mole calcium in the precipitate.',
        apparatus: 'Analytical balance, beakers, filter apparatus, volumetric glassware, burette, approved acid and standardized KMnO₄.',
        procedure: 'Weigh and dissolve a representative chalk portion using the supervised method; precipitate calcium oxalate under prescribed conditions, digest and filter/wash the precipitate. Dissolve it as specified and titrate oxalate with standardized permanganate.',
        observation: 'Record chalk mass, aliquot, precipitate treatment, KMnO₄ concentration and titre; note any blank or recovery correction.',
        calculation: 'n(Ca)=n(oxalate)=5/2×n(MnO₄⁻). Calcium mass=n(Ca)×40.078 g mol⁻¹; divide by original chalk mass for mass fraction.',
        precautions: 'Follow instructor-approved precipitation and acidification steps; avoid losing precipitate during transfer; collect metal-containing filtrates as instructed.'
      },
      {
        title: 'Water of crystallization in Mohr’s salt by KMnO₄',
        principle: 'Acidified permanganate titrates Fe²⁺ in Mohr’s salt: MnO₄⁻+5Fe²⁺+8H⁺→Mn²⁺+5Fe³⁺+4H₂O. One mole Mohr’s salt contains one mole Fe²⁺; mass difference can estimate waters of crystallization.',
        apparatus: 'Analytical balance, volumetric flask, pipette, burette, conical flask, standardized KMnO₄ and the prescribed dilute acid.',
        procedure: 'Weigh a known sample, dissolve and dilute to a known volume promptly. Pipette an aliquot, acidify as prescribed and titrate with standardized KMnO₄ to a faint persistent pink endpoint. Use the aliquot factor to obtain moles of salt.',
        observation: 'Record sample mass, solution volume, aliquot, KMnO₄ concentration and titre; note any blank or sample oxidation.',
        calculation: 'n(Fe²⁺)=5n(MnO₄⁻), hence n(salt)=n(Fe²⁺). Let M₀ be anhydrous salt molar mass; x=[m_sample/n(salt)−M₀]/18.015 for FeSO₄·(NH₄)₂SO₄·xH₂O, after scaling aliquot to total sample.',
        precautions: 'Prepare and titrate the Fe²⁺ solution promptly to limit air oxidation; use only the specified acid; ensure aliquot scaling and formula mass basis are consistent.'
      }
    ]
  }
];

const practicalHindi = {
  'Estimation of hardness of water by EDTA': {
    principle: 'उपयुक्त pH पर EDTA, Ca²⁺ और Mg²⁺ के साथ लगभग 1:1 संकुल बनाता है; सूचक endpoint बताता है। कुल कठोरता को CaCO₃ समतुल्य में व्यक्त करें।',
    apparatus: 'ब्यूरेट, पिपेट, शंक्वाकार फ्लास्क, आयतनमापी फ्लास्क, मापक सिलिंडर, निर्धारित buffer और सूचक।',
    procedure: 'मानकीकृत EDTA से भरी ब्यूरेट में नमूने का मापा aliquot लें, निर्धारित buffer और सूचक मिलाएँ, फिर घुमाते हुए endpoint तक अनुमापन करें। सहमतिपूर्ण पठन दोहराएँ।',
    observation: 'नमूना आयतन, EDTA मोलरता, प्रारम्भिक/अन्तिम ब्यूरेट पठन, समवर्ती titre और endpoint का रंग लिखें।',
    calculation: 'mg L⁻¹ as CaCO₃ = V_EDTA(mL)×M_EDTA×100.09×1000/V_sample(mL)। तनुकरण गुणक भी लगाएँ।',
    precautions: 'निर्धारित pH और ताजा सूचक रखें; काँच-पात्र को उसी घोल से धोएँ; endpoint आगे न जाने दें और धातु/EDTA अपशिष्ट निर्देशानुसार रखें।',
    viva: 'कठोरता का मुख्य कारण कौन-से आयन हैं? EDTA और धातु आयन का अनुपात क्या है?'
  },
  'Determination of chemical oxygen demand (COD)': {
    principle: 'COD निर्धारित पाचन विधि में रासायनिक रूप से ऑक्सीकरण योग्य पदार्थ की ऑक्सीजन-समतुल्य मात्रा का अनुमान है। blank और नमूने की समानांतर जाँच की जाती है।',
    apparatus: 'स्वीकृत reflux पाचन उपकरण, heating block, निर्धारित अभिकर्मक, पिपेट, ब्यूरेट, फ्यूम हुड और splash protection।',
    procedure: 'संस्था की मान्य closed-reflux या स्वीकृत विधि ही अपनाएँ। blank और नमूना तैयार करके केवल पूर्व-मापे अभिकर्मक प्रशिक्षक की देखरेख में फ्यूम हुड में डालें; निर्धारित पाचन के बाद ठंडा करके शेष oxidant मापें।',
    observation: 'नमूना/blank आयतन, पाचन समय/ताप, मानकीकरण, नमूना एवं blank titre तथा तनुकरण लिखें।',
    calculation: 'मानक अनुमापन रूप: COD (mg O₂ L⁻¹)=(V_blank−V_sample)×N×8000/V_aliquot(mL); विधि के सुधार और तनुकरण लगाएँ।',
    precautions: 'डाइक्रोमेट और प्रबल अम्ल केवल प्रशिक्षित कर्मी PPE, फ्यूम हुड और निर्धारित खतरनाक-अपशिष्ट पात्र के साथ संभालें। अभिकर्मक बनाने की विधि अनुमान से न अपनाएँ।',
    viva: 'COD किसका अनुमान है? blank क्यों चलाते हैं? COD रसायनों के लिए कौन-से नियंत्रण आवश्यक हैं?'
  },
  'Determination of biological oxygen demand (BOD)': {
    principle: 'BOD₅, निर्धारित पाँच-दिवसीय incubation में जैविक ऑक्सीकरण से खर्च हुई घुलित ऑक्सीजन का अनुमान है। तनुकृत नमूने का प्रारम्भिक और अन्तिम DO मापते हैं।',
    apparatus: 'कैलिब्रेटेड DO मीटर अथवा स्वीकृत titration set, BOD बोतलें, 20±1 °C incubator, dilution water और आवश्यक seed control।',
    procedure: 'निर्धारित विधि से नमूने का उपयुक्त तनुकरण करें और बिना हवा के बुलबुले बोतल भरें। प्रारम्भिक DO मापें; सीलबन्द बोतल अँधेरे में पाँच दिन 20±1 °C पर रखें; फिर अन्तिम DO मापें। आवश्यक controls भी चलाएँ।',
    observation: 'तनुकरण अंश P, D₁, D₂, blank/control, incubation तापमान और seed correction लिखें।',
    calculation: 'seed correction न हो तो BOD₅=(D₁−D₂)/P mg L⁻¹। seed correction हो तो विधि के अनुसार seed oxygen uptake घटाएँ।',
    precautions: 'बुलबुले और ताप-परिवर्तन से बचें; incubation में बोतल न खोलें; जैविक नमूना निर्देशानुसार निष्क्रिय कर निपटाएँ।',
    viva: 'BOD में incubation कितने दिन और किस ताप पर होता है? dilution factor परिणाम को कैसे प्रभावित करता है?'
  },
  'Estimation of ferrous and ferric ions by dichromate method': {
    principle: 'अम्लीय माध्यम में डाइक्रोमेट Fe²⁺ को Fe³⁺ में ऑक्सीकारित करता है। Fe²⁺ का प्रत्यक्ष मान लें; कुल Fe के लिए स्वीकृत विधि से Fe³⁺ घटाकर Fe²⁺ बनाएँ और दोनों का अन्तर निकालें।',
    apparatus: 'ब्यूरेट, पिपेट, आयतनमापी फ्लास्क, शंक्वाकार फ्लास्क, तुला, निर्धारित अम्ल और सूचक।',
    procedure: 'नमूना स्वीकृत विधि से तैयार करें। मानकीकृत डाइक्रोमेट से Fe²⁺ का aliquot अनुमापित करें। कुल Fe के लिए अलग aliquot को अनुमोदित विधि से reduce कर अनुमापन करें; अन्तर से Fe³⁺ निकालें।',
    observation: 'aliquot, डाइक्रोमेट normality, Fe²⁺ titre, कुल Fe titre, तनुकरण और reduction चरण लिखें।',
    calculation: 'Fe (mg)=V_dichromate(mL)×N×55.845; aliquot और dilution सुधार लगाएँ। Fe³⁺=कुल Fe−Fe²⁺।',
    precautions: 'डाइक्रोमेट विषैला प्रबल oxidizer है; PPE और अलग अपशिष्ट पात्र अपनाएँ। निर्धारित अम्लीय दशा और reduction प्रक्रिया ही रखें।',
    viva: 'डाइक्रोमेट किस oxidation परिवर्तन को मापता है? Fe³⁺ प्रत्यक्ष या अन्तर से कैसे ज्ञात किया जाता है?'
  },
  'Estimation of copper using thiosulphate': {
    principle: 'Iodide, Cu²⁺ को CuI में बदलते हुए I₂ मुक्त करता है। मुक्त आयोडीन को thiosulphate से अनुमापित किया जाता है; अभिक्रियाओं से n(Cu²⁺)=2n(S₂O₃²⁻)।',
    apparatus: 'ब्यूरेट, पिपेट, शंक्वाकार फ्लास्क, आयतनमापी फ्लास्क, मानकीकृत thiosulphate और endpoint के पास मिलाया जाने वाला starch।',
    procedure: 'नमूने का मापा aliquot लें, विधि के अनुसार iodide मिलाएँ और निकले आयोडीन को मानकीकृत thiosulphate से अनुमापित करें। रंग हल्का होने पर starch डालें और नीला रंग समाप्त होने तक बूंद-बूंद titrate करें।',
    observation: 'नमूना aliquot, thiosulphate concentration, titre, आवश्यक blank और endpoint के रंग-परिवर्तन लिखें।',
    calculation: 'n(Cu²⁺)=2n(S₂O₃²⁻)। Cu (mg)=2×M_thio×V_thio(mL)×63.546; aliquot तथा dilution सुधार लगाएँ।',
    precautions: 'आयोडीन घोल को तीव्र प्रकाश से बचाकर शीघ्र titrate करें; starch endpoint के निकट डालें; ताँबा-युक्त अपशिष्ट अलग रखें।',
    viva: 'Starch किस रंग का complex बनाता है? Cu²⁺ और thiosulphate के molar अनुपात का आधार बताइए।'
  },
  'Acetic acid in commercial vinegar using NaOH': {
    principle: 'Acetic acid और NaOH का neutralization अनुपात 1:1 है: CH₃COOH+OH⁻→CH₃COO⁻+H₂O। सूचक endpoint बताता है।',
    apparatus: 'ब्यूरेट, आयतनमापी पिपेट और फ्लास्क, शंक्वाकार फ्लास्क, मानकीकृत NaOH और निर्धारित सूचक।',
    procedure: 'निर्देशानुसार vinegar aliquot तनुकृत करें। मापा भाग फ्लास्क में लेकर सूचक डालें और मानकीकृत NaOH से स्थायी endpoint तक अनुमापन करें; concordant titre लें।',
    observation: 'मूल नमूना आयतन, तनुकरण, aliquot, NaOH concentration, सूचक और ब्यूरेट पठन लिखें।',
    calculation: 'C_acid=C_NaOH×V_NaOH/V_acid; तनुकरण गुणक लगाएँ। g L⁻¹=C_acid×60.052 g mol⁻¹।',
    precautions: 'ताजा मानकीकृत NaOH लें और CO₂ से बचाएँ; ब्यूरेट सही घोल से rinse करें; वही endpoint अपनाएँ जो प्रयोगशाला पुस्तिका में है।',
    viva: 'Acetic acid और NaOH का stoichiometric अनुपात क्या है? मानकीकरण क्यों जरूरी है?'
  },
  'Alkali content of an antacid tablet using HCl': {
    principle: 'मापा हुआ अतिरिक्त HCl, antacid के क्षारीय घटकों से अभिक्रिया करता है। बचा HCl मानकीकृत alkali से back-titrate करते हैं; खर्च अम्ल neutralizing capacity बताता है।',
    apparatus: 'तुला, ओखली, ब्यूरेट, पिपेट, आयतनमापी फ्लास्क, मानकीकृत HCl/NaOH और निर्धारित सूचक।',
    procedure: 'गोली का मापा भाग पीसकर विधि अनुसार फैलाएँ। मापा अतिरिक्त HCl डालें और निर्धारित समय अभिक्रिया दें; फिर बिना अभिक्रिया वाले अम्ल को मानकीकृत NaOH से back-titrate करें। blank भी चलाएँ।',
    observation: 'गोली द्रव्यमान, HCl आयतन/concentration, blank और नमूना back-titre, NaOH concentration तथा तनुकरण लिखें।',
    calculation: 'खर्च अम्ल (mol)=C_HClV_HCl−C_NaOHV_NaOH; आयतन litre में और blank सुधार सहित लें। परिणाम प्रति गोली या प्रति gram दें।',
    precautions: 'झाग/गैस बनने वाली गोली को endpoint से पहले पूरी तरह अभिक्रिया करने दें; नमूना न खोएँ; blank सुधार करें और सक्रिय घटक का अनुमान न लगाएँ।',
    viva: 'Back titration क्यों अपनाते हैं? Blank correction किस प्रभाव को हटाता है?'
  },
  'Oxalic acid by titration with KMnO₄': {
    principle: 'अम्लीय माध्यम में permanganate oxalate को ऑक्सीकारित करता है: 2MnO₄⁻+5C₂O₄²⁻+16H⁺→2Mn²⁺+10CO₂+8H₂O। KMnO₄ स्वयं सूचक है।',
    apparatus: 'ब्यूरेट, पिपेट, शंक्वाकार फ्लास्क, निर्धारित अम्ल, मानकीकृत KMnO₄ और जरूरत पर water bath।',
    procedure: 'मापा oxalic acid aliquot लें, निर्धारित अम्ल डालें और विधि के अनुसार गर्म करें। घुमाते हुए KMnO₄ से हल्के स्थायी गुलाबी endpoint तक titrate करें।',
    observation: 'aliquot, KMnO₄ molarity/normality, ताप की दशा, titre और endpoint का स्थायित्व लिखें।',
    calculation: 'समतुल्यता पर n(oxalic acid)=5/2×n(MnO₄⁻)। मानकीकृत titre और aliquot से concentration निकालें।',
    precautions: 'केवल निर्धारित अम्ल और नियंत्रित ताप अपनाएँ; hydrochloric acid से प्रतिस्थापन न करें; oxidizer के साथ आँखों की सुरक्षा रखें।',
    viva: 'KMnO₄ को self-indicator क्यों कहते हैं? अम्लीय माध्यम की भूमिका क्या है?'
  },
  'Sodium carbonate and sodium hydrogen carbonate in a mixture': {
    principle: 'दो endpoint वाली अम्ल-अनुमापन विधि carbonate को bicarbonate में बदलने और फिर कुल neutralization को अलग करती है। पहले endpoint पर n(CO₃²⁻)=N V_P; कुल endpoint पर N V_T=2n(CO₃²⁻)+n(HCO₃⁻)।',
    apparatus: 'ब्यूरेट, पिपेट, आयतनमापी फ्लास्क, शंक्वाकार फ्लास्क, मानकीकृत अम्ल और विधि में दिए दोनों सूचक।',
    procedure: 'मिश्रण का मापा नमूना घोलकर आयतन तक बनाएँ। aliquot को पहले सूचक endpoint तक titrate कर V_P लिखें; विधि अनुसार आगे या नए aliquot से कुल endpoint तक जाएँ और V_T लिखें।',
    observation: 'नमूना द्रव्यमान, aliquot/तनुकरण, अम्ल normality, V_P, V_T और सूचक के रंग लिखें।',
    calculation: 'आयतन litre में: n(Na₂CO₃)=N V_P; n(NaHCO₃)=N(V_T−2V_P)। molar mass से द्रव्यमान और मूल नमूने का अनुपात निकालें।',
    precautions: 'निर्धारित endpoint क्रम और मानकीकृत अम्ल अपनाएँ; क्षारीय मिश्रण को हवा में न छोड़ें; बताएं परिणाम द्रव्यमान है या प्रतिशत।',
    viva: 'पहला और कुल endpoint किन carbonate species को अलग करते हैं? दो सूचकों की आवश्यकता क्यों है?'
  },
  'Calcium in chalk as calcium oxalate by permanganometry': {
    principle: 'Calcium को calcium oxalate के रूप में अलग किया जाता है। अम्लीय अनुमापन में oxalate का permanganate से oxidation होता है; एक mole precipitate oxalate में एक mole calcium होता है।',
    apparatus: 'विश्लेषणात्मक तुला, बीकर, filtration उपकरण, आयतनमापी काँच-पात्र, ब्यूरेट, निर्धारित अम्ल और मानकीकृत KMnO₄।',
    procedure: 'चाक का प्रतिनिधि भाग तौलकर प्रशिक्षक-विधि से घोलें। निर्धारित दशा में calcium oxalate अवक्षेपित कर digest, filter और wash करें। विधि अनुसार घोलकर oxalate को KMnO₄ से titrate करें।',
    observation: 'चाक द्रव्यमान, aliquot, अवक्षेप उपचार, KMnO₄ concentration और titre तथा blank/recovery correction लिखें।',
    calculation: 'n(Ca)=n(oxalate)=5/2×n(MnO₄⁻)। Calcium mass=n(Ca)×40.078 g mol⁻¹; मूल चाक द्रव्यमान से mass fraction निकालें।',
    precautions: 'अवक्षेपण और acidification प्रशिक्षक की विधि से करें; स्थानांतरण में अवक्षेप न खोएँ; धातु-युक्त filtrate निर्देशानुसार जमा करें।',
    viva: 'Oxalate का permanganate के साथ अनुपात क्या है? चाक से calcium को पहले किस रूप में अलग करते हैं?'
  },
  'Water of crystallization in Mohr’s salt by KMnO₄': {
    principle: 'अम्लीय permanganate, Mohr’s salt के Fe²⁺ को oxidize करता है। एक mole Mohr’s salt में एक mole Fe²⁺ है; नमूना द्रव्यमान से जल-क्रिस्टलीकरण निकाला जा सकता है।',
    apparatus: 'विश्लेषणात्मक तुला, आयतनमापी फ्लास्क, पिपेट, ब्यूरेट, शंक्वाकार फ्लास्क, मानकीकृत KMnO₄ और निर्धारित dilute acid।',
    procedure: 'मापा नमूना तौलकर ज्ञात आयतन में शीघ्र घोलें। aliquot लेकर निर्धारित अम्ल डालें और हल्के स्थायी गुलाबी endpoint तक KMnO₄ से titrate करें। aliquot factor से पूरे नमूने के moles निकालें।',
    observation: 'नमूना द्रव्यमान, कुल आयतन, aliquot, KMnO₄ concentration, titre और oxidation/blank टिप्पणी लिखें।',
    calculation: 'n(Fe²⁺)=5n(MnO₄⁻), और n(salt)=n(Fe²⁺)। x=[m_sample/n(salt)−M₀]/18.015 से FeSO₄·(NH₄)₂SO₄·xH₂O में x निकालें।',
    precautions: 'Fe²⁺ का वायु द्वारा oxidation घटाने के लिए घोल शीघ्र तैयार और titrate करें; निर्धारित अम्ल लें; aliquot और molar-mass आधार जाँचें।',
    viva: 'Mohr’s salt में प्रत्येक formula unit कितने Fe²⁺ देता है? titre से hydration number तक कैसे पहुँचते हैं?'
  }
};

function theoryContent(unit) {
  const hindi = theoryHindi[unit.roman];
  const dual = (english, translated) => `${english} / ${translated}`;
  const blocks = [
    { type: 'callout', tone: 'green', title: 'Verified syllabus scope / सत्यापित पाठ्यक्रम सीमा', text: `Official topics transcribed from ${unit.locator}. The first page also assigns an introduction to Indian ancient chemistry and Indian chemists to continuous internal evaluation (CIE); it is not counted as an additional numbered unit. / आधिकारिक विषय ${unit.locator} से लिए गए हैं। PDF में भारतीय प्राचीन रसायन और भारतीय रसायनज्ञों का परिचय CIE में भी दिया है; इसे अतिरिक्त क्रमांकित इकाई नहीं माना गया है।` },
    { type: 'heading', text: '1. Learning goals / अध्ययन लक्ष्य' },
    { type: 'text', text: dual(`Study the official scope: ${unit.topics}`, `आधिकारिक पाठ्य-विषय: ${hindi.topics}`) },
    { type: 'heading', text: '2. Core concepts and definitions / मूल अवधारणाएँ और परिभाषाएँ' },
    { type: 'text', text: dual(unit.concept, hindi.concept) },
    { type: 'example', title: 'Key definitions / मुख्य परिभाषाएँ', text: dual(unit.definitions, hindi.definitions) },
    { type: 'heading', text: '3. Important formulae / महत्वपूर्ण सूत्र' },
    ...unit.formulas.map(([label, latex]) => ({ type: 'formula', label, latex })),
    { type: 'heading', text: '4. Reasoning or mechanism / तर्क अथवा क्रियाविधि' },
    { type: 'example', title: 'Stepwise explanation / चरणबद्ध व्याख्या', text: dual(unit.derivation, hindi.derivation) },
    { type: 'heading', text: '5. Solved example / हल किया उदाहरण' },
    { type: 'example', title: 'Worked example with checks / जाँच सहित हल', text: dual(unit.example, hindi.example) },
    { type: 'diagram', title: unit.diagram[0], text: dual(unit.diagram[1], hindi.diagram) },
    { type: 'heading', text: '6. Short-answer practice / लघु उत्तरीय अभ्यास' },
    { type: 'text', text: dual(unit.short, hindi.short) },
    { type: 'heading', text: '7. Long-answer practice / दीर्घ उत्तरीय अभ्यास' },
    { type: 'text', text: dual(unit.long, hindi.long) },
    { type: 'heading', text: '8. Original MCQ practice bank — not PYQs / मौलिक MCQ अभ्यास — पूर्व प्रश्नपत्र नहीं' },
    { type: 'text', text: 'The note-filtered practice test contains newly authored questions with answer explanations. No previous-year question is claimed or imported without an original university paper. / अध्याय की अभ्यास-परीक्षा में उत्तर-व्याख्या सहित नए प्रश्न हैं। मूल विश्वविद्यालय प्रश्नपत्र के बिना कोई प्रश्न पूर्व-वर्षीय नहीं बताया गया है।' },
    { type: 'summary', title: 'Revision summary / पुनरावृत्ति सार', text: dual(unit.revision, hindi.revision) },
    { type: 'callout', tone: 'green', title: 'Source / स्रोत', text: `Maa Shakumbhari University, Under-Graduation in Chemistry (2022-23), Semester I, Fundamentals of Chemistry, ${unit.locator}. Practice questions are original. / माँ शाकुम्भरी विश्वविद्यालय, Under-Graduation in Chemistry (2022-23), Semester I, Fundamentals of Chemistry, ${unit.locator}। अभ्यास प्रश्न मौलिक हैं।` }
  ];
  return blocks;
}

function practicalContent(practicalUnit) {
  const dual = (english, translated) => `${english} / ${translated}`;
  const unitTitleHindi = {
    'Water Quality Analysis': 'जल गुणवत्ता विश्लेषण',
    'Estimation of Metal Ions': 'धातु आयनों का आकलन',
    'Estimation of Acids and Alkali Contents': 'अम्ल और क्षार की मात्रा का आकलन',
    'Estimation of Inorganic Salts and Hydrated Water': 'अकार्बनिक लवण और जलयोजन जल का आकलन'
  }[practicalUnit.title];
  const blocks = [
    { type: 'callout', tone: 'red', title: 'Laboratory safety / प्रयोगशाला सुरक्षा', text: 'Follow the instructor-approved laboratory manual, risk assessment, PPE and local waste procedures. Use supplied standardized solutions; do not prepare hazardous reagents from these notes. Strong acids, oxidizers, dichromate and biological samples require designated controls and disposal. / शिक्षक-अनुमोदित प्रयोगशाला पुस्तिका, जोखिम आकलन, PPE और स्थानीय अपशिष्ट नियम अपनाएँ। मानकीकृत घोल प्रयोग करें; यहाँ से खतरनाक अभिकर्मक न बनाएँ। प्रबल अम्ल, ऑक्सीकारक, डाइक्रोमेट और जैविक नमूनों के लिए विशेष नियंत्रण/निपटान आवश्यक है।' },
    { type: 'heading', text: 'Official practical scope / आधिकारिक प्रायोगिक पाठ्य-विषय' },
    { type: 'text', text: dual(
      `The official practical paper lists ${practicalUnit.experiments.map((experiment) => experiment.title).join('; ')}.`,
      `आधिकारिक प्रायोगिक पत्र में ${unitTitleHindi} के अंतर्गत ${practicalUnit.experiments.length} प्रयोग सूचीबद्ध हैं।`
    ) },
    { type: 'diagram', title: `${practicalUnit.title} apparatus workflow`, text: 'Sample → measured aliquot → prescribed reaction or titration → endpoint/reading → calculation and reported result. / नमूना → मापा aliquot → निर्धारित अभिक्रिया/अनुमापन → endpoint/पठन → गणना और परिणाम।' }
  ];
  for (const [index, experiment] of practicalUnit.experiments.entries()) {
    const hindi = practicalHindi[experiment.title];
    if (!hindi) throw new Error(`Missing Hindi practical content for ${experiment.title}.`);
    blocks.push(
      { type: 'heading', text: `${index + 1}. ${experiment.title} / ${hindi.title || `प्रयोग ${index + 1}`}` },
      { type: 'text', text: dual(`Principle: ${experiment.principle}`, `सिद्धान्त: ${hindi.principle}`) },
      { type: 'text', text: dual(`Apparatus: ${experiment.apparatus}`, `उपकरण: ${hindi.apparatus}`) },
      { type: 'example', title: 'Procedure / कार्यविधि', text: dual(experiment.procedure, hindi.procedure) },
      { type: 'text', text: dual(`Observation record: ${experiment.observation}`, `प्रेक्षण अभिलेख: ${hindi.observation}`) },
      { type: 'formula', label: 'Calculation / गणना', latex: experiment.calculationLatex || '\\text{Use the stated stoichiometry, standardized titre, aliquot and dilution factor}' },
      { type: 'text', text: dual(`Calculation method: ${experiment.calculation}`, `गणना विधि: ${hindi.calculation}`) },
      { type: 'callout', tone: 'green', title: 'Precautions / सावधानियाँ', text: dual(experiment.precautions, hindi.precautions) },
      { type: 'text', text: dual(
        `Viva: ${experiment.viva || 'State the principle, endpoint, stoichiometric ratio, source of uncertainty and one safety control for this method.'}`,
        `मौखिकी: ${hindi.viva}`
      ) }
    );
  }
  blocks.push({ type: 'summary', title: 'Practical record checklist / प्रायोगिक अभिलेख सूची', text: 'Write aim, principle, apparatus, reagent standardization, raw readings, endpoint, balanced reaction, sample calculation, units, result with significant figures, errors and safety/waste notes. / उद्देश्य, सिद्धान्त, उपकरण, अभिकर्मक मानकीकरण, मूल पठन, endpoint, संतुलित अभिक्रिया, नमूना गणना, इकाइयाँ, सार्थक अंकों सहित परिणाम, त्रुटियाँ तथा सुरक्षा/अपशिष्ट टिप्पणी लिखें।' });
  blocks.push({ type: 'callout', tone: 'green', title: 'Source / स्रोत', text: `Maa Shakumbhari University, Under-Graduation in Chemistry (2022-23), Semester I, Quantitative Analysis, ${practicalUnit.locator}. Theory notes remain under the separate B020101T paper. / माँ शाकुम्भरी विश्वविद्यालय, Under-Graduation in Chemistry (2022-23), Semester I, Quantitative Analysis, ${practicalUnit.locator}। सैद्धान्तिक नोट अलग B020101T पत्र में हैं।` });
  return blocks;
}

export function seedChemistrySemesterOne(db, courseId) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const subject = db.prepare(`SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name='Chemistry'`).get(courseId);
    if (!subject) throw new Error('Missing existing B.Sc. Semester 1 Chemistry subject.');

    const reviewerId = db.prepare("SELECT id FROM users WHERE role='admin' ORDER BY id LIMIT 1").get()?.id ?? null;
    db.prepare(`INSERT OR IGNORE INTO syllabus_sources(university_id,document_title,source_url,source_page_url,
      academic_session,source_status,source_notes,reviewed_by,reviewed_at)
      VALUES((SELECT university_id FROM courses WHERE id=?),?,?,?,?, 'content_reviewed',?,?,CURRENT_TIMESTAMP)`)
      .run(courseId, sourceTitle, sourceUrl, sourcePageUrl, session,
        'Verified against the university PDF cover (PDF p. 1), B.Sc. Chemistry semester-wise paper table (PDF p. 2), Semester I Fundamentals of Chemistry theory outline (PDF pp. 10-12), and Quantitative Analysis practical outline (PDF p. 14). The PDF is for 2022-23 and identifies B020101T (4 credits) and B020102P (2 credits). Practice MCQs are authored; no PYQ is claimed without an original examination paper.',
        reviewerId);
    const source = db.prepare('SELECT id FROM syllabus_sources WHERE source_url=?').get(sourceUrl);
    if (!source) throw new Error('Could not register the verified Chemistry syllabus source.');

    const paperForCode = db.prepare('SELECT id,paper_title,paper_type,verification_status FROM syllabus_papers WHERE subject_id=? AND paper_code=? ORDER BY id LIMIT 1');
    let theoryPaper = paperForCode.get(subject.id, 'B020101T');
    if (!theoryPaper) {
      const placeholder = db.prepare(`SELECT id FROM syllabus_papers WHERE subject_id=? AND paper_title IS NULL
        AND paper_code IS NULL AND verification_status='pending' ORDER BY id LIMIT 1`).get(subject.id);
      if (placeholder) {
        db.prepare(`UPDATE syllabus_papers SET source_id=?,academic_session=?,paper_title=?,paper_code=?,
          paper_type='theory',verification_status='verified',source_locator='PDF pp. 2, 10-12',
          verification_notes=?,verified_by=?,verified_at=CURRENT_TIMESTAMP,updated_at=CURRENT_TIMESTAMP
          WHERE id=? AND paper_title IS NULL AND paper_code IS NULL AND verification_status='pending'`)
          .run(source.id, session, 'Fundamentals of Chemistry', 'B020101T',
            'Verified from the University semester-wise B.Sc. Chemistry paper table (PDF p. 2) and matching Semester I course outline (PDF pp. 10-12). The paper table lists Theory and 4 credits. Unit headings are transcribed from the official course outline. Original examination papers were not found; authored questions are practice, not PYQs.',
            reviewerId, placeholder.id);
        theoryPaper = paperForCode.get(subject.id, 'B020101T');
      } else {
        const inserted = db.prepare(`INSERT INTO syllabus_papers(subject_id,source_id,academic_session,paper_title,paper_code,
          paper_type,verification_status,source_locator,verification_notes,verified_by,verified_at)
          VALUES(?,?,?,'Fundamentals of Chemistry','B020101T','theory','verified','PDF pp. 2, 10-12',?,?,CURRENT_TIMESTAMP)`)
          .run(subject.id, source.id, session,
            'Verified from the University semester-wise B.Sc. Chemistry paper table (PDF p. 2) and matching Semester I course outline (PDF pp. 10-12). The paper table lists Theory and 4 credits. Unit headings are transcribed from the official course outline. Original examination papers were not found; authored questions are practice, not PYQs.',
            reviewerId);
        theoryPaper = { id: inserted.lastInsertRowid };
      }
    } else if (theoryPaper.paper_title !== 'Fundamentals of Chemistry' ||
      theoryPaper.paper_type !== 'theory' || theoryPaper.verification_status !== 'verified') {
      throw new Error('A conflicting B020101T Chemistry paper record exists; refusing to overwrite it.');
    }

    let practicalPaper = paperForCode.get(subject.id, 'B020102P');
    if (!practicalPaper) {
      const inserted = db.prepare(`INSERT INTO syllabus_papers(subject_id,source_id,academic_session,paper_title,paper_code,
        paper_type,verification_status,source_locator,verification_notes,verified_by,verified_at)
        VALUES(?,?,?,'Quantitative Analysis','B020102P','practical','verified','PDF pp. 2, 14',?,?,CURRENT_TIMESTAMP)`)
        .run(subject.id, source.id, session,
          'Verified from the University semester-wise B.Sc. Chemistry paper table (PDF p. 2) and Semester I practical outline (PDF p. 14). The paper table lists Practical and 2 credits. Practical notes follow the listed experiment groups; detailed concentrations and operational conditions must follow the institution’s laboratory manual.',
          reviewerId);
      practicalPaper = { id: inserted.lastInsertRowid };
    } else if (practicalPaper.paper_title !== 'Quantitative Analysis' ||
      practicalPaper.paper_type !== 'practical' || practicalPaper.verification_status !== 'verified') {
      throw new Error('A conflicting B020102P Chemistry paper record exists; refusing to overwrite it.');
    }

    const upsertUnit = db.prepare(`INSERT INTO syllabus_units(paper_id,title,position,coverage_status,source_locator)
      SELECT ?,?,?, 'covered',? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_units WHERE paper_id=? AND title=?
      )`);
    const getUnit = db.prepare('SELECT id FROM syllabus_units WHERE paper_id=? AND title=? ORDER BY id LIMIT 1');
    const upsertSyllabusTopic = db.prepare(`INSERT INTO syllabus_topics(unit_id,title,position,coverage_status,source_locator)
      SELECT ?,?,1,'covered',? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_topics WHERE unit_id=? AND title=?
      )`);
    const getSyllabusTopic = db.prepare('SELECT id FROM syllabus_topics WHERE unit_id=? AND title=? ORDER BY id LIMIT 1');
    const getNativeUnit = db.prepare('SELECT id FROM units WHERE subject_id=? AND name=?');
    const insertNativeUnit = db.prepare('INSERT INTO units(subject_id,name,position) VALUES(?,?,?)');
    const getNativeTopic = db.prepare('SELECT id FROM topics WHERE unit_id=? AND name=? ORDER BY id LIMIT 1');
    const insertNativeTopic = db.prepare('INSERT INTO topics(unit_id,name,position) VALUES(?,?,1)');
    const getNote = db.prepare('SELECT id FROM notes WHERE topic_id=? AND title=? ORDER BY id LIMIT 1');
    const insertNote = db.prepare(`INSERT INTO notes(topic_id,title,language,content,status,syllabus_status)
      VALUES(?,?,'both',?,'published','verified')`);
    const insertResource = db.prepare(`INSERT INTO syllabus_resources(topic_id,resource_type,label,resource_url)
      SELECT ?,?,?,? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_resources WHERE topic_id=? AND resource_type=? AND resource_url=?
      )`);
    const findQuestion = db.prepare('SELECT id FROM questions WHERE note_id=? AND prompt=?');
    const insertQuestion = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
      VALUES(?,?,?,?,?,?,?)`);

    function addChapter({ paper, roman, position, title, locator, blocks, questions = [], practical = false }) {
      upsertUnit.run(paper.id, title, position, locator, paper.id, title);
      const syllabusUnit = getUnit.get(paper.id, title);
      if (!syllabusUnit) throw new Error(`Failed to add Chemistry syllabus unit: ${title}`);
      const resourceTopicTitle = `Chapter notes and practice | अध्याय नोट्स और अभ्यास`;
      upsertSyllabusTopic.run(syllabusUnit.id, resourceTopicTitle, locator, syllabusUnit.id, resourceTopicTitle);
      const syllabusTopic = getSyllabusTopic.get(syllabusUnit.id, resourceTopicTitle);
      if (!syllabusTopic) throw new Error(`Failed to add Chemistry syllabus topic for ${title}`);

      const prefix = practical ? `Practical ${roman}: ` : `Unit ${roman}: `;
      const nativeUnitName = `${prefix}${title}`;
      let nativeUnit = getNativeUnit.get(subject.id, nativeUnitName);
      if (!nativeUnit) {
        const result = insertNativeUnit.run(subject.id, nativeUnitName, practical ? 20 + position : position);
        nativeUnit = { id: result.lastInsertRowid };
      }
      const nativeTopicName = practical ? 'Practical procedure and viva | प्रयोग-विधि और मौखिकी'
        : 'Theory, worked examples and MCQ practice | सिद्धान्त, उदाहरण और MCQ अभ्यास';
      let nativeTopic = getNativeTopic.get(nativeUnit.id, nativeTopicName);
      if (!nativeTopic) {
        const result = insertNativeTopic.run(nativeUnit.id, nativeTopicName);
        nativeTopic = { id: result.lastInsertRowid };
      }
      const noteTitle = `${prefix}${title}`;
      let note = getNote.get(nativeTopic.id, noteTitle);
      if (!note) {
        const result = insertNote.run(nativeTopic.id, noteTitle, JSON.stringify(blocks));
        note = { id: result.lastInsertRowid };
      }
      insertResource.run(syllabusTopic.id, 'notes', practical ? `Practical guide: ${title}` : `Study notes: ${title}`,
        `/notes/${note.id}`, syllabusTopic.id, 'notes', `/notes/${note.id}`);
      if (!practical) {
        const practiceUrl = `/practice?subjectId=${subject.id}&noteId=${note.id}`;
        for (const [type, label] of [
          ['mcq', `Original MCQ bank: ${title}`],
          ['quiz', `Chapter practice test: ${title}`]
        ]) insertResource.run(syllabusTopic.id, type, label, practiceUrl, syllabusTopic.id, type, practiceUrl);
        for (const question of questions) {
          if (findQuestion.get(note.id, question[0])) continue;
          insertQuestion.run(subject.id, note.id, question[0], JSON.stringify(question[1]),
            question[2], question[3], 'medium');
        }
      }
      return note.id;
    }

    const theoryNoteIds = [];
    for (const [index, unit] of theoryUnits.entries()) {
      theoryNoteIds.push(addChapter({
        paper: theoryPaper,
        roman: unit.roman,
        position: index + 1,
        title: unit.title,
        locator: unit.locator,
        blocks: theoryContent(unit),
        questions: unit.questions
      }));
    }
    const practicalNoteIds = [];
    for (const [index, unit] of practicalUnits.entries()) {
      practicalNoteIds.push(addChapter({
        paper: practicalPaper,
        roman: unit.roman,
        position: index + 1,
        title: unit.title,
        locator: unit.locator,
        blocks: practicalContent(unit),
        practical: true
      }));
    }

    db.exec('COMMIT');
    return {
      subjectId: subject.id,
      theoryPaperId: theoryPaper.id,
      practicalPaperId: practicalPaper.id,
      theoryNoteIds,
      practicalNoteIds
    };
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export const chemistrySemesterOneSource = { sourceUrl, sourcePageUrl, sourceTitle, session };
export const chemistryTheoryUnits = theoryUnits.map(({ roman, title, locator }) => ({ roman, title, locator }));
export const chemistryPracticalUnits = practicalUnits.map(({ roman, title, locator, experiments }) => ({
  roman,
  title,
  locator,
  experimentTitles: experiments.map((experiment) => experiment.title)
}));
