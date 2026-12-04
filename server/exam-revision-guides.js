function bilingualBlocks(type, title, hindiTitle, english, hindi) {
  if (type === 'heading') {
    return [
      { type: 'heading', text: `${title} | ${hindiTitle}` },
      { type: 'text', text: english, language: 'en' },
      { type: 'text', text: hindi, language: 'hi' }
    ];
  }
  return [
    { type, title, text: english, language: 'en' },
    { type, title: hindiTitle, text: hindi, language: 'hi' }
  ];
}

const guides = [
  {
    subject: 'Mathematics',
    title: '2025 examination topic revision guide (provisional)',
    unit: 'Examination topic review (provisional)',
    topic: 'Mathematics topics supplied for November–December 2025',
    content: [
      { type: 'callout', tone: 'red', title: 'Source review required', text: 'The November–December 2025 question-paper file is not present in this project. This guide is based only on the topic names supplied for Study Hub. It is not a transcription of the paper: exact wording, question-length allocation, curve equations, axes of rotation, and any numerical values must be checked against the original paper before being described as verified.' },
      { type: 'heading', text: 'Very Short Questions | अति लघु उत्तरीय' },
      { type: 'heading', text: 'Limit of a sequence | अनुक्रम की सीमा' },
      { type: 'text', text: 'A sequence (aₙ) tends to L when, for every ε>0, all sufficiently late terms lie within ε of L. The limit concerns the terms as n grows; it is not the same as the sum of an infinite series. / अनुक्रम (aₙ) की सीमा L है यदि हर ε>0 के लिए पर्याप्त बड़े n पर |aₙ−L|<ε हो। अनुक्रम की सीमा और अनंत श्रेणी का योग अलग अवधारणाएँ हैं।' },
      { type: 'formula', label: 'Sequence limit / अनुक्रम सीमा', latex: 'a_n\\to L\\iff\\forall\\varepsilon>0\\;\\exists N:\\ n\\ge N\\Rightarrow|a_n-L|<\\varepsilon' },
      { type: 'heading', text: 'Vector differentiation and cross product | सदिश अवकलन और क्रॉस गुणनफल' },
      { type: 'text', text: 'Differentiate each component of a vector function. For differentiable vectors A(t) and B(t), the cross-product product rule keeps the order: the derivative of A×B is A′×B + A×B′. Since the cross product is not commutative, swapping the factors changes the sign. / सदिश फलन के प्रत्येक अवयव का अवकलन करें। A(t) और B(t) के लिए (A×B)′=A′×B+A×B′; क्रॉस गुणनफल में क्रम बदलने पर चिह्न बदलता है।' },
      { type: 'formula', label: 'Cross-product rule / क्रॉस गुणनफल नियम', latex: '\\frac{d}{dt}(\\mathbf A\\times\\mathbf B)=\\mathbf A^{\\prime}\\times\\mathbf B+\\mathbf A\\times\\mathbf B^{\\prime},\\qquad \\mathbf A\\times\\mathbf B=-\\mathbf B\\times\\mathbf A' },
      { type: 'heading', text: 'Geometric series | गुणोत्तर श्रेणी' },
      { type: 'text', text: 'For first term a and common ratio r, the finite partial sum is a(1−rⁿ)/(1−r) when r≠1. If |r|<1, the infinite series converges to a/(1−r); if |r|≥1, it does not converge (apart from the trivial zero-term series). Identify the starting index before applying the formula. / प्रथम पद a और सार्व अनुपात r हो तो r≠1 पर n पदों का योग a(1−rⁿ)/(1−r) है। |r|<1 पर अनंत योग a/(1−r) है; अन्यथा सामान्यतः अभिसरण नहीं होता।' },
      { type: 'formula', label: 'Infinite geometric sum / अनंत गुणोत्तर योग', latex: '\\sum_{n=0}^{\\infty}ar^n=\\frac{a}{1-r}\\quad\\text{when }|r|<1' },
      { type: 'heading', text: 'Double integrals | द्वि-समाकल' },
      { type: 'text', text: 'A double integral accumulates a function over a planar region R. When the integrand is 1, it gives the area of R. Choose bounds that describe the region exactly; reversing the order may require splitting the region. / द्वि-समाकल समतलीय क्षेत्र R पर फलन का संचय करता है। समाकल्य 1 होने पर यह क्षेत्रफल देता है। सीमाएँ क्षेत्र को सही तरह दर्शाएँ; क्रम बदलने पर क्षेत्र को भागों में बाँटना पड़ सकता है।' },
      { type: 'formula', label: 'Area from a double integral / द्वि-समाकल से क्षेत्रफल', latex: '\\operatorname{Area}(R)=\\iint_R1\\,dA' },
      { type: 'heading', text: 'nth derivative of cos 3x | cos 3x का nवाँ अवकलज' },
      { type: 'text', text: 'Each differentiation contributes a factor 3 and advances the cosine phase by π/2. This gives a compact expression for every non-negative integer n. / प्रत्येक अवकलन से 3 का गुणक आता है और कोण π/2 आगे बढ़ता है।' },
      { type: 'formula', label: 'Repeated derivative / बार-बार अवकलन', latex: '\\frac{d^n}{dx^n}\\cos(3x)=3^n\\cos\\!\\left(3x+\\frac{n\\pi}{2}\\right)' },
      { type: 'heading', text: 'Short-answer topics | लघु उत्तरीय विषय' },
      { type: 'heading', text: 'Maclaurin expansion of log(1+x) | log(1+x) का मैक्लॉरिन प्रसार' },
      { type: 'example', title: 'Derive the expansion step by step | चरणबद्ध प्रसार', text: 'Start with the geometric expansion 1/(1+t)=1−t+t²−t³+… for |t|<1. Integrate from 0 to x term by term inside the interval of convergence: log(1+x)=x−x²/2+x³/3−x⁴/4+… . The series converges for −1<x≤1; at x=1 it is the alternating harmonic series, while x=−1 is excluded because log(0) is undefined and the series diverges. / |t|<1 पर 1/(1+t)=1−t+t²−… को 0 से x तक समाकलित करें। इससे log(1+x)=x−x²/2+x³/3−… मिलता है। अभिसरण-सीमा −1<x≤1 है; x=1 पर एकांतर हार्मोनिक श्रेणी मिलती है, जबकि x=−1 शामिल नहीं है।' },
      { type: 'formula', label: 'Maclaurin series / मैक्लॉरिन श्रेणी', latex: '\\log(1+x)=\\sum_{n=1}^{\\infty}(-1)^{n+1}\\frac{x^n}{n}=x-\\frac{x^2}{2}+\\frac{x^3}{3}-\\cdots' },
      { type: 'heading', text: 'Cardioid tracing | कार्डियोइड का अनुरेखण' },
      { type: 'text', text: 'The exact polar equation from the paper is unavailable. For revision only, the standard illustrative cardioid r=a(1+cosθ), a>0, is symmetric about the initial line, has maximum radius 2a at θ=0, and reaches the pole at θ=π. A complete trace checks symmetry, periodicity, pole crossings, tangent behavior, and the interval traced exactly once. Replace this illustrative equation with the paper’s equation after source review. / प्रश्नपत्र का सटीक ध्रुवीय समीकरण उपलब्ध नहीं है। केवल उदाहरणार्थ r=a(1+cosθ), a>0 लें। यह प्रारम्भिक रेखा के बारे में सममित है, θ=0 पर अधिकतम त्रिज्या 2a और θ=π पर ध्रुव प्राप्त करता है। मूल प्रश्न का समीकरण मिलने पर इसी विधि से उसका अनुरेखण जाँचें।' },
      { type: 'heading', text: 'Volume of revolution of a cardioid | कार्डियोइड के घूर्णन से आयतन' },
      { type: 'text', text: 'No axis or cardioid equation is supplied, so a unique numerical volume cannot be stated. First identify the bounded region and axis from the question. For revolution about the x-axis using vertical washers, write the outer and inner radii as functions of x, split the interval wherever the boundary changes, and evaluate V=π∫(R²−r²)dx. For polar data, convert the boundary to Cartesian coordinates or derive the correct polar area element for the specified rotation; do not substitute a remembered formula without checking the geometry. / अक्ष और कार्डियोइड का समीकरण दिए बिना एक विशिष्ट संख्यात्मक आयतन तय नहीं किया जा सकता। पहले क्षेत्र और घूर्णन-अक्ष चिन्हित करें। x-अक्ष के चारों ओर ऊर्ध्वाधर वॉशर विधि में बाहरी/भीतरी त्रिज्याएँ निर्धारित कर आवश्यकतानुसार अंतराल बाँटें और V=π∫(R²−r²)dx लगाएँ।' },
      { type: 'formula', label: 'Washer method about x-axis / x-अक्ष के चारों ओर वॉशर विधि', latex: 'V=\\pi\\int_{x_0}^{x_1}\\bigl(R(x)^2-r(x)^2\\bigr)\\,dx' },
      { type: 'heading', text: 'Double points and hyperbola asymptotes | द्विबिंदु और अतिपरवलय के अनन्तस्पर्शी' },
      { type: 'text', text: 'For an implicit curve F(x,y)=0, a singular candidate occurs where F=0 and both first partial derivatives vanish; inspect the lowest-degree non-zero terms near that point to find tangent directions and classify the point. For the standard hyperbola x²/a²−y²/b²=1, set the dominant quadratic terms equal to zero to obtain its asymptotes y=±(b/a)x. If the examination curve differs, its given equation controls the result. / F(x,y)=0 वक्र पर द्विबिंदु के संभावित स्थान के लिए F=Fₓ=Fᵧ=0 जाँचें; फिर न्यूनतम घात वाले पदों से स्पर्शरेखाएँ निर्धारित करें। मानक अतिपरवलय x²/a²−y²/b²=1 के अनन्तस्पर्शी y=±(b/a)x हैं।' },
      { type: 'formula', label: 'Standard hyperbola / मानक अतिपरवलय', latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1\\quad\\Longrightarrow\\quad y=\\pm\\frac{b}{a}x\\text{ (asymptotes)}' },
      { type: 'heading', text: 'Triple integrals and area by double integration | त्रि-समाकल और द्वि-समाकल से क्षेत्रफल' },
      { type: 'text', text: 'A triple integral accumulates over a three-dimensional region. Set up one variable at a time from the region’s projections and boundary surfaces; verify the order and limits describe the solid once, with no gaps or overlap. For planar area, integrate 1 over the region. In polar coordinates dA=r dr dθ, so area is the iterated integral of r over the corresponding polar bounds. / त्रि-समाकल त्रिविमीय क्षेत्र में संचय करता है। क्षेत्र के प्रक्षेप और सीमाओं के आधार पर क्रमशः चर की सीमाएँ लिखें और जाँचें कि ठोस क्षेत्र ठीक एक बार गिना गया है। समतलीय क्षेत्रफल के लिए 1 का द्वि-समाकल लें; ध्रुवीय निर्देशांकों में dA=r dr dθ है।' },
      { type: 'formula', label: 'Volume integral and polar area / आयतन समाकल और ध्रुवीय क्षेत्रफल', latex: '\\iiint_{V}f(x,y,z)\\,dV,\\qquad \\operatorname{Area}(R)=\\iint_R1\\,dA=\\int_{\\alpha}^{\\beta}\\int_{r_1(\\theta)}^{r_2(\\theta)}r\\,dr\\,d\\theta' },
      { type: 'heading', text: 'Long-answer methods | दीर्घ उत्तरीय विधियाँ' },
      { type: 'heading', text: 'Cauchy Mean Value Theorem and continuity | कॉशी मध्यमान प्रमेय और सततता' },
      { type: 'text', text: 'Cauchy’s Mean Value Theorem requires f and g to be continuous on [a,b] and differentiable on (a,b). It guarantees some c in (a,b) such that [f(b)−f(a)]g′(c)=[g(b)−g(a)]f′(c). To apply it, state the interval and verify both hypotheses before writing the conclusion. Continuity at x=a means f(a) is defined and limₓ→ₐf(x)=f(a); check the limit and the value separately. / कॉशी मध्यमान प्रमेय के लिए f,g का [a,b] पर सतत और (a,b) पर अवकलनीय होना आवश्यक है। तब किसी c∈(a,b) पर [f(b)−f(a)]g′(c)=[g(b)−g(a)]f′(c)। सततता में फलन-मान और सीमा की समानता अलग-अलग जाँचें।' },
      { type: 'formula', label: 'Cauchy Mean Value Theorem / कॉशी मध्यमान प्रमेय', latex: '[f(b)-f(a)]g^{\\prime}(c)=[g(b)-g(a)]f^{\\prime}(c)' },
      { type: 'heading', text: 'Orthogonality of polar parabolas | ध्रुवीय परवलयों की लम्बवतता' },
      { type: 'text', text: 'The two polar equations and their intersection from the paper are not available, so no particular orthogonality claim is made. For a polar curve r(θ), a tangent-direction vector in the plane is r′eᵣ+reθ. At each common point, evaluate a tangent vector for each curve using its own parameter value; the curves meet orthogonally exactly when the dot product is zero (and both tangent vectors are non-zero). / प्रश्नपत्र के दोनों ध्रुवीय समीकरण और प्रतिच्छेद उपलब्ध नहीं हैं, इसलिए किसी विशेष लम्बवतता का दावा नहीं है। r(θ) के लिए स्पर्शरेखा-दिशा सदिश r′eᵣ+reθ है। समान बिंदु पर दोनों वक्रों के स्पर्शरेखा सदिशों का अदिश गुणनफल शून्य हो तो वे लम्बवत मिलते हैं।' },
      { type: 'formula', label: 'Polar tangent vector / ध्रुवीय स्पर्शरेखा सदिश', latex: '\\frac{d}{d\\theta}(r\\mathbf e_r)=r^{\\prime}\\mathbf e_r+r\\mathbf e_{\\theta},\\qquad \\mathbf t_1\\cdot\\mathbf t_2=0\\text{ at an orthogonal intersection}' },
      { type: 'heading', text: 'Vector integration and constant direction | सदिश समाकलन और स्थिर दिशा' },
      { type: 'text', text: 'Integrate a vector function component by component: if F(t)=P(t)i+Q(t)j+S(t)k, then an antiderivative is (∫Pdt)i+(∫Qdt)j+(∫Sdt)k+C. If a non-zero differentiable vector q(t) is intended to keep a constant direction, its derivative must be parallel to it, equivalently q×q′=0 throughout the interval. The phrase “constant direction condition” is ambiguous without the original question’s defined vector; check that definition before applying this criterion. / सदिश फलन का प्रत्येक अवयव अलग समाकलित करें। यदि अशून्य q(t) की दिशा स्थिर हो, तो q′, q के समानांतर होगा; समतुल्य शर्त q×q′=0 है। प्रश्न में किस सदिश की दिशा स्थिर है, यह मूल पाठ देखकर सुनिश्चित करें।' },
      { type: 'formula', label: 'Componentwise integration and direction condition / अवयव समाकलन और दिशा शर्त', latex: '\\int\\mathbf F(t)\\,dt=\\left(\\int P\\,dt\\right)\\mathbf i+\\left(\\int Q\\,dt\\right)\\mathbf j+\\left(\\int S\\,dt\\right)\\mathbf k+\\mathbf C,\\qquad \\mathbf q\\times\\mathbf q^{\\prime}=\\mathbf0' },
      { type: 'callout', tone: 'green', title: 'Revision checklist', text: 'Write hypotheses before theorem conclusions, preserve bounds when changing variables, distinguish a curve’s equation from a standard illustrative example, and show intermediate algebra. Compare every equation, axis, and requested answer length with the original question paper before treating this guide as exam-verified.' }
    ]
  },
  {
    subject: 'Chemistry',
    title: '2025 examination topic revision guide (provisional)',
    unit: 'Examination topic review (provisional)',
    topic: 'Chemistry topics supplied for November–December 2025',
    content: [
      { type: 'callout', tone: 'red', title: 'Source review required', text: 'The November–December 2025 Chemistry question-paper file and a Semester 1 Chemistry syllabus outline are not present in this project. This bilingual revision guide is based only on the topic names supplied for Study Hub. It is not a paper transcription; check question wording, specified structures, examples, and requested detail against the original before marking it verified.' },
      { type: 'heading', text: 'Very Short Questions | अति लघु उत्तरीय' },
      { type: 'heading', text: '1. Bond length | बन्ध लंबाई' },
      { type: 'text', text: 'Bond length is the equilibrium internuclear distance between two bonded atoms, where attractive and repulsive interactions balance. It depends on the atoms, bond order, and molecular environment; avoid assigning a numerical value unless the question supplies or requests a specific bond. / बन्ध लंबाई दो बन्धित परमाणुओं के नाभिकों के बीच संतुलन दूरी है, जहाँ आकर्षण और प्रतिकर्षण संतुलित होते हैं। यह परमाणुओं, बन्ध-क्रम और अणु के परिवेश पर निर्भर करती है।' },
      { type: 'heading', text: '2. Fish-hook arrow | एक-इलेक्ट्रॉन वक्र तीर' },
      { type: 'text', text: 'A fish-hook (single-barbed curved) arrow shows movement of one electron. Its tail starts at the electron source (a bond or lone electron pair as appropriate) and its head points to the atom or bond receiving that electron. Two fish-hook arrows are used to show homolytic movement of an electron pair. / फिश-हुक या एक-नोक वाला वक्र तीर एक इलेक्ट्रॉन की गति दिखाता है। पूँछ इलेक्ट्रॉन-स्रोत से और सिरा उस परमाणु/बन्ध की ओर रखें जहाँ इलेक्ट्रॉन जाता है।' },
      { type: 'heading', text: '3. Carbene | कार्बीन' },
      { type: 'text', text: 'A carbene is a neutral species with a divalent carbon centre, conventionally written R₂C:. The carbon has only six electrons in its valence shell in the simplest description. Singlet and triplet states differ in how the non-bonding electrons are arranged; which state is lower depends on the carbene and its substituents. / कार्बीन एक उदासीन प्रजाति है जिसमें द्विसंयोजी कार्बन केंद्र होता है; सामान्य संकेत R₂C: है। इसके एकल और त्रिक अवस्थाओं में इलेक्ट्रॉनों की व्यवस्था अलग होती है; स्थिरता संरचना पर निर्भर करती है।' },
      { type: 'heading', text: '4. Racemization | रेसिमीकरण' },
      { type: 'text', text: 'Racemization is conversion of an optically active enantiomeric sample toward a racemic mixture containing equal amounts of the two enantiomers. The net optical rotation decreases toward zero for an ideal racemate because the rotations cancel. Mechanism and extent depend on the reaction conditions and substrate. / रेसिमीकरण में प्रकाश-सक्रिय नमूना दोनों एनैन्टियोमर के सममोल मिश्रण की ओर बदलता है। आदर्श रेसमिक मिश्रण में विपरीत घूर्णन परस्पर निरस्त होते हैं।' },
      { type: 'heading', text: '5. Inversion | विन्यास-उलटाव' },
      { type: 'text', text: 'Inversion is a change in the spatial configuration at a stereogenic centre to the opposite arrangement. In an SN2 substitution, backside attack commonly gives Walden inversion at the reacting centre; do not treat “inversion” as synonymous with racemization. / इन्वर्ज़न में स्टीरियोजेनिक केंद्र का स्थानिक विन्यास विपरीत हो जाता है। SN2 अभिक्रिया में पीछे से आक्रमण सामान्यतः उस केंद्र पर वाल्डेन इन्वर्ज़न देता है; इसे रेसिमीकरण न समझें।' },
      { type: 'heading', text: 'Short-answer topics | लघु उत्तरीय विषय' },
      { type: 'heading', text: '6. Hydrogen bonding | हाइड्रोजन बन्धन' },
      { type: 'text', text: 'Hydrogen bonding is a directional attractive interaction involving hydrogen covalently attached to a strongly electronegative atom and a lone pair on an acceptor atom. It may be intermolecular (between molecules) or intramolecular (within one molecule). It can influence boiling point, solubility, and molecular shape; comparisons must account for molecular mass and other intermolecular forces too. / हाइड्रोजन बन्धन में प्रबल विद्युतऋणी परमाणु से सहसंयोजक रूप से जुड़ा H और किसी स्वीकारक परमाणु का lone pair भाग लेते हैं। यह अंतराअणुक या अंतःअणुक हो सकता है तथा भौतिक गुणों को प्रभावित करता है।' },
      { type: 'heading', text: '7. Ionisation enthalpy | आयनीकरण एन्थैल्पी' },
      { type: 'text', text: 'First ionisation enthalpy is the enthalpy change for removing one mole of electrons from one mole of isolated gaseous atoms to form gaseous singly charged cations: X(g) → X⁺(g)+e⁻. It is positive for this endothermic process. Across a period it generally rises and down a group generally falls, but subshell stability, electron pairing, and effective nuclear charge create exceptions. State the gaseous phase and molar basis. / प्रथम आयनीकरण एन्थैल्पी गैसीय, पृथक परमाणुओं से एक मोल इलेक्ट्रॉन हटाने पर होने वाला एन्थैल्पी परिवर्तन है। प्रक्रिया ऊष्माशोषी है, इसलिए मान धनात्मक होता है। आवर्तीय प्रवृत्तियों में उपकोश और इलेक्ट्रॉन-युग्मन के कारण अपवाद होते हैं।' },
      { type: 'formula', label: 'First ionisation process / प्रथम आयनीकरण प्रक्रिया', latex: '\\mathrm{X(g)\\longrightarrow X^{+}(g)+e^{-}}' },
      { type: 'heading', text: '8. R/S nomenclature | R/S नामकरण' },
      { type: 'text', text: 'Step 1: assign CIP priorities at the stereogenic centre by atomic number; resolve a tie by comparing the next atoms outward, and treat multiple bonds using duplicate-atom conventions. Step 2: orient priority 4 away from the viewer. Step 3: follow 1→2→3: clockwise is R, counterclockwise is S. If priority 4 points toward the viewer, reverse the observed result. R/S describes configuration, not the sign of optical rotation. / चरण 1: CIP नियमों से परमाणु क्रमांक के आधार पर प्राथमिकताएँ दें; बराबरी हो तो आगे के परमाणु देखें। चरण 2: सबसे कम प्राथमिकता वाला समूह पीछे रखें। चरण 3: 1→2→3 दिशा दक्षिणावर्त हो तो R, वामावर्त हो तो S; समूह 4 सामने हो तो निष्कर्ष उलटें। R/S से प्रकाशीय घूर्णन का चिह्न ज्ञात नहीं होता।' },
      { type: 'heading', text: 'Long-answer topics | दीर्घ उत्तरीय विषय' },
      { type: 'heading', text: '9. Molecular orbital theory | आणविक कक्षक सिद्धान्त' },
      { type: 'text', text: 'In the LCAO model, atomic orbitals of suitable symmetry and comparable energy combine to form molecular orbitals spread over the molecule. Constructive overlap gives a lower-energy bonding orbital; destructive overlap gives a higher-energy antibonding orbital marked with *. Count the available electrons and fill orbitals from lower to higher energy, observing Pauli exclusion and Hund’s rule. Bond order is one half of (bonding electrons minus antibonding electrons); unpaired electrons indicate paramagnetism. The exact orbital ordering depends on the molecule, so use the ordering specified for the species in the question. / LCAO मॉडल में उपयुक्त सममिति और तुलनीय ऊर्जा वाले परमाणु कक्षक मिलकर पूरे अणु पर फैले आणविक कक्षक बनाते हैं। रचनात्मक अतिव्यापन से बन्धकारी और विध्वंसात्मक से प्रति-बन्धकारी कक्षक बनता है। इलेक्ट्रॉन भरते समय पाउली और हुंड नियम अपनाएँ। बन्ध-क्रम = (बन्धकारी e⁻ − प्रति-बन्धकारी e⁻)/2; अयुग्मित इलेक्ट्रॉन अनुचुम्बकत्व दर्शाते हैं।' },
      { type: 'formula', label: 'Molecular-orbital bond order / आणविक कक्षक बन्ध-क्रम', latex: '\\text{Bond order}=\\frac{N_{\\mathrm{bonding}}-N_{\\mathrm{antibonding}}}{2}' },
      { type: 'table', text: 'Step | What to do | Check\\n1 | Count total valence electrons for the stated species | Include charge\\n2 | Select the correct MO energy ordering | Follow the molecule specified\\n3 | Fill orbitals from low to high energy | Apply Pauli and Hund rules\\n4 | Count bonding and antibonding electrons | Mark unpaired electrons\\n5 | Calculate bond order | Interpret stability and magnetism cautiously' },
      { type: 'heading', text: '10. Hybridisation | संकरण' },
      { type: 'text', text: 'Hybridisation is a bonding model in which orbitals on the same atom combine to form directed hybrid orbitals. To assign it, draw the Lewis structure, count electron domains around the central atom (each single, double, or triple bond counts as one domain; each lone pair also counts), then relate the domain arrangement to the usual model: two domains sp, three sp², four sp³. Lone pairs change molecular shape even when the electron-domain arrangement is the same. The model is a useful description, not a directly observed orbital-switching event. / संकरण में एक ही परमाणु के कक्षक मिलकर दिशात्मक संकर कक्षक बनाते हैं। लुईस संरचना बनाएँ, केंद्रीय परमाणु के इलेक्ट्रॉन-क्षेत्र गिनें और सामान्य मॉडल में 2 क्षेत्र sp, 3 sp², 4 sp³ से जोड़ें। lone pair अणु का आकार बदल सकता है।' },
      { type: 'table', text: 'Electron domains | Common hybrid model | Electron-domain arrangement\\n2 | sp | Linear\\n3 | sp² | Trigonal planar\\n4 | sp³ | Tetrahedral' },
      { type: 'heading', text: '11. Carbanions | कार्बऐनायन' },
      { type: 'text', text: 'A carbanion has a negatively charged carbon bearing a lone pair. Draw the complete Lewis structure and identify whether the lone pair is localized or conjugated with a nearby π system. Resonance delocalization and electron-withdrawing substituents can stabilize the anion; inductive effects weaken with distance. Hybridisation also matters: greater s-character generally holds electron density closer to the nucleus, but compare structures only after accounting for resonance and substitution. Geometry can be pyramidal or more planar depending on conjugation and environment. / कार्बऐनायन में ऋणावेशित कार्बन पर lone pair होता है। संरचना बनाकर देखें कि lone pair स्थानीय है या π-तंत्र से संयुग्मित। अनुनाद-विस्थानीकरण और इलेक्ट्रॉन-आकर्षी समूह स्थिरता बढ़ा सकते हैं; संकरण तथा प्रतिस्थापन भी प्रभाव डालते हैं।' },
      { type: 'heading', text: '12. Conformational analysis of ethane | एथेन का संरूपण विश्लेषण' },
      { type: 'text', text: 'Use a Newman projection looking along the C–C bond. Rotate one CH₃ group relative to the other. In the staggered conformation, front and rear C–H bonds are offset; in the eclipsed conformation they align. Staggered ethane is lower in energy because torsional interactions are reduced. A complete comparison labels the dihedral angle, counts equivalent conformations, and sketches potential energy against rotation; do not insert an energy value unless the paper specifies the convention/source. / C–C बन्ध की दिशा में देखकर न्यूमैन प्रक्षेप बनाएँ और एक CH₃ समूह घुमाएँ। staggered संरचना में आगे-पीछे के C–H बन्ध एक-दूसरे से हटे होते हैं; eclipsed में संरेखित होते हैं। torsional interaction कम होने से staggered संरचना की ऊर्जा कम होती है।' },
      { type: 'table', text: 'Feature | Staggered ethane | Eclipsed ethane\\nDihedral relation | Bonds are offset | Bonds are aligned\\nRelative energy | Lower | Higher\\nMain interaction | Reduced torsional interaction | Greater torsional interaction' },
      { type: 'heading', text: '13. Electron gain enthalpy | इलेक्ट्रॉन-ग्रहण एन्थैल्पी' },
      { type: 'text', text: 'Electron gain enthalpy is the enthalpy change when an isolated gaseous atom accepts an electron to form a gaseous anion: X(g)+e⁻→X⁻(g). With this convention, an exothermic first addition has a negative value. The second addition to an already negative ion is opposed by electrostatic repulsion and is generally endothermic. Periodic trends are not perfectly regular because of shell structure, electron pairing, and size; distinguish electron gain enthalpy from electron affinity if the course uses a different sign convention. No numerical values are supplied here. / इलेक्ट्रॉन-ग्रहण एन्थैल्पी गैसीय पृथक परमाणु द्वारा इलेक्ट्रॉन ग्रहण कर गैसीय ऋणायन बनाने का एन्थैल्पी परिवर्तन है। X(g)+e⁻→X⁻(g)। इस संकेत-पद्धति में ऊष्माक्षेपी प्रथम ग्रहण का मान ऋणात्मक होता है। पहले से ऋणायन में दूसरा इलेक्ट्रॉन जोड़ना प्रतिकर्षण के कारण सामान्यतः ऊष्माशोषी है।' },
      { type: 'formula', label: 'Electron-gain process / इलेक्ट्रॉन-ग्रहण प्रक्रिया', latex: '\\mathrm{X(g)+e^{-}\\longrightarrow X^{-}(g)}' },
      { type: 'callout', tone: 'green', title: 'Answer-writing checklist', text: 'State definitions with the correct species and phase; show the electron-flow convention for curved arrows; write the R/S viewing direction; distinguish resonance from induction; and label MO electrons before calculating bond order. Check every requested structure, diagram, and numerical datum against the original question paper. / परिभाषा में सही प्रजाति और अवस्था लिखें; वक्र तीर की इलेक्ट्रॉन-दिशा दिखाएँ; R/S में देखने की दिशा बताएँ; अनुनाद और प्रेरण अलग रखें; तथा बन्ध-क्रम से पहले MO इलेक्ट्रॉन भरें।' }
    ]
  }
];

const workedExamples = {
  Mathematics: [
    { type: 'heading', text: 'Worked examples | चरणबद्ध हल' },
    { type: 'example', title: '1. Sequence limit / अनुक्रम सीमा', text: 'Evaluate aₙ=(3n+1)/(2n−1). Step 1: Divide numerator and denominator by n. Step 2: As n→∞, 1/n→0, so aₙ→3/2. Check: |aₙ−3/2|=5/(4n−2)→0. / चरण 1: अंश और हर को n से भाग दें। चरण 2: 1/n→0, इसलिए सीमा 3/2 है। जाँच: |aₙ−3/2|=5/(4n−2)→0।' },
    { type: 'example', title: '2. Vector differentiation / सदिश अवकलन', text: 'Let A(t)=(t,0,0) and B(t)=(0,t²,0). Then A′=(1,0,0), B′=(0,2t,0). At t=1, A′×B=(0,0,1) and A×B′=(0,0,2); hence (A×B)′=(0,0,3), which agrees with differentiating A×B=(0,0,t³). Keep the order in the cross-product rule. / A(t)=(t,0,0), B(t)=(0,t²,0) लें। t=1 पर A′×B=(0,0,1), A×B′=(0,0,2); अतः योग (0,0,3) है। सीधे A×B=(0,0,t³) का अवकलन करने पर भी यही मिलता है।' },
    { type: 'example', title: '3. Geometric series / गुणोत्तर श्रेणी', text: 'Sum 3+3/2+3/4+…. Here a=3 and r=1/2. Since |r|<1, S=a/(1−r)=3/(1−1/2)=6. Check the first n-term sum Sₙ=6(1−2⁻ⁿ), which tends to 6. / यहाँ a=3 और r=1/2 है। |r|<1, इसलिए S=3/(1−1/2)=6। आंशिक योग 6(1−2⁻ⁿ) भी 6 की ओर जाता है।' },
    { type: 'example', title: '4. Double integral / द्वि-समाकल', text: 'Evaluate ∫₀¹∫₀ˣ(x+y)dy dx. Inner integral: [xy+y²/2]₀ˣ=3x²/2. Outer integral: ∫₀¹3x²/2 dx=[x³/2]₀¹=1/2. The bounds describe the triangular region 0≤y≤x≤1. / पहले y का समाकल 3x²/2 है; फिर x=0 से 1 तक समाकल 1/2 मिलता है। सीमाएँ त्रिभुज 0≤y≤x≤1 बताती हैं।' },
    { type: 'example', title: '5. nth derivative / nवाँ अवकलज', text: 'For y=cos(3x), each differentiation multiplies by 3 and advances phase by π/2. Thus y⁽ⁿ⁾=3ⁿcos(3x+nπ/2). For n=4 this is 81cos(3x+2π)=81cos(3x). Verify by differentiating four times. / प्रत्येक अवकलन 3 का गुणक देता है और phase π/2 आगे बढ़ाता है। n=4 पर 81cos(3x+2π)=81cos(3x); चार बार अवकलन करके जाँचें।' },
    { type: 'example', title: '6. Maclaurin expansion / मैक्लॉरिन प्रसार', text: 'Expand eˣ through degree 3 and estimate e⁰·². Step 1: eˣ=1+x+x²/2!+x³/3!+…. Step 2: Substitute x=0.2: 1+0.2+0.04/2+0.008/6=1.221333…. Step 3: This is an approximation; the omitted terms are positive and start with 0.2⁴/4!. / eˣ का तीसरी घात तक प्रसार 1+x+x²/2!+x³/3! है। x=0.2 रखने पर 1.221333… मिलता है; छोड़े गए पद त्रुटि हैं, बराबरी नहीं।' },
    { type: 'example', title: '7. Cardioid tracing / कार्डियोइड अनुरेखण', text: 'Trace r=a(1+cosθ), a>0, for 0≤θ≤2π. Step 1: r(−θ)=r(θ), so it is symmetric about the initial line. Step 2: r is non-negative; r(0)=2a is the farthest point and r(π)=0 is the cusp at the pole. Step 3: r(π/2)=r(3π/2)=a. The curve is traced once over one full period. Its enclosed area is (1/2)∫₀²πa²(1+cosθ)²dθ=3πa²/2. / सममिति प्रारम्भिक रेखा के बारे में है; θ=0 पर r=2a और θ=π पर cusp ध्रुव पर है। एक पूरा चक्र वक्र को एक बार बनाता है। क्षेत्रफल (1/2)∫r²dθ=3πa²/2 है।' },
    { type: 'example', title: '8. Double point / द्विबिंदु', text: 'Consider y²−x²+x³=0 near (0,0). Step 1: F=Fₓ=Fᵧ=0 at the origin, so it is a singular candidate. Step 2: The lowest-degree terms are y²−x²=(y−x)(y+x). Step 3: The two distinct tangent directions are y=x and y=−x; this is an ordinary node. Indeed y=±x√(1−x) near zero. / मूल बिंदु पर F=Fₓ=Fᵧ=0। न्यूनतम घात के पद (y−x)(y+x) हैं, इसलिए दो स्पर्शरेखाएँ y=x और y=−x हैं; यह साधारण node है।' },
    { type: 'example', title: '9. Hyperbola asymptotes / अतिपरवलय के अनन्तस्पर्शी', text: 'For x²/9−y²/4=1, the leading homogeneous equation is x²/9−y²/4=0. Factor or solve: y²=(4/9)x², hence y=±(2/3)x. A sign check confirms both branches. / प्रमुख द्विघात पदों को शून्य करें: y²=(4/9)x², अतः दोनों अनन्तस्पर्शी y=±(2/3)x हैं।' },
    { type: 'example', title: '10. Triple integral / त्रि-समाकल', text: 'Evaluate ∫₀¹∫₀¹∫₀¹(x+y+z) dz dy dx. Integrate termwise: the x contribution is 1/2, the y contribution is 1/2, and the z contribution is 1/2 because the other two intervals each have length 1. Therefore the value is 3/2. / तीनों पद अलग समाकलित करें। प्रत्येक निर्देशांक का औसत 1/2 है और अन्य अंतरालों की लंबाई 1 है; कुल मान 3/2 है।' },
    { type: 'example', title: '11. Cauchy Mean Value Theorem / कॉशी मध्यमान प्रमेय', text: 'Take f(x)=x², g(x)=x on [1,3]. Both are continuous on [1,3] and differentiable on (1,3). CMVT gives [f(3)−f(1)]g′(c)=[g(3)−g(1)]f′(c), so 8=2(2c), hence c=2∈(1,3). / दोनों फलन बंद अंतराल पर सतत और खुले अंतराल पर अवकलनीय हैं। प्रमेय से 8=4c, इसलिए c=2 जो (1,3) में है।' },
    { type: 'example', title: '12. Continuity / सततता', text: 'Let f(x)=x² for x≠1 and f(1)=k. Step 1: limₓ→₁x²=1. Step 2: Continuity requires f(1)=limₓ→₁f(x). Step 3: Therefore choose k=1; for any other k there is a removable discontinuity. / सीमा 1 है। सततता के लिए f(1)=k भी 1 होना चाहिए; अतः k=1। अन्य मान पर हटाई जा सकने वाली असततता है।' },
    { type: 'example', title: '13. Vector integration / सदिश समाकलन', text: 'Integrate F(t)=(2t,cos t,3) from 0 to 1 componentwise: ∫₂t dt=1, ∫₀¹cos t dt=sin 1, and ∫₀¹3dt=3. Thus ∫₀¹F(t)dt=(1,sin 1,3). For an indefinite integral, add an arbitrary constant vector. / अवयववार समाकलन से क्रमशः 1, sin 1 और 3 मिलते हैं। इसलिए निश्चित समाकल (1,sin 1,3) है; अनिश्चित समाकल में स्थिर सदिश जोड़ें।' }
  ],
  Chemistry: [
    { type: 'heading', text: 'Worked examples and structure diagrams | हल किए उदाहरण और संरचना-चित्र' },
    { type: 'example', title: 'Bond length / बन्ध लंबाई', text: 'In H₂ the equilibrium H–H bond length is about 74 pm (gas-phase value; tabulated values are approximate). A bond length is not the distance between the edges of two drawn circles: it is measured nucleus-to-nucleus. In general, greater bond order often corresponds to a shorter bond for the same atom pair; compare like bonds and account for the molecular environment. / H₂ में H–H नाभिक-दूरी लगभग 74 pm है। बन्ध लंबाई नाभिक से नाभिक तक मापी जाती है। समान परमाणु-युग्म में अधिक बन्ध-क्रम प्रायः छोटी दूरी देता है; संरचना का संदर्भ भी देखें।' },
    { type: 'diagram', title: 'Bond length: internuclear distance', text: 'The labelled distance rₑ is measured between the two nuclei at the equilibrium geometry.' },
    { type: 'example', title: 'Fish-hook arrow / फिश-हुक तीर', text: 'For homolysis Br₂→2Br·, start two single-headed curved arrows at the Br–Br bond: one arrowhead points to the left Br and the other to the right Br. Each atom receives one electron, so two radicals form. A full-headed curved arrow would incorrectly indicate movement of an electron pair. / Br₂ के समांश विखंडन में बन्ध से दो एक-नोक वाले तीर बनाएँ—एक प्रत्येक Br परमाणु की ओर। हर परमाणु को एक इलेक्ट्रॉन मिलता है और दो radicals बनते हैं।' },
    { type: 'diagram', title: 'Fish-hook arrows: homolytic cleavage', text: 'One electron from the shared bond goes to each bromine atom.' },
    { type: 'example', title: 'Carbene states / कार्बीन अवस्थाएँ', text: 'For methylene :CH₂, carbon is neutral and divalent. In the simplified orbital picture, a singlet carbene has its two nonbonding electrons paired in one orbital; a triplet has one electron in each of two orbitals with parallel spins. Their relative energies depend on substituents and structure; do not claim one universal ordering for every carbene. / :CH₂ उदासीन द्विसंयोजी कार्बन है। सरल मॉडल में singlet के दोनों गैर-बन्धकारी इलेक्ट्रॉन एक orbital में युग्मित होते हैं; triplet में दो orbitals में समानांतर spin के एक-एक इलेक्ट्रॉन होते हैं। स्थिरता प्रतिस्थापकों पर निर्भर करती है।' },
    { type: 'diagram', title: 'Carbene: singlet and triplet electron arrangements', text: 'Schematic occupancy of the nonbonding orbitals; exact orbital energies depend on the carbene.' },
    { type: 'example', title: 'Racemization / रेसिमीकरण', text: 'In an idealized SN1 substitution at a chiral carbon, loss of a leaving group can form a planar carbocation. Nucleophile attack from either face can produce both configurations. If both faces are equally accessible, the products approach a racemic mixture and net optical rotation cancels; ion-pair effects can make the mixture imperfectly racemic. / SN1 में समतलीय carbocation के दोनों फलकों से आक्रमण सम्भव है। समान आक्रमण पर racemic मिश्रण और शून्य कुल घूर्णन मिलता है; ion-pair प्रभाव से अनुपात असमान भी हो सकता है।' },
    { type: 'example', title: 'Inversion / विन्यास-उलटाव', text: 'For an SN2 substitution, draw the C–leaving-group bond and the incoming nucleophile on opposite sides. Backside attack occurs in one concerted step as the leaving group departs, inverting the tetrahedral arrangement (Walden inversion). The R/S label changes only if the priority order after substitution gives the opposite descriptor. / SN2 में nucleophile, leaving group के विपरीत ओर से आक्रमण करता है; एक ही चरण में tetrahedral व्यवस्था उलटती है। प्राथमिकता बदलने पर R/S संकेत अपने-आप उलटना आवश्यक नहीं।' },
    { type: 'example', title: 'Hydrogen bonding / हाइड्रोजन बन्धन', text: 'In water, an O–H bond makes H partially positive; a lone pair on a neighbouring oxygen attracts it. Represent the intermolecular interaction as O–H···O, using dots (not a covalent line) for the hydrogen bond. In HF, F–H···F is another example. / जल में O–H का आंशिक धनात्मक H, दूसरे O के lone pair से आकर्षित होता है। O–H···O लिखें; बिन्दु हाइड्रोजन बन्ध दर्शाते हैं, सहसंयोजक रेखा नहीं।' },
    { type: 'diagram', title: 'Hydrogen bond: water molecules', text: 'The dotted H···O interaction is intermolecular; solid lines are covalent O–H bonds.' },
    { type: 'example', title: 'Ionisation enthalpy / आयनीकरण एन्थैल्पी', text: 'For first ionisation, Na(g)→Na⁺(g)+e⁻, energy is absorbed, so ΔᵢH₁ is positive. Across a period effective nuclear charge generally rises and atomic size falls, so first ionisation enthalpy tends to rise. It is not perfectly monotonic: for example, O has a lower first ionisation enthalpy than N because O removes one of a paired 2p electrons, whereas N has a relatively stable half-filled 2p³ subshell. / Na(g) से इलेक्ट्रॉन हटाने में ऊर्जा लगती है, इसलिए ΔᵢH₁ धनात्मक है। आवर्त में सामान्य प्रवृत्ति बढ़ने की है, पर O का मान N से कम है क्योंकि O में युग्मित 2p इलेक्ट्रॉन से प्रतिकर्षण होता है।' },
    { type: 'example', title: 'R/S assignment from a Fischer projection / Fischer प्रक्षेप से R/S', text: 'Example: put OH at the top, ethyl at the bottom, CH₃ on the left and H on the right at the stereocentre of 2-butanol. CIP priorities are OH (1) > ethyl (2) > CH₃ (3) > H (4). In a Fischer projection horizontal bonds point toward the viewer and vertical bonds point away. The 1→2→3 path is clockwise, but priority 4 is toward us, so reverse the result: this drawing is S. / प्राथमिकताएँ OH(1)>ethyl(2)>CH₃(3)>H(4) हैं। Fischer में क्षैतिज समूह सामने और ऊर्ध्वाधर पीछे होते हैं। 1→2→3 दिशा दक्षिणावर्त है, पर 4 सामने है; इसलिए उलटकर S मिलता है।' },
    { type: 'diagram', title: 'R/S nomenclature: Fischer projection', text: 'For the worked Fischer example, horizontal bonds point toward the viewer and vertical bonds point away.' },
    { type: 'example', title: 'Molecular orbital theory / आणविक कक्षक सिद्धान्त', text: 'For N₂, count 10 valence electrons. Using the second-row ordering appropriate to N₂, fill σ2s², σ*2s², π2pₓ², π2pᵧ², σ2p_z². Bonding electrons N_b=8 and antibonding N_a=2, so bond order=(8−2)/2=3; all electrons are paired, hence diamagnetic. For O₂, the two highest electrons occupy separate π* orbitals: bond order 2 and two unpaired electrons, hence paramagnetic. / N₂ में 10 valence electrons भरने पर N_b=8, N_a=2 और bond order 3 है; सभी इलेक्ट्रॉन युग्मित हैं। O₂ में π* orbitals में दो अयुग्मित इलेक्ट्रॉन होते हैं; bond order 2 और अणु paramagnetic है।' },
    { type: 'diagram', title: 'Molecular orbital theory: bonding and antibonding overlap', text: 'In-phase overlap concentrates electron density between nuclei; out-of-phase overlap creates a node and an antibonding orbital.' },
    { type: 'example', title: 'Hybridisation / संकरण', text: 'CH₄: carbon has four electron domains, giving sp³ hybridisation and tetrahedral geometry (about 109.5°). C₂H₄: each carbon has three domains, sp² and trigonal-planar arrangement; the unhybridised p orbitals form the π bond. C₂H₂: each carbon has two domains, sp and linear arrangement; two unhybridised p orbitals form two π bonds. Count domains around each atom, not the total number of bonds in the molecule. / CH₄ में 4 क्षेत्र→sp³, tetrahedral; C₂H₄ में प्रत्येक C के 3 क्षेत्र→sp² और π-बन्ध; C₂H₂ में 2 क्षेत्र→sp और दो π-बन्ध। प्रत्येक केंद्रीय परमाणु के क्षेत्र गिनें।' },
    { type: 'diagram', title: 'Hybridisation: sp, sp2 and sp3 geometries', text: 'Schematic geometries: linear sp, trigonal-planar sp² and tetrahedral sp³.' },
    { type: 'example', title: 'Carbanions / कार्बऐनायन', text: 'For CH₃⁻, carbon bears a lone pair and three C–H bonds; the simple VSEPR picture is trigonal pyramidal. In CH₂=CH–CH₂⁻, the lone pair can conjugate with the adjacent π bond: draw two resonance contributors, moving the π electrons and lone pair without moving atoms. Resonance delocalisation stabilises the allyl anion relative to a comparable localised anion. / CH₃⁻ में कार्बन पर lone pair और तीन C–H बन्ध हैं; सरल आकृति त्रिकोणीय पिरामिडीय है। Allyl anion में lone pair π-बन्ध के साथ resonance द्वारा फैल सकता है; परमाणु न हिलाएँ, केवल इलेक्ट्रॉन चलाएँ।' },
    { type: 'diagram', title: 'Carbanion: trigonal-pyramidal geometry', text: 'The carbon lone pair occupies the fourth electron domain in the simple trigonal-pyramidal model.' },
    { type: 'example', title: 'Ethane conformations / एथेन के संरूप', text: 'Look down the C–C bond in a Newman projection. Step 1: draw the front carbon as a dot and the rear carbon as a circle. Step 2: staggered has a 60° dihedral angle between front and rear C–H bonds; eclipsed has 0°. Step 3: rotate through 360°: three equivalent staggered minima and three eclipsed maxima occur. Staggered is lower in energy because torsional interactions are reduced; the rotational barrier is about 12 kJ mol⁻¹ in the gas phase (approximate). / C–C बन्ध के along Newman projection बनाएं। Staggered में dihedral angle 60° और eclipsed में 0° है। 360° घूर्णन में तीन minima और तीन maxima आते हैं। Staggered की ऊर्जा कम है; गैस अवस्था में बाधा लगभग 12 kJ mol⁻¹ है।' },
    { type: 'diagram', title: 'Ethane conformational analysis: Newman projections', text: 'The three staggered arrangements are energy minima; the three eclipsed arrangements are maxima during rotation.' },
    { type: 'example', title: 'Electron gain enthalpy / इलेक्ट्रॉन-ग्रहण एन्थैल्पी', text: 'For first electron addition, X(g)+e⁻→X⁻(g). With enthalpy-change convention, exothermic addition has a negative value. Chlorine’s first electron gain enthalpy is more negative than fluorine’s (approximately −349 versus −328 kJ mol⁻¹): fluorine’s compact 2p shell has greater electron–electron repulsion for the incoming electron. State the sign convention when comparing tables. / X(g)+e⁻→X⁻(g) में ऊष्माक्षेपी ग्रहण का ΔH ऋणात्मक है। Cl का मान F से अधिक ऋणात्मक (लगभग −349 बनाम −328 kJ mol⁻¹) है; F के छोटे 2p कक्षक में प्रतिकर्षण अधिक है। तुलना में संकेत-पद्धति लिखें।' }
  ]
};

const questionBanks = {
  Chemistry: [
    {
      prompt: 'Bond length is defined as / बन्ध लंबाई किस रूप में परिभाषित होती है?',
      options: ['The equilibrium internuclear distance / संतुलन नाभिक-दूरी', 'The covalent radius only / केवल सहसंयोजक त्रिज्या', 'The molecular mass / आण्विक द्रव्यमान', 'The bond angle / बन्ध कोण'],
      answerIndex: 0,
      explanation: 'Bond length is the distance between bonded nuclei at equilibrium; bond order and molecular environment affect it. / बन्धित नाभिकों के बीच संतुलन दूरी बन्ध लंबाई है।'
    },
    {
      prompt: 'A fish-hook curved arrow represents / फिश-हुक वक्र तीर दर्शाता है',
      options: ['Movement of one electron / एक इलेक्ट्रॉन की गति', 'Movement of a proton / एक प्रोटॉन की गति', 'Movement of an electron pair only / केवल इलेक्ट्रॉन-युग्म की गति', 'A bond rotation / बन्ध घूर्णन'],
      answerIndex: 0,
      explanation: 'The single-barbed arrow tracks one-electron movement. / एक नोक वाला तीर एक इलेक्ट्रॉन की गति दिखाता है।'
    },
    {
      prompt: 'A carbene carbon is / कार्बीन का कार्बन है',
      options: ['Divalent and neutral / द्विसंयोजी और उदासीन', 'Monovalent and negative / एकसंयोजी और ऋणायनिक', 'Trivalent and positive / त्रिसंयोजी और धनायनिक', 'Always pentavalent / सदैव पंचसंयोजी'],
      answerIndex: 0,
      explanation: 'A carbene is conventionally R₂C: with a divalent neutral carbon centre. / कार्बीन में R₂C: रूप में द्विसंयोजी उदासीन कार्बन होता है।'
    },
    {
      prompt: 'Racemization generally gives / रेसिमीकरण सामान्यतः देता है',
      options: ['A mixture of both configurations / दोनों विन्यासों का मिश्रण', 'Only the R configuration / केवल R विन्यास', 'Only the S configuration / केवल S विन्यास', 'No stereoisomers / कोई त्रिविम समावयवी नहीं'],
      answerIndex: 0,
      explanation: 'Equal formation of opposite configurations produces a racemic mixture. / विपरीत विन्यासों का समान निर्माण रेसिमिक मिश्रण देता है।'
    },
    {
      prompt: 'SN2 substitution produces / SN2 प्रतिस्थापन में होता है',
      options: ['Walden inversion / वाल्डेन उलटाव', 'Free rotation of a single bond / केवल मुक्त घूर्णन', 'Loss of all stereochemistry / सभी त्रिविम रसायन का लोप', 'Only carbocation formation / केवल कार्बोकैटायन निर्माण'],
      answerIndex: 0,
      explanation: 'Backside attack in SN2 produces inversion of configuration. / SN2 में पीछे से आक्रमण विन्यास उलट देता है।'
    },
    {
      prompt: 'Hydrogen bonding requires / हाइड्रोजन बन्धन के लिए आवश्यक है',
      options: ['An H bonded to an electronegative atom and a lone pair acceptor / विद्युतऋणी परमाणु से जुड़ा H और lone-pair ग्रहणकर्ता', 'Two metals / दो धातुएँ', 'Only covalent bonds / केवल सहसंयोजक बन्ध', 'A noble-gas ion / एक उत्कृष्ट गैस आयन'],
      answerIndex: 0,
      explanation: 'A polar X–H bond supplies the donor H and an electronegative atom supplies the acceptor lone pair. / ध्रुवीय X–H बन्धदाता और lone-pair स्वीकारक आवश्यक हैं।'
    },
    {
      prompt: 'Across a period, first ionisation enthalpy generally / आवर्त में प्रथम आयनीकरण एन्थैल्पी सामान्यतः',
      options: ['Tends to increase / बढ़ने की प्रवृत्ति रखती है', 'Tends to decrease to zero / शून्य तक घटती है', 'Is independent of nuclear charge / नाभिकीय आवेश से स्वतंत्र है', 'Is always equal for all elements / सभी तत्त्वों के लिए समान है'],
      answerIndex: 0,
      explanation: 'Effective nuclear charge generally rises across a period, raising ionisation enthalpy, with exceptions. / प्रभावी नाभिकीय आवेश बढ़ने से सामान्य प्रवृत्ति बढ़ने की है, अपवाद सम्भव हैं।'
    },
    {
      prompt: 'In a Fischer projection, horizontal bonds point / फिशर प्रक्षेप में क्षैतिज बन्ध किस दिशा में होते हैं?',
      options: ['Toward the viewer / दर्शक की ओर', 'Away from the viewer / दर्शक से दूर', 'Both toward the page / पृष्ठ की ओर', 'Vertically upward / ऊर्ध्वाधर ऊपर'],
      answerIndex: 0,
      explanation: 'Fischer convention: horizontal bonds project toward the viewer and vertical bonds away. / फिशर नियम में क्षैतिज सामने और ऊर्ध्वाधर पीछे होते हैं।'
    },
    {
      prompt: 'For N₂, the calculated bond order is / N₂ का बन्ध-क्रम है',
      options: ['3', '1', '2', '0'],
      answerIndex: 0,
      explanation: 'With 8 bonding and 2 antibonding electrons, bond order=(8−2)/2=3. / 8 बन्धकारी और 2 प्रतिबन्धकारी इलेक्ट्रॉन से बन्ध-क्रम 3 है।'
    },
    {
      prompt: 'Methane carbon is / मीथेन में कार्बन का संकरण है',
      options: ['sp³ / sp³', 'sp / sp', 'sp² / sp²', 'dsp² / dsp²'],
      answerIndex: 0,
      explanation: 'CH₄ has four electron domains, giving sp³ hybridisation and tetrahedral geometry. / CH₄ में चार इलेक्ट्रॉन-क्षेत्र हैं, अतः sp³ और चतुष्फलकीय संरचना है।'
    },
    {
      prompt: 'A carbanion is stabilised by resonance when / कार्बऐनायन resonance से स्थिर होता है यदि',
      options: ['Its lone pair can conjugate with an adjacent π system / lone pair निकट π-प्रणाली से conjugate करे', 'It contains no lone pair / इसमें कोई lone pair न हो', 'Its carbon is four-coordinate / इसका कार्बन चार-संयोजी हो', 'It has no adjacent atom / कोई निकट परमाणु न हो'],
      answerIndex: 0,
      explanation: 'Conjugation delocalises the lone-pair charge and lowers the energy. / conjugation से आवेश विस्थानीकरण होता है और ऊर्जा कम होती है।'
    },
    {
      prompt: 'Ethane staggered conformations are / एथेन के staggered संरूप',
      options: ['Lower-energy minima / निम्न-ऊर्जा न्यूनतम', 'Higher-energy maxima / उच्च-ऊर्जा अधिकतम', 'Unrelated to dihedral angle / dihedral angle से असंबद्ध', 'Impossible to rotate / घूर्णन-असम्भव'],
      answerIndex: 0,
      explanation: 'Staggered arrangements reduce torsional interactions and are minima. / staggered व्यवस्था में torsional प्रतिकर्षण कम और ऊर्जा न्यूनतम होती है।'
    },
    {
      prompt: 'First electron gain enthalpy is exothermic for a species when / किस प्रजाति के लिए प्रथम इलेक्ट्रॉन-ग्रहण एन्थैल्पी ऊष्माक्षेपी है?',
      options: ['The change releases energy and ΔH is negative / प्रक्रिया में ऊर्जा निकलती है और ΔH ऋणात्मक है', 'The change always absorbs energy / प्रक्रिया सदैव ऊर्जा absorbs करे', 'The atom has no nucleus / परमाणु का नाभिक न हो', 'The electron cannot occupy an orbital / इलेक्ट्रॉन कक्षक में न जा सके'],
      answerIndex: 0,
      explanation: 'Exothermic electron addition has a negative enthalpy change. / ऊष्माक्षेपी इलेक्ट्रॉन ग्रहण में एन्थैल्पी परिवर्तन ऋणात्मक होता है।'
    }
  ],
  Mathematics: [
    {
      prompt: 'The limit of (3n+1)/(2n−1) as n→∞ is / n→∞ पर (3n+1)/(2n−1) की सीमा है',
      options: ['3/2', '2/3', '1', '0'],
      answerIndex: 0,
      explanation: 'Divide numerator and denominator by n; the limit is 3/2. / अंश-हर को n से भाग देने पर सीमा 3/2 है।'
    },
    {
      prompt: 'The sum 3+3/2+3/4+… equals / 3+3/2+3/4+… का योग है',
      options: ['3', '6', '9', 'Diverges / अपसारी'],
      answerIndex: 1,
      explanation: 'This is a geometric series with a=3, r=1/2; S=a/(1−r)=6. / a=3 और r=1/2 से S=6।'
    },
    {
      prompt: '∫₀¹∫₀ˣ 1 dy dx equals / ∫₀¹∫₀ˣ 1 dy dx का मान है',
      options: ['1/2', '1', '2', 'π'],
      answerIndex: 0,
      explanation: 'The inner integral is x; ∫₀¹x dx=1/2, the triangular region’s area. / भीतरी समाकल x और बाहरी समाकल 1/2 है।'
    },
    {
      prompt: 'The fourth derivative of cos(3x) is / cos(3x) का चौथा अवकलज है',
      options: ['81 cos(3x)', '9 cos(3x)', '81 sin(3x)', '−27 sin(3x)'],
      answerIndex: 0,
      explanation: 'Each derivative contributes a factor 3 and advances phase by π/2; after four derivatives the phase returns. / चार अवकलनों में 3⁴ गुणक और मूल phase लौटता है।'
    },
    {
      prompt: 'The area enclosed by r=a(1+cosθ), a>0, is / r=a(1+cosθ), a>0 से घिरा क्षेत्रफल है',
      options: ['πa²', '3πa²/2', '2πa²', 'πa²/2'],
      answerIndex: 1,
      explanation: 'Use A=(1/2)∫₀²πr²dθ and integrate (1+cosθ)² to obtain 3πa²/2. / ध्रुवीय क्षेत्रफल सूत्र से 3πa²/2 मिलता है।'
    },
    {
      prompt: 'For A=(1,2,3) and B=(2,0,−1), A×B is / A=(1,2,3), B=(2,0,−1) के लिए A×B है',
      options: ['(−2,7,−4)', '(2,7,4)', '(−2,−7,4)', '(0,0,0)'],
      answerIndex: 0,
      explanation: 'Expand the determinant: (2·−1−3·0, 3·2−1·−1, 1·0−2·2)=(−2,7,−4). / determinant विस्तार से (−2,7,−4) मिलता है।'
    },
    {
      prompt: 'The p-series Σ1/n² / p-श्रेणी Σ1/n²',
      options: ['Converges / अभिसारी', 'Diverges / अपसारी', 'Alternates / एकांतर है', 'Has no terms / पदहीन है'],
      answerIndex: 0,
      explanation: 'A p-series converges when p>1; here p=2. / p>1 होने से यह अभिसारी है।'
    },
    {
      prompt: 'The scalar triple product gives the / scalar triple गुणनफल देता है',
      options: ['Signed volume / चिह्नित आयतन', 'Curve length / वक्र लंबाई', 'Derivative / अवकलज', 'Surface normal only / केवल अभिलंब'],
      answerIndex: 0,
      explanation: 'A·(B×C) is the oriented volume of the parallelepiped. / A·(B×C) समांतरषट्फलक का उन्मुख आयतन है।'
    },
    {
      prompt: 'The degree-2 Maclaurin polynomial of eˣ is / eˣ का घात-2 मैक्लॉरिन बहुपद है',
      options: ['1+x+x²/2', '1+x²', 'x+x²/2', '1−x+x²/2'],
      answerIndex: 0,
      explanation: 'At zero, the first three derivatives of eˣ are all 1. / शून्य पर eˣ के पहले तीन अवकलज 1 हैं।'
    },
    {
      prompt: 'For f(x)=sin(x²), f′(x) is / f(x)=sin(x²) का f′(x) है',
      options: ['2x cos(x²)', 'cos(2x)', '2x sin(x²)', '−sin(x²)'],
      answerIndex: 0,
      explanation: 'Apply the chain rule: cos(x²)·2x. / श्रृंखला नियम से cos(x²)·2x।'
    },
    {
      prompt: 'In a double integral, reversing the order requires / द्वि-समाकल का क्रम बदलने के लिए',
      options: ['Re-describing the same region with new bounds / उसी क्षेत्र की नई सीमाएँ लिखना', 'Changing the integrand arbitrarily / समाकल्य मनमाने ढंग से बदलना', 'Dropping one variable / एक चर हटाना', 'Always multiplying by 2 / सदैव 2 से गुणा'],
      answerIndex: 0,
      explanation: 'Bounds must describe exactly the same region in the new order. / नई सीमाएँ ठीक उसी क्षेत्र का वर्णन करें।'
    },
    {
      prompt: 'The volume element in spherical coordinates (θ from +z) is / spherical निर्देशांकों में आयतन अवयव (θ, +z से)',
      options: ['r² sinθ dr dθ dφ', 'r dr dθ dφ', 'r² dr dθ dφ', 'sinθ dr dθ dφ'],
      answerIndex: 0,
      explanation: 'The spherical Jacobian is r²sinθ. / spherical Jacobian r²sinθ है।'
    }
  ]
};

const mathematicsGuideBankBlocks = [
  ...bilingualBlocks('heading', 'Original Mathematics question bank', 'मौलिक गणित प्रश्न-संग्रह',
    'This bank follows the topic scope already present in this provisional guide. Questions are original practice, not claimed as verbatim examination questions or previous-year questions.',
    'यह प्रश्न-संग्रह मौजूदा provisional guide के विषयों पर आधारित मौलिक अभ्यास है; इसे मूल परीक्षा-पाठ या पिछले वर्ष के प्रश्न नहीं बताया गया है।'),
  ...bilingualBlocks('heading', 'Very short answers with keys', 'अति लघु प्रश्न उत्तर सहित',
    '1. Define a convergent sequence. Answer: for every ε>0, all sufficiently late terms lie within ε of a fixed limit L. 2. State the infinite geometric-series condition. Answer: |r|<1. 3. What does A·B represent? Answer: a scalar projection/alignment measure. 4. State the double-integral area formula. Answer: Area(R)=∬R 1 dA.',
    '1. अभिसारी अनुक्रम: हर ε>0 के लिए पर्याप्त बड़े n पर पद किसी सीमा L से ε से कम दूर हों। 2. अनंत गुणोत्तर श्रेणी की शर्त: |r|<1। 3. A·B क्या बताता है? अदिश projection/alignment। 4. द्वि-समाकल से क्षेत्रफल: Area(R)=∬R 1 dA।'),
  ...bilingualBlocks('heading', 'Short answers with explanations', 'लघु प्रश्न व्याख्या सहित',
    '1. Why does a_n→0 not prove Σa_n converges? It is necessary but not sufficient; the harmonic series is a counterexample. 2. Distinguish an absolute and conditional series. Absolute convergence means Σ|a_n| converges; conditional convergence means Σa_n converges but Σ|a_n| does not. 3. Why is the Jacobian r²sinθ used in spherical coordinates? It accounts for radial length and the two angular arc scales. 4. How do you test an implicit curve point for a singular candidate? Solve F=F_x=F_y=0, then inspect the lowest-degree nonzero terms.',
    '1. a_n→0 से Σa_n का अभिसरण क्यों सिद्ध नहीं? यह आवश्यक है, पर्याप्त नहीं; harmonic series इसका उदाहरण है। 2. निरपेक्ष अभिसरण में Σ|a_n| अभिसारी है; सप्रतिबंध अभिसरण में Σa_n अभिसारी पर Σ|a_n| अपसारी है। 3. spherical निर्देशांकों में r²sinθ Jacobian radial तथा कोणीय arc scales से आता है। 4. निहित वक्र का singular candidate पाने को F=F_x=F_y=0 हल कर न्यूनतम घात के अशून्य पद जाँचें।'),
  ...bilingualBlocks('heading', 'Long-answer prompts with model-answer outlines', 'दीर्घ प्रश्न आदर्श उत्तर रूपरेखा सहित',
    '1. Derive log(1+x)=x−x²/2+x³/3−… . Model answer: begin with 1/(1+t)=1−t+t²−… for |t|<1; integrate term by term from 0 to x; state convergence interval −1<x≤1 and explain the endpoint checks. 2. State and apply Cauchy’s mean value theorem. Model answer: require f,g continuous on [a,b] and differentiable on (a,b); then some c satisfies [f(b)−f(a)]g′(c)=[g(b)−g(a)]f′(c). Verify hypotheses before substitution. 3. Set up the area of a planar region with a double integral. Model answer: describe R with correct bounds, integrate 1 over R, and if using polar coordinates include dA=r dr dθ; confirm the bounds cover the region once.',
    '1. log(1+x)=x−x²/2+x³/3−… निकालें। आदर्श उत्तर: |t|<1 पर 1/(1+t)=1−t+t²−… लिखें; 0 से x तक पदशः समाकलन करें; −1<x≤1 अभिसरण अंतराल और सिरा-जाँच बताएँ। 2. कॉशी मध्यमान प्रमेय लिखें/लगाएँ। f,g का [a,b] पर सतत और (a,b) पर अवकलनीय होना चाहिए; तब किसी c पर [f(b)−f(a)]g′(c)=[g(b)−g(a)]f′(c)। लगाने से पहले शर्तें जाँचें। 3. द्वि-समाकल से क्षेत्रफल लिखें। R की सही सीमाएँ तय करें, 1 का समाकल लें; ध्रुवीय निर्देशांकों में dA=r dr dθ लगाएँ और जाँचें कि क्षेत्र एक बार गिना गया है।'),
  ...bilingualBlocks('heading', 'Numerical problems with step-by-step solutions', 'चरणबद्ध हल सहित संख्यात्मक प्रश्न',
    'These worked problems provide an answer and the reasoning steps rather than only a final value.',
    'इन हलों में केवल अंतिम मान नहीं, बल्कि समाधान के चरण भी दिए गए हैं।'),
  ...bilingualBlocks('example', '1. Sequence limit / अनुक्रम सीमा',
    '1. अनुक्रम सीमा / 1. Sequence limit',
    'Find lim (3n+1)/(2n−1). Step 1: Divide top and bottom by n. Step 2: obtain (3+1/n)/(2−1/n). Step 3: let n→∞, giving 3/2.',
    'lim (3n+1)/(2n−1) निकालें। चरण 1: अंश और हर को n से भाग दें। चरण 2: (3+1/n)/(2−1/n)। चरण 3: n→∞ पर सीमा 3/2।'),
  ...bilingualBlocks('example', '2. Infinite geometric series / अनंत गुणोत्तर श्रेणी',
    '2. अनंत गुणोत्तर श्रेणी / 2. Infinite geometric series',
    'Sum 3+3/2+3/4+…. Here a=3 and r=1/2. Since |r|<1, S=a/(1−r)=3/(1−1/2)=6.',
    '3+3/2+3/4+… का योग निकालें। a=3, r=1/2 और |r|<1। अतः S=a/(1−r)=3/(1−1/2)=6।'),
  ...bilingualBlocks('example', '3. Triangular double integral / त्रिभुज पर द्वि-समाकल',
    '3. त्रिभुज पर द्वि-समाकल / 3. Triangular double integral',
    'Evaluate ∫₀¹∫₀ˣ 1 dy dx. Step 1: the inner integral is [y]₀ˣ=x. Step 2: integrate ∫₀¹x dx=[x²/2]₀¹=1/2. This equals the triangle area.',
    '∫₀¹∫₀ˣ 1 dy dx निकालें। चरण 1: भीतरी समाकल [y]₀ˣ=x। चरण 2: ∫₀¹x dx=[x²/2]₀¹=1/2। यही त्रिभुज का क्षेत्रफल है।'),
  ...bilingualBlocks('example', '4. Fourth derivative of cos(3x) / cos(3x) का चौथा अवकलज',
    '4. cos(3x) का चौथा अवकलज / 4. Fourth derivative of cos(3x)',
    'Differentiate successively: −3sin(3x), −9cos(3x), 27sin(3x), 81cos(3x). Therefore d⁴/dx⁴ cos(3x)=81cos(3x). Each differentiation contributes a factor 3.',
    'क्रमशः अवकलन: −3sin(3x), −9cos(3x), 27sin(3x), 81cos(3x)। अतः d⁴/dx⁴ cos(3x)=81cos(3x)। हर अवकलन में 3 का गुणक आता है।'),
  ...bilingualBlocks('example', '5. Area of an illustrative cardioid / उदाहरणार्थ कार्डियोइड का क्षेत्रफल',
    '5. उदाहरणार्थ कार्डियोइड का क्षेत्रफल / 5. Area of an illustrative cardioid',
    'For r=a(1+cosθ), integrate A=(1/2)∫₀²πr²dθ=(a²/2)∫₀²π(1+2cosθ+cos²θ)dθ. The terms integrate to 2π, 0, and π, so A=3πa²/2. This is an illustrative standard cardioid because the source paper equation is unavailable.',
    'r=a(1+cosθ) के लिए A=(1/2)∫₀²πr²dθ=(a²/2)∫₀²π(1+2cosθ+cos²θ)dθ। पदों के समाकल 2π, 0 और π हैं, अतः A=3πa²/2। मूल प्रश्नपत्र का समीकरण न मिलने से यह मानक उदाहरण है।'),
  ...bilingualBlocks('example', '6. Vector cross product / सदिश क्रॉस गुणनफल',
    '6. सदिश क्रॉस गुणनफल / 6. Vector cross product',
    'For A=(1,2,3), B=(2,0,−1), expand A×B=(2·−1−3·0, 3·2−1·−1, 1·0−2·2)=(−2,7,−4). Check orthogonality: A·(A×B)=−2+14−12=0.',
    'A=(1,2,3), B=(2,0,−1) पर A×B=(2·−1−3·0, 3·2−1·−1, 1·0−2·2)=(−2,7,−4)। जाँच: A·(A×B)=−2+14−12=0।'),
  ...bilingualBlocks('heading', 'Chapter practice test with answer key', 'उत्तर-कुंजी सहित अध्याय अभ्यास-परीक्षा',
    '1. Find the sum of 1+1/2+1/4+… . Answer: 2, since a=1 and r=1/2. 2. Evaluate ∫₀¹2x dx. Answer: [x²]₀¹=1. 3. Find the area under y=1 on 0≤x≤3. Answer: ∫₀³1 dx=3. 4. State the condition for using the usual spherical volume element. Answer: with θ measured from +z and azimuth φ, dV=r²sinθ dr dθ dφ.',
    '1. 1+1/2+1/4+… का योग 2 है (a=1,r=1/2)। 2. ∫₀¹2x dx=[x²]₀¹=1। 3. 0≤x≤3 पर y=1 के नीचे क्षेत्रफल ∫₀³1 dx=3। 4. +z से θ और azimuth φ लेने पर spherical आयतन अवयव dV=r²sinθ dr dθ dφ है।')
];

const mathematicsLongAnswerSolutions = [
  ...bilingualBlocks('heading', 'Fully worked long-answer model solutions', 'दीर्घ प्रश्नों के पूर्ण आदर्श हल',
    'These complete solutions demonstrate the reasoning and conditions expected in an extended response.',
    'इन पूर्ण हलों में विस्तृत उत्तर के लिए आवश्यक तर्क और शर्तें दिखाई गई हैं।'),
  ...bilingualBlocks('example', '1. Derive the Maclaurin series for log(1+x)', '1. log(1+x) की मैक्लॉरिन श्रेणी निकालें',
    'For |t|<1, the geometric series gives 1/(1+t)=1−t+t²−t³+… . Integrate from 0 to x (termwise on compact subintervals of |x|<1): log(1+x)=x−x²/2+x³/3−x⁴/4+… . The radius of convergence is 1. At x=1 the alternating harmonic series converges to log 2, so the real interval is −1<x≤1. At x=−1 the series diverges and log(0) is undefined.',
    '|t|<1 पर गुणोत्तर श्रेणी से 1/(1+t)=1−t+t²−t³+…। 0 से x तक समाकलन करें (|x|<1 के संहत उप-अंतराल पर पदशः समाकलन वैध है): log(1+x)=x−x²/2+x³/3−x⁴/4+…। अभिसरण त्रिज्या 1 है। x=1 पर एकांतर हार्मोनिक श्रेणी log 2 पर अभिसरित होती है, अतः वास्तविक अंतराल −1<x≤1 है। x=−1 पर श्रेणी अपसारी है और log(0) अपरिभाषित है।'),
  ...bilingualBlocks('example', '2. Apply Cauchy’s mean value theorem', '2. कॉशी मध्यमान प्रमेय लागू करें',
    'Let f(x)=x² and g(x)=x on [1,3]. Both are continuous on [1,3] and differentiable on (1,3), so the theorem applies. For some c∈(1,3), [f(3)−f(1)]g′(c)=[g(3)−g(1)]f′(c). Substitute f(3)−f(1)=8, g′(c)=1, g(3)−g(1)=2, and f′(c)=2c: 8=4c, hence c=2, which lies in (1,3).',
    '[1,3] पर f(x)=x² और g(x)=x लें। दोनों [1,3] पर सतत और (1,3) पर अवकलनीय हैं, इसलिए प्रमेय लागू है। किसी c∈(1,3) पर [f(3)−f(1)]g′(c)=[g(3)−g(1)]f′(c)। f(3)−f(1)=8, g′(c)=1, g(3)−g(1)=2 और f′(c)=2c रखने पर 8=4c, अतः c=2, जो (1,3) में है।'),
  ...bilingualBlocks('example', '3. Reverse and evaluate a double integral', '3. द्वि-समाकल का क्रम बदलकर मान निकालें',
    'The region is 0≤y≤x≤1. With vertical slices, ∫₀¹∫₀ˣ1 dy dx=∫₀¹x dx=1/2. For horizontal slices, y ranges from 0 to 1 and x ranges from y to 1. Thus ∫₀¹∫ᵧ¹1 dx dy=∫₀¹(1−y)dy=[y−y²/2]₀¹=1/2. Both orders describe the same triangular region and give its area.',
    'क्षेत्र 0≤y≤x≤1 है। ऊर्ध्वाधर slices में ∫₀¹∫₀ˣ1 dy dx=∫₀¹x dx=1/2। क्षैतिज slices में y की सीमा 0 से 1 और x की सीमा y से 1 है। इसलिए ∫₀¹∫ᵧ¹1 dx dy=∫₀¹(1−y)dy=[y−y²/2]₀¹=1/2। दोनों क्रम उसी त्रिभुजीय क्षेत्र का वर्णन कर उसका क्षेत्रफल देते हैं।')
];

export function seedExamTopicGuides(db, courseId) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const getSubject = db.prepare(`SELECT s.id FROM subjects s
      JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name=?`);
    const findUnit = db.prepare('SELECT id FROM units WHERE subject_id=? AND name=?');
    const insertUnit = db.prepare('INSERT INTO units(subject_id,name,position) VALUES(?,?,0)');
    const findTopic = db.prepare('SELECT id FROM topics WHERE unit_id=? AND name=?');
    const insertTopic = db.prepare('INSERT INTO topics(unit_id,name,position) VALUES(?,?,0)');
    const findNote = db.prepare('SELECT id FROM notes WHERE topic_id=? AND title=? LIMIT 1');
    const insertNote = db.prepare(`INSERT INTO notes(topic_id,title,language,content,status,syllabus_status)
      VALUES(?,?,'both',?,'published','provisional')`);
    const findPaper = db.prepare(`SELECT id FROM syllabus_papers WHERE subject_id=?
      ORDER BY CASE verification_status WHEN 'verified' THEN 0 WHEN 'provisional' THEN 1 ELSE 2 END,id LIMIT 1`);
    const insertResource = db.prepare(`INSERT INTO syllabus_resources(paper_id,resource_type,label,resource_url)
      SELECT ?,'notes',?,? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_resources WHERE paper_id=? AND resource_type='notes' AND resource_url=?
      )`);
    const findQuestion = db.prepare('SELECT id FROM questions WHERE note_id=? AND prompt=?');
    const insertQuestion = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
      VALUES(?,?,?,?,?,?,?)`);
    const updateNoteContent = db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?');

    for (const guide of guides) {
      const subject = getSubject.get(courseId, guide.subject);
      if (!subject) throw new Error(`Missing Semester 1 subject: ${guide.subject}`);

      let unit = findUnit.get(subject.id, guide.unit);
      if (!unit) {
        const result = insertUnit.run(subject.id, guide.unit);
        unit = { id: result.lastInsertRowid };
      }
      let topic = findTopic.get(unit.id, guide.topic);
      if (!topic) {
        const result = insertTopic.run(unit.id, guide.topic);
        topic = { id: result.lastInsertRowid };
      }

      let note = findNote.get(topic.id, guide.title);
      if (!note) {
        const content = [...guide.content, ...workedExamples[guide.subject]];
        const result = insertNote.run(topic.id, guide.title, JSON.stringify(content));
        note = { id: result.lastInsertRowid };
      }
      if (guide.subject === 'Mathematics') {
        const current = db.prepare('SELECT content FROM notes WHERE id=?').get(note.id);
        const blocks = JSON.parse(current.content);
        const marker = 'Mathematics guide question bank v1';
        const bankAlreadySeeded = blocks.some((block) => block.bankMarker === marker);
        if (!bankAlreadySeeded) {
          const [bankHeading, ...bankBlocks] = mathematicsGuideBankBlocks;
          updateNoteContent.run(JSON.stringify([
            ...blocks,
            { ...bankHeading, bankMarker: marker },
            ...bankBlocks
          ]), note.id);
        }
        if (!bankAlreadySeeded) {
          for (const question of questionBanks.Mathematics) {
            if (findQuestion.get(note.id, question.prompt)) continue;
            insertQuestion.run(subject.id, note.id, question.prompt, JSON.stringify(question.options),
              question.answerIndex, question.explanation, 'medium');
          }
        }
        const updatedBlocks = JSON.parse(db.prepare('SELECT content FROM notes WHERE id=?').get(note.id).content);
        const longAnswerMarker = 'Mathematics guide long answers v1';
        if (!updatedBlocks.some((block) => block.bankMarker === longAnswerMarker)) {
          const [solutionsHeading, ...solutionBlocks] = mathematicsLongAnswerSolutions;
          updateNoteContent.run(JSON.stringify([
            ...updatedBlocks,
            { ...solutionsHeading, bankMarker: longAnswerMarker },
            ...solutionBlocks
          ]), note.id);
        }
      }

      const paper = findPaper.get(subject.id);
      if (paper) {
        insertResource.run(paper.id, `Provisional topic guide: ${guide.title}`,
          `/notes/${note.id}`, paper.id, `/notes/${note.id}`);
      }

      if (guide.subject === 'Mathematics') continue;
      for (const question of questionBanks[guide.subject] || []) {
        if (findQuestion.get(note.id, question.prompt)) continue;
        insertQuestion.run(subject.id, note.id, question.prompt, JSON.stringify(question.options),
          question.answerIndex, question.explanation, 'medium');
      }
    }

    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}
