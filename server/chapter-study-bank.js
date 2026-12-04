function dualBlock(type, title, hindiTitle, english, hindi, extra = {}) {
  if (type === 'heading') {
    return [
      { type: 'heading', text: `${title} | ${hindiTitle}` },
      { type: 'text', text: english, language: 'en' },
      { type: 'text', text: hindi, language: 'hi' }
    ];
  }
  return [
    { type, title, text: english, language: 'en', ...extra },
    { type, title: hindiTitle, text: hindi, language: 'hi', ...extra }
  ];
}

function formula(label, hindiLabel, latex) {
  return { type: 'formula', label: `${label} / ${hindiLabel}`, latex };
}

const chapters = [
  {
    unit: 'Unit III',
    title: 'Unit III: Mean value theorems, Taylor series and partial differentiation',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'This chapter connects derivatives with global change, local approximation, repeated differentiation, and functions of several variables. Learn to verify theorem hypotheses, state a remainder, and distinguish a Taylor polynomial from an infinite series.',
        'यह अध्याय अवकलज को वैश्विक परिवर्तन, स्थानीय सन्निकटन, बार-बार अवकलन और बहुचर फलनों से जोड़ता है। प्रमेय की शर्तें जाँचें, शेष पद लिखें, और टेलर बहुपद तथा अनंत श्रेणी में अंतर समझें।'),
      ...dualBlock('heading', 'Core ideas and proof sketches', 'मुख्य अवधारणाएँ और प्रमाण-रूपरेखा',
        'Rolle’s theorem requires continuity on [a,b], differentiability on (a,b), and equal endpoint values; it then gives f′(c)=0. Lagrange’s mean value theorem follows by subtracting the secant line: g(x)=f(x)-f(a)-[(f(b)-f(a))/(b-a)](x-a). Since g(a)=g(b)=0, Rolle gives g′(c)=0, which is the required slope identity. Taylor’s theorem is a finite formula with a remainder; a series representation additionally needs convergence and equality. For differentiable homogeneous F of degree r, F(tx,ty)=t^rF(x,y); differentiating in t at t=1 yields xF_x+yF_y=rF.',
        'रोल के प्रमेय में [a,b] पर सततता, (a,b) पर अवकलनीयता और f(a)=f(b) चाहिए; निष्कर्ष f′(c)=0 है। लैग्रांज प्रमेय के लिए secant रेखा घटाएँ: g(x)=f(x)-f(a)-[(f(b)-f(a))/(b-a)](x-a)। g(a)=g(b)=0 होने से रोल प्रमेय g′(c)=0 देता है, जिससे आवश्यक ढाल-संबंध मिलता है। टेलर प्रमेय शेष पद सहित सीमित सूत्र है; अनंत श्रेणी के लिए अभिसरण और फलन से समानता भी चाहिए। r घात के समघात F में F(tx,ty)=t^rF(x,y); t=1 पर अवकलन से xF_x+yF_y=rF मिलता है।'),
      formula('Taylor formula at a', 'a पर टेलर सूत्र',
        'f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x)'),
      formula('Leibniz rule for the nth derivative', 'nवें अवकलज का लाइबनिट्ज नियम',
        '\\frac{d^n}{dx^n}(uv)=\\sum_{k=0}^{n}\\binom{n}{k}u^{(k)}v^{(n-k)}'),
      ...dualBlock('example', 'Basic: a second-order Maclaurin approximation', 'आधारभूत: द्वितीय कोटि मैक्लॉरिन सन्निकटन',
        'For e^0.2, use 1+x+x^2/2 at x=0.2: 1+0.2+0.02=1.22. The next term is 0.2^3/6=0.001333..., so the approximation is low by about 0.0014. Do not treat a truncated polynomial as an exact identity.',
        'e^0.2 के लिए x=0.2 पर 1+x+x^2/2 लें: 1+0.2+0.02=1.22। अगला पद 0.2^3/6=0.001333... है, इसलिए सन्निकटन लगभग 0.0014 कम है। सीमित बहुपद को सटीक पहचान न मानें।'),
      ...dualBlock('example', 'Intermediate: Euler theorem check', 'मध्यम: यूलर प्रमेय की जाँच',
        'Let F(x,y)=x^2+3xy+y^2, homogeneous of degree 2. F_x=2x+3y and F_y=3x+2y. Thus xF_x+yF_y=2x^2+6xy+2y^2=2F, as Euler’s theorem predicts.',
        'F(x,y)=x^2+3xy+y^2 लें; यह 2 घात का समघात फलन है। F_x=2x+3y और F_y=3x+2y। अतः xF_x+yF_y=2x^2+6xy+2y^2=2F, जैसा यूलर प्रमेय कहता है।'),
      ...dualBlock('example', 'Exam-level: Taylor polynomial with a remainder bound', 'परीक्षा-स्तर: शेष-पद सीमा सहित टेलर बहुपद',
        'For e^0.2 through degree 3, P_3=1+0.2+0.2^2/2+0.2^3/6=1.221333... . Taylor’s Lagrange remainder satisfies |R_3|≤e^0.2(0.2)^4/4!<0.000082. Therefore the stated approximation has an explicit error bound.',
        'e^0.2 के लिए घात 3 तक P_3=1+0.2+0.2^2/2+0.2^3/6=1.221333...। लैग्रांज शेष-पद से |R_3|≤e^0.2(0.2)^4/4!<0.000082। इसलिए सन्निकटन की त्रुटि-सीमा स्पष्ट है।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: State Rolle’s endpoint condition. Answer: f(a)=f(b). Short: Why does a Taylor answer include R_n? Answer: It records the error between f and its degree-n polynomial. Numerical: Find the degree-2 Maclaurin polynomial of cos x and evaluate it at 0.1: 1-x^2/2 gives 0.995. Long/model answer: Prove Euler’s theorem by differentiating F(tx,ty)=t^rF(x,y) with respect to t and setting t=1; state differentiability and homogeneity assumptions. Application: Estimate a small change in a measured quantity with a Taylor polynomial and report the remainder bound. These are newly written practice questions, not previous-year questions.',
        'अति लघु: रोल प्रमेय की सिरा-शर्त लिखें। उत्तर: f(a)=f(b)। लघु: टेलर उत्तर में R_n क्यों लिखते हैं? उत्तर: यह फलन और घात-n बहुपद के बीच त्रुटि बताता है। संख्यात्मक: cos x का घात-2 मैक्लॉरिन बहुपद और x=0.1 पर मान निकालें: 1-x^2/2 से 0.995। दीर्घ/आदर्श उत्तर: F(tx,ty)=t^rF(x,y) का t के सापेक्ष अवकलन करके t=1 रखें; समघातता और अवकलनीयता की शर्तें लिखें। अनुप्रयोग: मापी गई छोटी मात्रा-परिवर्तन का टेलर बहुपद से अनुमान लगाएँ और शेष-पद सीमा दें। ये नए अभ्यास प्रश्न हैं, पिछले वर्ष के प्रश्न नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For f(x)=x^2 on [0,2], Lagrange gives c with 2c=(4-0)/2=2, so c=1. 2) For F=x^3+y^3, degree 3 gives xF_x+yF_y=3x^3+3y^3=3F. Check theorem assumptions before using either result.',
        '1) f(x)=x^2, [0,2] पर लैग्रांज से 2c=(4-0)/2=2, अतः c=1। 2) F=x^3+y^3, घात 3 है; xF_x+yF_y=3x^3+3y^3=3F। परिणाम लगाने से पहले प्रमेय की शर्तें जाँचें।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Rolle: equal endpoint values imply a stationary point. Lagrange: derivative equals a secant slope somewhere. Taylor: polynomial plus remainder. Leibniz: binomial coefficients distribute repeated derivatives. Euler: xF_x+yF_y=rF for degree-r homogeneous F. Exam duration, marks, sections, and unit weightage are pending official paper verification.',
        'रोल: सिरों के समान मान से बीच में स्थिर बिंदु। लैग्रांज: कहीं अवकलज secant ढाल के बराबर। टेलर: बहुपद और शेष पद। लाइबनिट्ज: बार-बार अवकलन में द्विपद गुणांक। यूलर: घात-r समघात F के लिए xF_x+yF_y=rF। परीक्षा-अवधि, अंक, खंड और इकाई-भार आधिकारिक प्रश्नपत्र सत्यापन तक लंबित हैं।')
    ],
    questions: [
      { prompt: 'For a differentiable homogeneous function F of degree r, Euler’s identity is / r घात के समघात फलन F के लिए यूलर पहचान है', options: ['xF_x+yF_y=rF', 'F_x+F_y=r', 'xF_x-yF_y=F', 'F_xF_y=F'], answer: 0, explanation: 'Differentiate F(tx,ty)=t^rF(x,y) with respect to t at t=1. / समघात पहचान को t के सापेक्ष अवकलित कर t=1 रखें।' },
      { prompt: 'The Lagrange remainder in Taylor’s theorem measures / टेलर प्रमेय में लैग्रांज शेष-पद बताता है', options: ['The exact derivative', 'The error after truncation', 'The interval length', 'The radius of curvature'], answer: 1, explanation: 'It is the difference between the function value and its degree-n Taylor polynomial. / यह फलन और घात-n टेलर बहुपद का अंतर है।' },
      { prompt: 'If f is continuous on [a,b], differentiable on (a,b), and f(a)=f(b), the theorem gives / यदि f सतत, भीतर अवकलनीय और f(a)=f(b), तो प्रमेय देता है', options: ['A point c with f′(c)=0', 'A maximum at every point', 'A Taylor series valid everywhere', 'f′(a)=f′(b)'], answer: 0, explanation: 'These are precisely the hypotheses and conclusion of Rolle’s theorem. / यही रोल प्रमेय की शर्तें और निष्कर्ष हैं।' }
    ]
  },
  {
    unit: 'Unit IV',
    title: 'Unit IV: Curve tracing and differential geometry basics',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Curve tracing combines algebra, limits, and derivatives to create a justified sketch. Find tangent and normal directions, curvature, asymptote candidates, concavity changes, and singular points in Cartesian, parametric, or polar form.',
        'वक्र-अनुरेखण में बीजीय विधि, सीमाएँ और अवकलज मिलाकर प्रमाणित रेखाचित्र बनता है। कार्तीय, प्राचलिक या ध्रुवीय रूप में स्पर्शरेखा, अभिलंब, वक्रता, अनन्तस्पर्शी, अवतलता और विशेष बिंदु जाँचें।'),
      ...dualBlock('heading', 'Method and key results', 'विधि और मुख्य परिणाम',
        'For y=f(x), slope is y′ and curvature is |y″|/(1+y′^2)^(3/2). For x=x(t), y=y(t), slope is y′(t)/x′(t) when x′ is nonzero; if x′=0, inspect the tangent vector instead. An inflection requires a change of concavity, not merely y″=0. An asymptote is established by a limit, not by a large plotted value. For a regular plane curve, the evolute is the locus of curvature centres; the involute is traced by unwinding a taut string.',
        'y=f(x) के लिए ढाल y′ और वक्रता |y″|/(1+y′^2)^(3/2) है। x=x(t), y=y(t) में x′ अशून्य होने पर ढाल y′(t)/x′(t) है; x′=0 पर स्पर्शरेखा सदिश जाँचें। वक्रांत के लिए अवतलता बदलनी चाहिए; केवल y″=0 पर्याप्त नहीं। अनन्तस्पर्शी सीमा से सिद्ध होता है, बड़े आलेखित मान से नहीं। नियमित समतलीय वक्र का evolute वक्रता-केंद्रों का पथ और involute तनी डोरी खोलने से बना पथ है।'),
      formula('Curvature of a graph', 'ग्राफ की वक्रता',
        '\\kappa=\\frac{|y^{\\prime\\prime}|}{(1+(y^{\\prime})^2)^{3/2}}'),
      formula('Parametric curvature', 'प्राचलिक वक्रता',
        '\\kappa=\\frac{|x^{\\prime}y^{\\prime\\prime}-y^{\\prime}x^{\\prime\\prime}|}{((x^{\\prime})^2+(y^{\\prime})^2)^{3/2}}'),
      { type: 'diagram', title: 'Curve tangent and curvature', text: 'A parabola and tangent show local slope; curvature is the rate of turning of the unit tangent per unit arc length.' },
      ...dualBlock('example', 'Basic: tangent and normal', 'आधारभूत: स्पर्शरेखा और अभिलंब',
        'For y=x^2 at (1,1), y′=2, so the tangent is y-1=2(x-1). The normal slope is -1/2, giving y-1=-(x-1)/2.',
        'y=x^2 पर (1,1) में y′=2, अतः स्पर्शरेखा y-1=2(x-1)। अभिलंब की ढाल -1/2 है, इसलिए y-1=-(x-1)/2।'),
      ...dualBlock('example', 'Intermediate: parametric curve and curvature', 'मध्यम: प्राचलिक वक्र और वक्रता',
        'For x=t, y=t^2 at t=1, velocity is (1,2), hence slope 2 and point (1,1). The parametric curvature is |1·2-2·0|/(1+4)^(3/2)=2/(5√5).',
        'x=t, y=t^2 में t=1 पर वेग (1,2), इसलिए ढाल 2 और बिंदु (1,1)। प्राचलिक वक्रता |1·2-2·0|/(1+4)^(3/2)=2/(5√5) है।'),
      ...dualBlock('example', 'Exam-level: trace y=x^3', 'परीक्षा-स्तर: y=x^3 का अनुरेखण',
        'The curve is odd and passes through the origin. y′=3x^2≥0, with a horizontal tangent at 0; y″=6x changes sign from negative to positive, so the origin is an inflection. There are no finite asymptotes because the polynomial grows without bound.',
        'वक्र विषम है और मूल से गुजरता है। y′=3x^2≥0 तथा मूल पर क्षैतिज स्पर्शरेखा है; y″=6x का चिह्न बदलता है, इसलिए मूल वक्रांत है। बहुपद अनन्त पर बढ़ता है, अतः कोई सीमित अनन्तस्पर्शी नहीं।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Define curvature. Answer: turning rate of the unit tangent per arc length. Short: Why is y″(a)=0 not sufficient for inflection? Answer: concavity must change across a. Numerical: For y=x^2 at x=1, find κ=2/(1+4)^(3/2)=2/(5√5). Long/model: For a curve, present domain, symmetry, intercepts, tangent/critical points, asymptotes by limits, concavity, and a labeled sketch. Application: Explain why a road curve with smaller radius has greater curvature. These are original practice, not PYQs.',
        'अति लघु: वक्रता परिभाषित करें। उत्तर: चाप-लंबाई के सापेक्ष इकाई स्पर्शरेखा की दिशा-परिवर्तन दर। लघु: y″(a)=0 से वक्रांत क्यों सिद्ध नहीं? उत्तर: a के दोनों ओर अवतलता बदलनी चाहिए। संख्यात्मक: y=x^2, x=1 पर κ=2/(1+4)^(3/2)=2/(5√5)। दीर्घ/आदर्श: प्रांत, सममिति, अंतःखंड, स्पर्शरेखा/स्थिर बिंदु, सीमा से अनन्तस्पर्शी, अवतलता और नामांकित रेखाचित्र क्रम से दें। अनुप्रयोग: छोटे त्रिज्या वाले सड़क मोड़ की वक्रता अधिक क्यों है? ये मौलिक अभ्यास हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For x=t^2, y=t^3 at t=1, dy/dx=(3t^2)/(2t)=3/2. 2) For y=x^4, y″=12x^2≥0 on both sides of zero, so (0,0) is not an inflection despite y″(0)=0.',
        '1) x=t^2, y=t^3 में t=1 पर dy/dx=(3t^2)/(2t)=3/2। 2) y=x^4 में y″=12x^2 दोनों ओर अशून्य-ऋणात्मक है; इसलिए y″(0)=0 होने पर भी (0,0) वक्रांत नहीं।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Trace in order: domain, symmetry, intercepts, limits/asymptotes, stationary points, concavity, singularities, sketch. Parametric slope is y′/x′ only where x′≠0. Curvature is non-negative. Exam pattern and weightage remain pending; no previous-year paper is present locally.',
        'अनुरेखण क्रम: प्रांत, सममिति, अंतःखंड, सीमा/अनन्तस्पर्शी, स्थिर बिंदु, अवतलता, विशेष बिंदु, रेखाचित्र। प्राचलिक ढाल y′/x′ केवल x′≠0 पर। वक्रता ऋणात्मक नहीं। परीक्षा प्रारूप और भार लंबित हैं; स्थानीय रूप से PYQ उपलब्ध नहीं।')
    ],
    questions: [
      { prompt: 'For y=x^4, the origin is / y=x^4 के लिए मूल है', options: ['An inflection because y″(0)=0', 'Not an inflection; concavity does not change', 'A vertical asymptote', 'A cusp'], answer: 1, explanation: 'y″=12x^2 is non-negative on both sides; no concavity change occurs. / y″ दोनों ओर गैर-ऋणात्मक है, अवतलता नहीं बदलती।' },
      { prompt: 'The curvature of y=x^2 at x=0 is / x=0 पर y=x^2 की वक्रता है', options: ['0', '1', '2', 'Undefined'], answer: 2, explanation: 'y′=0 and y″=2, so κ=2/(1+0)^(3/2)=2. / सूत्र में y′=0, y″=2 रखें।' },
      { prompt: 'For a parametric curve, dy/dx equals / प्राचलिक वक्र के लिए dy/dx है', options: ['x′/y′ always', 'y′/x′ when x′≠0', 'x″/y″', 'x′y′'], answer: 1, explanation: 'Use the chain rule with t as parameter, provided x′ is nonzero. / t को प्राचल मानकर श्रृंखला नियम लगाएँ।' }
    ]
  },
  {
    unit: 'Unit V',
    title: 'Unit V: Definite integrals and the fundamental theorem',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'A definite integral is the limit of signed Riemann sums. Learn when integrability is guaranteed, how antiderivatives evaluate integrals, how accumulation functions differentiate, and how parameters or moving limits affect an integral.',
        'निश्चित समाकल signed Riemann योगों की सीमा है। समाकलनीयता की शर्तें, प्रतिअवकलज से मान, संचय फलन का अवकलन और प्राचल/चल सीमा के प्रभाव सीखें।'),
      ...dualBlock('heading', 'Riemann sums and the fundamental theorem', 'रीमान योग और कलन का मूल प्रमेय',
        'Partition [a,b] into intervals of widths Δx_i and choose ξ_i in each. The sums Σf(ξ_i)Δx_i approach the Riemann integral as the mesh tends to zero. Continuous functions on [a,b] are integrable; bounded monotone functions are also Riemann integrable. If F′=f, then ∫_a^b f=F(b)-F(a). For G(x)=∫_a^x f(t)dt and continuous f, the difference quotient is an average of f over a short interval, so continuity gives G′(x)=f(x).',
        '[a,b] को Δx_i चौड़ाई वाले खंडों में बाँटें और प्रत्येक में ξ_i चुनें। जाल का आकार शून्य करने पर Σf(ξ_i)Δx_i रीमान समाकल की ओर जाता है। [a,b] पर सतत फलन समाकलनीय हैं; परिबद्ध एकदिष्ट फलन भी रीमान समाकलनीय हैं। F′=f हो तो ∫_a^b f=F(b)-F(a)। G(x)=∫_a^x f(t)dt में अंतर-भागफल छोटे अंतराल पर f का औसत है; सततता से G′(x)=f(x)।'),
      formula('Fundamental theorem', 'कलन का मूल प्रमेय',
        '\\int_a^b f(x)\\,dx=F(b)-F(a),\\qquad \\frac{d}{dx}\\int_a^x f(t)\\,dt=f(x)'),
      formula('Leibniz rule with moving limits', 'चल सीमाओं के लिए लाइबनिट्ज नियम',
        '\\frac{d}{dx}\\int_{a(x)}^{b(x)}f(t,x)\\,dt=f(b(x),x)b^{\\prime}(x)-f(a(x),x)a^{\\prime}(x)+\\int_{a(x)}^{b(x)}f_x(t,x)\\,dt'),
      ...dualBlock('example', 'Basic: evaluate a definite integral', 'आधारभूत: निश्चित समाकल का मान',
        '∫_0^2(3x^2+1)dx=[x^3+x]_0^2=(8+2)-0=10. The integral is signed accumulation, though this integrand is non-negative.',
        '∫_0^2(3x^2+1)dx=[x^3+x]_0^2=(8+2)-0=10। समाकल signed संचय है, यद्यपि यहाँ समाकल्य गैर-ऋणात्मक है।'),
      ...dualBlock('example', 'Intermediate: substitution with transformed limits', 'मध्यम: बदली सीमाओं सहित प्रतिस्थापन',
        'For ∫_0^1 x e^(x^2)dx, set u=x^2, du=2x dx. The limits become 0 and 1, so the result is (1/2)∫_0^1e^u du=(e-1)/2. Transforming the limits avoids mixing x and u.',
        '∫_0^1 x e^(x^2)dx में u=x^2, du=2x dx रखें। नई सीमाएँ 0 और 1 हैं; मान (1/2)∫_0^1e^u du=(e-1)/2। सीमाएँ बदलने से x और u की सीमाएँ मिश्रित नहीं होतीं।'),
      ...dualBlock('example', 'Exam-level: differentiate an integral with two moving limits', 'परीक्षा-स्तर: दो चल सीमाओं वाले समाकल का अवकलन',
        'Let H(x)=∫_{x}^{x^2}t^2dt. By the variable-limit rule, H′(x)=(x^2)^2·2x - x^2·1=2x^5-x^2. Direct check: H=(x^6-x^3)/3, whose derivative is the same.',
        'H(x)=∫_{x}^{x^2}t^2dt लें। चल-सीमा नियम से H′(x)=(x^2)^2·2x-x^2·1=2x^5-x^2। जाँच: H=(x^6-x^3)/3 का अवकलज भी यही है।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: What does ∫_a^b f represent when f changes sign? Answer: signed accumulation. Short: State the evaluation part of the fundamental theorem and its antiderivative condition. Numerical: Evaluate ∫_0^1 2x dx=[x^2]_0^1=1. Long/model: Define the Riemann sum, state the theorem, and explain why continuity guarantees integrability on a closed interval. Application: If v(t) is velocity, explain why ∫_a^b v(t)dt is displacement, not necessarily distance. Newly authored practice; not a past paper.',
        'अति लघु: f का चिह्न बदलने पर ∫_a^b f क्या दर्शाता है? उत्तर: signed संचय। लघु: मूल प्रमेय का मान वाला भाग और प्रतिअवकलज की शर्त लिखें। संख्यात्मक: ∫_0^1 2x dx=[x^2]_0^1=1। दीर्घ/आदर्श: रीमान योग परिभाषित करें, प्रमेय लिखें और समझाएँ कि बंद अंतराल पर सततता समाकलनीयता क्यों देती है। अनुप्रयोग: वेग v(t) के लिए ∫_a^b v(t)dt विस्थापन है, दूरी आवश्यक नहीं—समझाएँ। नए अभ्यास, पिछले वर्ष का प्रश्न नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) If G(x)=∫_1^x cos t dt, then G′(x)=cos x. 2) ∫_0^π sin x dx=[-cos x]_0^π=2. 3) A signed integral can be zero by cancellation even when the geometric area is positive.',
        '1) G(x)=∫_1^x cos t dt हो तो G′(x)=cos x। 2) ∫_0^π sin x dx=[-cos x]_0^π=2। 3) निरपेक्ष क्षेत्रफल धनात्मक होने पर भी धनात्मक और ऋणात्मक भाग कटकर signed समाकल शून्य हो सकता है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Riemann integral = limit of sums. FTC: integral evaluates by F(b)-F(a); accumulation derivative returns f. For moving limits include both endpoint terms and the integral of the parameter derivative. Check continuity/integrability and preserve substitution limits. Official exam pattern and unit weightage are pending.',
        'रीमान समाकल = योगों की सीमा। मूल प्रमेय: F(b)-F(a); संचय फलन का अवकलज f। चल सीमाओं में दोनों सिरा-पद और प्राचल-अवकलज का समाकल जोड़ें। सततता/समाकलनीयता और प्रतिस्थापन सीमाएँ जाँचें। परीक्षा प्रारूप व इकाई-भार लंबित हैं।')
    ],
    questions: [
      { prompt: 'If F′=f, then ∫_a^b f(x)dx is / F′=f हो तो ∫_a^b f(x)dx है', options: ['F(a)-F(b)', 'F(b)-F(a)', 'f(b)-f(a)', 'F′(b)'], answer: 1, explanation: 'The upper antiderivative value minus the lower value. / ऊपरी मान में से निचला मान घटता है।' },
      { prompt: 'For continuous f, d/dx ∫_a^x f(t)dt equals / सतत f के लिए d/dx ∫_a^x f(t)dt है', options: ['f(x)', 'F(x)', '0', '∫_a^x f′(t)dt'], answer: 0, explanation: 'This is the accumulation form of the fundamental theorem. / यह मूल प्रमेय का संचय रूप है।' },
      { prompt: 'The definite integral of a sign-changing function is generally / चिह्न बदलते फलन का निश्चित समाकल सामान्यतः है', options: ['Always positive', 'Signed accumulation', 'Always the total geometric area', 'Undefined'], answer: 1, explanation: 'Positive and negative contributions retain their signs. / धनात्मक और ऋणात्मक योगदान के चिह्न बने रहते हैं।' }
    ]
  },
  {
    unit: 'Unit VI',
    title: 'Unit VI: Improper integrals and beta/gamma functions',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'An improper integral has an infinite endpoint or an unbounded integrand. Define it by a limit before evaluating. Compare tails or singularities, distinguish ordinary convergence from principal value, and use beta/gamma identities only under their stated parameter conditions.',
        'अनुचित समाकल में अनन्त सिरा या अपरिबद्ध समाकल्य होता है। मान निकालने से पहले सीमा द्वारा परिभाषित करें। tail/विशेष बिंदु की तुलना करें, सामान्य अभिसरण और principal value में अंतर करें, और beta/gamma पहचानें शर्तों सहित लगाएँ।'),
      ...dualBlock('heading', 'Convergence methods and special functions', 'अभिसरण विधियाँ और विशेष फलन',
        'For ∫_a^∞f, use lim_{R→∞}∫_a^R f. At a singular endpoint c, use a one-sided limit; at an interior singularity split the integral and test both sides. Comparison requires non-negative functions and the correct inequality. Dirichlet’s test uses bounded partial integrals of one factor and a monotone factor tending to zero; Abel’s test combines convergence with bounded monotone weights. The gamma recurrence follows by integration by parts; beta-gamma relation follows by changing variables in a product of gamma integrals.',
        '∫_a^∞f को lim_{R→∞}∫_a^R f से परिभाषित करें। विशेष सिरा c पर एकतरफा सीमा लें; आंतरिक विशेष बिंदु पर समाकल बाँटकर दोनों ओर जाँचें। तुलना में गैर-ऋणात्मक फलन और सही असमानता आवश्यक हैं। डिरिख्ले कसौटी में एक गुणक के आंशिक समाकल परिबद्ध और दूसरा एकदिष्ट होकर शून्य की ओर जाता है; एबेल कसौटी अभिसरण को परिबद्ध एकदिष्ट भार से जोड़ती है। गामा पुनरावृत्ति integration by parts से और beta-gamma संबंध गुणनफल समाकलों में चर-परिवर्तन से मिलता है।'),
      formula('Power tail criterion', 'घातीय tail कसौटी',
        '\\int_1^{\\infty}x^{-p}\\,dx\\text{ converges iff }p>1'),
      formula('Beta and gamma functions', 'बीटा और गामा फलन',
        '\\Gamma(s)=\\int_0^{\\infty}x^{s-1}e^{-x}\\,dx,\\quad B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}'),
      ...dualBlock('example', 'Basic: an infinite endpoint', 'आधारभूत: अनन्त सिरा',
        '∫_1^∞x^-2dx=lim_{R→∞}[-1/x]_1^R=lim(1-1/R)=1, so it converges.',
        '∫_1^∞x^-2dx=lim_{R→∞}[-1/x]_1^R=lim(1-1/R)=1, अतः अभिसारी है।'),
      ...dualBlock('example', 'Intermediate: a singular endpoint', 'मध्यम: विशेष सिरा',
        '∫_0^1x^-1/2dx=lim_{ε→0+}[2√x]_ε^1=2. The integrand is unbounded at zero, yet the improper integral converges.',
        '∫_0^1x^-1/2dx=lim_{ε→0+}[2√x]_ε^1=2। समाकल्य शून्य पर अपरिबद्ध है, फिर भी अनुचित समाकल अभिसारी है।'),
      ...dualBlock('example', 'Exam-level: compare p tails', 'परीक्षा-स्तर: p-tail की तुलना',
        'For ∫_1^∞ dx/(x^2+3x), compare with 1/x^2: 0≤1/(x^2+3x)≤1/x^2 for x≥1. Since ∫_1^∞x^-2dx converges, comparison proves convergence. For the harmonic tail ∫_1^∞dx/x=lim log R=∞, so it diverges.',
        '∫_1^∞ dx/(x^2+3x) के लिए x≥1 पर 0≤1/(x^2+3x)≤1/x^2। ∫_1^∞x^-2dx अभिसारी है, इसलिए तुलना से पहला समाकल अभिसारी। हार्मोनिक tail ∫_1^∞dx/x=lim log R=∞, अतः अपसारी।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: State Γ(s+1). Answer: sΓ(s), for s>0. Short: Why split at an interior singularity? Answer: Each one-sided improper limit must converge separately. Numerical: ∫_0^∞e^-2x dx=lim_R[-e^-2x/2]_0^R=1/2. Long/model: Define an improper integral, derive the p-integral criterion by evaluating the finite integral then taking the limit, and state comparison hypotheses. Application: Explain why an integrable probability density may be defined on an unbounded interval. These are original practice, not PYQs.',
        'अति लघु: Γ(s+1) लिखें। उत्तर: s>0 पर sΓ(s)। लघु: आंतरिक विशेष बिंदु पर समाकल क्यों बाँटते हैं? उत्तर: दोनों ओर की अनुचित सीमाएँ अलग-अलग अभिसारी होनी चाहिए। संख्यात्मक: ∫_0^∞e^-2x dx=lim_R[-e^-2x/2]_0^R=1/2। दीर्घ/आदर्श: अनुचित समाकल परिभाषित करें, सीमित समाकल निकालकर p-integral कसौटी सिद्ध करें और तुलना की शर्तें लिखें। अनुप्रयोग: प्रायिकता घनत्व अपरिबद्ध अंतराल पर क्यों हो सकता है? ये मौलिक अभ्यास हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) ∫_0^1x^-p dx converges exactly when p<1: the limit ε→0 of (1-ε^(1-p))/(1-p) is finite for p<1. 2) Γ(5/2)=(3/2)Γ(3/2)=(3/2)(1/2)Γ(1/2)=3√π/4, using Γ(1/2)=√π.',
        '1) ∫_0^1x^-p dx ठीक p<1 पर अभिसारी है: ε→0 पर (1-ε^(1-p))/(1-p) सीमित तभी है जब p<1। 2) Γ(5/2)=(3/2)Γ(3/2)=(3/2)(1/2)Γ(1/2)=3√π/4, जहाँ Γ(1/2)=√π।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Rewrite every improper integral as a limit. ∫_1^∞x^-p converges for p>1; ∫_0^1x^-p converges for p<1. Γ(s+1)=sΓ(s), Γ(n+1)=n!, B(p,q)=Γ(p)Γ(q)/Γ(p+q), p,q>0. Ordinary one-sided convergence is not the same as a Cauchy principal value. Exam pattern/weightage are pending source verification.',
        'हर अनुचित समाकल को सीमा के रूप में लिखें। ∫_1^∞x^-p, p>1 पर; ∫_0^1x^-p, p<1 पर अभिसारी। Γ(s+1)=sΓ(s), Γ(n+1)=n!, B(p,q)=Γ(p)Γ(q)/Γ(p+q), p,q>0। सामान्य एकतरफा अभिसरण, Cauchy principal value से अलग है। परीक्षा प्रारूप/भार स्रोत सत्यापन तक लंबित।')
    ],
    questions: [
      { prompt: 'The integral ∫_1^∞x^-p dx converges when / ∫_1^∞x^-pdx अभिसारी है जब', options: ['p>1', 'p=0', 'p<1', 'Every p'], answer: 0, explanation: 'Its finite value is 1/(p-1) for p>1 only. / सीमित मान केवल p>1 पर मिलता है।' },
      { prompt: 'For s>0, the gamma recurrence is / s>0 पर गामा पुनरावृत्ति है', options: ['Γ(s+1)=sΓ(s)', 'Γ(s+1)=Γ(s)/s', 'Γ(s)=sΓ(s+1)', 'Γ(s+1)=s+Γ(s)'], answer: 0, explanation: 'Integration by parts gives Γ(s+1)=sΓ(s). / integration by parts से संबंध मिलता है।' },
      { prompt: 'An integral with an interior singularity should be / आंतरिक विशेष बिंदु वाला समाकल', options: ['Evaluated symmetrically only', 'Split and tested on each side', 'Ignored at the singular point', 'Automatically convergent'], answer: 1, explanation: 'Each one-sided improper integral must converge. / दोनों ओर के अनुचित समाकल अलग अभिसारी होने चाहिए।' }
    ]
  },
  {
    unit: 'Unit VII',
    title: 'Unit VII: Applications of integration and multiple integrals',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'This chapter applies integration to arc length, solids and surfaces of revolution, centroid results, and multiple integrals. Sketch the region or generating curve first; bounds and geometric interpretation determine the correct calculation.',
        'यह अध्याय समाकलन को चाप-लंबाई, घूर्णन ठोस/पृष्ठ, centroid परिणाम और बहु-समाकल पर लागू करता है। पहले क्षेत्र या जनक वक्र का रेखाचित्र बनाएँ; सीमाएँ और ज्यामिति सही गणना तय करते हैं।'),
      ...dualBlock('heading', 'Geometry, multiple integrals and order reversal', 'ज्यामिति, बहु-समाकल और क्रम परिवर्तन',
        'For y=f(x), arc length uses ds=√(1+y′²)dx. Disk/washer volumes integrate cross-sectional area. A surface generated by rotating y=f(x) about the x-axis has area 2π∫y√(1+y′²)dx when y≥0 and the curve is suitably regular. Pappus’ centroid theorem gives volume as area times centroid-path length only when the axis is coplanar and does not intersect the region. For a double integral, reverse order by redescribing the same region; for triple integrals, bounds must describe each point once. The syllabus names Dirichlet and Liouville multiple-integral results; use the exact form and hypotheses taught in the cited course source.',
        'y=f(x) के लिए चाप-लंबाई ds=√(1+y′²)dx से। डिस्क/वॉशर आयतन में अनुप्रस्थ क्षेत्रफल का समाकल होता है। x-अक्ष के चारों ओर y=f(x) घुमाने पर, y≥0 और नियमितता की उचित शर्तों में पृष्ठीय क्षेत्रफल 2π∫y√(1+y′²)dx है। पप्पस centroid प्रमेय में आयतन = क्षेत्रफल × centroid-पथ लंबाई, केवल तब जब अक्ष उसी तल में हो और क्षेत्र को न काटे। द्वि-समाकल का क्रम बदलते समय उसी क्षेत्र को नई सीमाओं से लिखें; त्रि-समाकल की सीमाएँ हर बिंदु को एक बार गिनें। पाठ्यक्रम Dirichlet और Liouville परिणामों के नाम देता है; सटीक रूप और शर्तें स्रोत-पाठ से लें।'),
      formula('Arc length and washer volume', 'चाप-लंबाई और वॉशर आयतन',
        'L=\\int_a^b\\sqrt{1+(y^{\\prime})^2}\\,dx,\\qquad V=\\pi\\int_a^b(R^2-r^2)\\,dx'),
      formula('Double-integral order reversal example region', 'द्वि-समाकल क्रम परिवर्तन का क्षेत्र',
        '\\int_0^1\\int_0^x f(x,y)\\,dy\\,dx=\\int_0^1\\int_y^1 f(x,y)\\,dx\\,dy'),
      ...dualBlock('example', 'Basic: arc length of a line segment', 'आधारभूत: रेखाखंड की चाप-लंबाई',
        'For y=3x on 0≤x≤1, y′=3, so L=∫_0^1√10 dx=√10. This equals the distance between (0,0) and (1,3).',
        '0≤x≤1 पर y=3x के लिए y′=3, इसलिए L=∫_0^1√10 dx=√10। यह (0,0) और (1,3) के बीच की दूरी भी है।'),
      ...dualBlock('example', 'Intermediate: reverse order on a triangle', 'मध्यम: त्रिभुज पर समाकल क्रम बदलें',
        'Region 0≤y≤x≤1 is described with vertical slices by 0≤x≤1, 0≤y≤x. Reversing gives 0≤y≤1, y≤x≤1. For f=1, both orders give ∫_0^1 x dx=1/2.',
        'क्षेत्र 0≤y≤x≤1 को ऊर्ध्वाधर slices में 0≤x≤1, 0≤y≤x लिखें। क्रम बदलने पर 0≤y≤1, y≤x≤1। f=1 पर दोनों से ∫_0^1x dx=1/2।'),
      ...dualBlock('example', 'Exam-level: volume by washers', 'परीक्षा-स्तर: वॉशर से आयतन',
        'Rotate the region under y=x on 0≤x≤1 about the x-axis. Each cross-section is a disk of radius x, so V=π∫_0^1x^2dx=π/3. If there is a hole, subtract the inner radius squared.',
        '0≤x≤1 पर y=x के नीचे का क्षेत्र x-अक्ष के चारों ओर घुमाएँ। प्रत्येक अनुप्रस्थ काट त्रिज्या x की डिस्क है; V=π∫_0^1x^2dx=π/3। छेद होने पर भीतरी त्रिज्या का वर्ग घटाएँ।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: What does ∫∫_R 1 dA equal? Answer: area of R. Short: Why must a region be sketched before reversing order? Answer: the new inner and outer bounds follow from its geometry. Numerical: Rotate y=2x on [0,1] about x-axis: V=π∫_0^1(2x)^2dx=4π/3. Long/model: Set up a double integral in both orders over 0≤y≤x≤1 and evaluate; state how Pappus’ conditions restrict use. Application: Explain how a double integral of density gives mass. These are original practice, not PYQs.',
        'अति लघु: ∫∫_R 1 dA क्या है? उत्तर: R का क्षेत्रफल। लघु: क्रम बदलने से पहले क्षेत्र का रेखाचित्र क्यों? उत्तर: नई भीतरी/बाहरी सीमाएँ ज्यामिति से मिलती हैं। संख्यात्मक: y=2x, [0,1], x-अक्ष के चारों ओर घुमाएँ: V=π∫_0^1(2x)^2dx=4π/3। दीर्घ/आदर्श: 0≤y≤x≤1 पर दोनों क्रमों में द्वि-समाकल लिखकर मान निकालें; पप्पस की शर्तें बताएँ। अनुप्रयोग: घनत्व का द्वि-समाकल द्रव्यमान कैसे देता है? ये मौलिक अभ्यास हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) Area of 0≤y≤2x, 0≤x≤1 is ∫_0^1 2x dx=1. 2) A sphere of radius 2 has cross-sectional area π(4-x^2) at position x. Its volume is ∫_-2^2π(4-x^2)dx=32π/3. The radius is measured perpendicular to the axis.',
        '1) 0≤y≤2x, 0≤x≤1 का क्षेत्रफल ∫_0^1 2x dx=1। 2) त्रिज्या 2 के गोले में x स्थान पर अनुप्रस्थ क्षेत्रफल π(4-x^2) है। आयतन ∫_-2^2π(4-x^2)dx=32π/3। त्रिज्या अक्ष के लंबवत मापी जाती है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Arc length: integrate ds. Washer: π(R²-r²). Pappus: centroid path × area, with non-intersection assumptions. Multiple integrals require a sketched region and non-overlapping bounds; order reversal means deriving new limits. Official question pattern and weightage remain pending.',
        'चाप-लंबाई: ds का समाकल। वॉशर: π(R²-r²)। पप्पस: centroid-पथ × क्षेत्रफल, अक्ष न काटे। बहु-समाकल में क्षेत्र का रेखाचित्र और बिना overlap सीमाएँ चाहिए; क्रम परिवर्तन में नई सीमाएँ निकालें। आधिकारिक प्रश्न प्रारूप और भार लंबित।')
    ],
    questions: [
      { prompt: 'The area of a planar region R is / समतलीय क्षेत्र R का क्षेत्रफल है', options: ['∬_R 1 dA', '∬_R x dA always', '∮_R ds', '∭_R 1 dV'], answer: 0, explanation: 'Integrating unit density over the region returns its area. / इकाई घनत्व का क्षेत्र पर समाकल क्षेत्रफल देता है।' },
      { prompt: 'When reversing integration order, one should / समाकल क्रम बदलते समय', options: ['Only swap dx and dy', 'Redraw the region and derive bounds', 'Change the sign of f', 'Ignore the boundary'], answer: 1, explanation: 'The new bounds must describe the same region exactly once. / नई सीमाएँ उसी क्षेत्र को ठीक एक बार बताती हैं।' },
      { prompt: 'A washer volume cross-section uses / वॉशर आयतन में अनुप्रस्थ क्षेत्रफल है', options: ['π(R²-r²)', '2π(R-r)', 'R+r', 'πR-r'], answer: 0, explanation: 'The annular cross-sectional area is outer disk minus inner disk. / बाहरी डिस्क में से भीतरी डिस्क घटती है।' }
    ]
  },
  {
    unit: 'Unit VIII',
    title: 'Unit VIII: Vector calculus and integral theorems',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Vector calculus studies scalar and vector fields through local operators and integrals over curves, surfaces, and volumes. Compute gradient, divergence, curl, normal vectors, and directional derivatives; choose Gauss, Green, or Stokes only when geometry, smoothness, and orientation conditions fit.',
        'वेक्टर कलन scalar और vector fields को स्थानीय संचालकों तथा वक्र, पृष्ठ और आयतन के समाकलों से पढ़ता है। gradient, divergence, curl, normal और दिशात्मक अवकलज निकालें; Gauss, Green या Stokes तभी चुनें जब ज्यामिति, नियमितता और दिशा-निर्धारण उपयुक्त हों।'),
      ...dualBlock('heading', 'Operators and theorem statements', 'संचालक और प्रमेय कथन',
        'For scalar φ, ∇φ is normal to a level surface and points toward greatest increase. For F=(P,Q,R), div F=P_x+Q_y+R_z measures local source strength; curl F is the vector of local circulation density. A surface normal can be found from r_u×r_v or from ∇G for an implicit surface G=constant. The syllabus lists Gauss, Green, and Stokes without proof; the statements below are study aids, not a claim that proof is part of the official requirement. Orientation of the boundary must agree with the chosen normal.',
        'scalar φ के लिए ∇φ level surface के लंबवत और अधिकतम वृद्धि की दिशा में है। F=(P,Q,R) में div F=P_x+Q_y+R_z स्थानीय स्रोत-शक्ति है; curl F स्थानीय परिसंचरण घनत्व का सदिश है। पृष्ठ का normal r_u×r_v या implicit G=constant के लिए ∇G से मिलता है। पाठ्यक्रम Gauss, Green और Stokes को बिना प्रमाण सूचीबद्ध करता है; नीचे के कथन अध्ययन-सहायता हैं, आधिकारिक प्रमाण-आवश्यकता का दावा नहीं। सीमा का orientation चुने normal के अनुरूप हो।'),
      formula('Directional derivative', 'दिशात्मक अवकलज',
        'D_{\\mathbf u}\\phi=\\nabla\\phi\\cdot\\mathbf u,\\qquad |\\mathbf u|=1'),
      formula('Gauss and Stokes theorems', 'Gauss और Stokes प्रमेय',
        '\\iiint_V\\nabla\\cdot\\mathbf F\\,dV=\\iint_{\\partial V}\\mathbf F\\cdot\\mathbf n\\,dS,\\qquad\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS=\\oint_{\\partial S}\\mathbf F\\cdot d\\mathbf r'),
      formula('Green theorem for positive orientation', 'धनात्मक अभिविन्यास के लिए ग्रीन प्रमेय',
        '\\oint_C(P\\,dx+Q\\,dy)=\\iint_D\\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)\\,dA'),
      { type: 'diagram', title: 'Vector field and surface normal', text: 'A vector field is evaluated against an oriented normal; reversing the normal reverses signed flux.' },
      ...dualBlock('example', 'Basic: gradient and directional derivative', 'आधारभूत: gradient और दिशात्मक अवकलज',
        'For φ=x^2+y^2+z^2, ∇φ=(2x,2y,2z). At (1,0,0), the unit vector u=(0,1,0) gives D_uφ=∇φ·u=0.',
        'φ=x^2+y^2+z^2 के लिए ∇φ=(2x,2y,2z)। (1,0,0) पर इकाई सदिश u=(0,1,0) से D_uφ=∇φ·u=0।'),
      ...dualBlock('example', 'Intermediate: divergence and curl', 'मध्यम: divergence और curl',
        'For F=(xy,yz,zx), div F=y+z+x. Curl F=(∂(zx)/∂y-∂(yz)/∂z, ∂(xy)/∂z-∂(zx)/∂x, ∂(yz)/∂x-∂(xy)/∂y)=(-y,-z,-x). Keep the component order in the determinant formula.',
        'F=(xy,yz,zx) में div F=y+z+x। curl F के घटक क्रम से (∂(zx)/∂y-∂(yz)/∂z, ∂(xy)/∂z-∂(zx)/∂x, ∂(yz)/∂x-∂(xy)/∂y)=(-y,-z,-x)। determinant सूत्र में घटकों का क्रम बनाए रखें।'),
      ...dualBlock('example', 'Exam-level: Gauss theorem on a sphere', 'परीक्षा-स्तर: गोले पर Gauss प्रमेय',
        'For F=(x,y,z) on the unit sphere, div F=3. The volume is 4π/3, so outward flux is ∭_V3dV=4π. Directly, F=n on the unit sphere and ∯F·n dS=area=4π, a consistency check.',
        'इकाई गोले पर F=(x,y,z) के लिए div F=3। आयतन 4π/3, अतः बाहरमुखी flux ∭_V3dV=4π। सीधे, इकाई गोले पर F=n, इसलिए ∯F·n dS=क्षेत्रफल=4π; दोनों परिणाम मिलते हैं।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: What is ∇·F called? Answer: divergence. Short: Why must u be a unit vector in the directional-derivative formula? Answer: otherwise the dot product includes the direction-vector magnitude. Numerical: For φ=x^2y+z, find ∇φ=(2xy,x^2,1); at (1,2,0), the gradient is (4,1,1). Long/model: State Gauss’ theorem and specify a closed surface, volume, outward normal, and differentiable field. Application: Interpret positive divergence as local net outflow. These are new practice questions, not past-year questions.',
        'अति लघु: ∇·F क्या कहलाता है? उत्तर: divergence। लघु: दिशात्मक अवकलज में u इकाई सदिश क्यों? उत्तर: अन्यथा dot product में सदिश का परिमाण भी जुड़ता है। संख्यात्मक: φ=x^2y+z के लिए ∇φ=(2xy,x^2,1); (1,2,0) पर (4,1,1)। दीर्घ/आदर्श: Gauss प्रमेय लिखें और बंद पृष्ठ, आयतन, बाहरमुखी normal तथा अवकलनीय field बताएँ। अनुप्रयोग: धनात्मक divergence का स्थानीय net outflow अर्थ समझाएँ। ये नए अभ्यास हैं, पिछले वर्ष के प्रश्न नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For F=(x^2,y^2,z^2), div F=2x+2y+2z. 2) For φ=xy, ∇φ=(y,x,0); at (2,3,0), the maximum directional derivative is |∇φ|=√13, in direction (3,2,0)/√13. 3) Reversing n changes flux sign.',
        '1) F=(x^2,y^2,z^2) के लिए div F=2x+2y+2z। 2) φ=xy में ∇φ=(y,x,0); (2,3,0) पर अधिकतम दिशात्मक अवकलज |∇φ|=√13, दिशा (3,2,0)/√13। 3) n उलटने पर flux का चिह्न बदलता है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Gradient acts on scalars; divergence and curl on vector fields. Normalize the direction vector. Choose the surface normal and boundary orientation consistently. Gauss: volume divergence ↔ closed-surface flux. Stokes: surface curl ↔ boundary circulation. The source lists the named theorems without proof; exam pattern and marks remain pending.',
        'Gradient scalar पर; divergence और curl vector field पर। दिशा सदिश इकाई करें। surface normal और boundary orientation संगत रखें। Gauss: आयतन divergence ↔ बंद-पृष्ठ flux। Stokes: पृष्ठ curl ↔ सीमा circulation। स्रोत प्रमेयों को बिना प्रमाण सूचीबद्ध करता है; परीक्षा प्रारूप और अंक लंबित।')
    ],
    questions: [
      { prompt: 'The divergence of F=(x,y,z) is / F=(x,y,z) का divergence है', options: ['0', '1', '2', '3'], answer: 3, explanation: '∂x/∂x+∂y/∂y+∂z/∂z=3. / तीन आंशिक अवकलजों का योग 3 है।' },
      { prompt: 'A directional derivative D_uφ conventionally uses / दिशात्मक अवकलज D_uφ में u', options: ['A unit direction vector', 'A surface area', 'A zero vector', 'A scalar field'], answer: 0, explanation: 'The unit vector isolates rate per unit distance. / इकाई सदिश प्रति इकाई दूरी की दर देता है।' },
      { prompt: 'Gauss’ theorem relates volume divergence to / Gauss प्रमेय आयतन divergence को किससे जोड़ता है', options: ['Flux through the closed boundary', 'Circulation around any open curve', 'Curve length', 'A point derivative'], answer: 0, explanation: 'The divergence integral equals outward flux through the closed surface. / divergence का आयतन समाकल बंद पृष्ठ के बाहरमुखी flux के बराबर है।' }
    ]
  }
];

const physicsChapters = [
  {
    subject: 'Physics', unit: 'Unit I', title: 'Unit I: Vector Algebra',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Represent physical quantities with components and distinguish scalar, polar-vector, and axial-vector behavior under coordinate transformations. Interpret dot, cross, and triple products geometrically and physically.',
        'भौतिक राशियों को अवयवों से लिखें और निर्देशांक परिवर्तन में scalar, polar vector तथा axial vector का व्यवहार अलग करें। dot, cross और triple गुणनफल का ज्यामितीय और भौतिक अर्थ समझें।'),
      ...dualBlock('heading', 'Products, orientation and transformations', 'गुणनफल, अभिविन्यास और रूपांतरण',
        'The dot product is invariant under orthogonal coordinate rotations and measures projection/alignment. The cross product is an oriented area vector; its direction follows the right-hand rule and reverses under reflection like an axial vector. The scalar triple product is signed volume. Position locates a point from an origin; separation joins two points; displacement is the change between positions.',
        'dot गुणनफल orthogonal घूर्णन में अपरिवर्तित रहता है और projection/alignment मापता है। cross गुणनफल उन्मुख क्षेत्र-सदिश है; दिशा right-hand rule से और reflection में axial vector की तरह बदलती है। scalar triple गुणनफल signed volume है। position मूल से बिंदु बताता है; separation दो बिंदु जोड़ता है; displacement positions का परिवर्तन है।'),
      formula('Dot, cross and scalar triple products', 'dot, cross और scalar triple गुणनफल',
        '\\mathbf A\\cdot\\mathbf B=AB\\cos\\theta,\\quad |\\mathbf A\\times\\mathbf B|=AB\\sin\\theta,\\quad V=|\\mathbf A\\cdot(\\mathbf B\\times\\mathbf C)|'),
      ...dualBlock('example', 'Basic: projection', 'आधारभूत: projection',
        'For A=(3,4,0), |A|=5. The scalar projection of A on the x-axis unit vector i is A·i=3; the vector projection is 3i.',
        'A=(3,4,0) के लिए |A|=5। x-अक्ष इकाई सदिश i पर scalar projection A·i=3 और vector projection 3i है।'),
      ...dualBlock('example', 'Exam-level: dot and cross products', 'परीक्षा-स्तर: dot और cross गुणनफल',
        'Let A=(1,2,-1), B=(2,0,3). A·B=2-3=-1. A×B=(6,-5,-4), perpendicular to both; A·(A×B)=0 is a check. Its magnitude √77 is the parallelogram area.',
        'A=(1,2,-1), B=(2,0,3) लें। A·B=2-3=-1। A×B=(6,-5,-4), जो दोनों के लंबवत है; A·(A×B)=0 जाँच है। परिमाण √77 समांतर चतुर्भुज का क्षेत्रफल है।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: What kind of quantity is A·B? Scalar. Short: Why does A×B change sign when its factors are interchanged? Because the oriented area normal reverses. Numerical: For A=(1,2,0), B=(3,4,0), find A·B=11 and A×B=(0,0,-2). Long/model: Derive dot and cross component formulas by resolving parallel/perpendicular components, and explain reflection behavior. Application: Relate torque r×F to the lever arm and rotation axis. These are original practice, not PYQs.',
        'अति लघु: A·B किस प्रकार की राशि है? Scalar। लघु: कारक बदलने पर A×B का चिह्न क्यों बदलता है? उन्मुख क्षेत्र का normal उलट जाता है। संख्यात्मक: A=(1,2,0), B=(3,4,0) पर A·B=11 और A×B=(0,0,-2)। दीर्घ/आदर्श: समानांतर/लंबवत अवयवों से dot और cross के अवयव-सूत्र निकालें और reflection व्यवहार बताएँ। अनुप्रयोग: torque r×F को lever arm और घूर्णन-अक्ष से जोड़ें। ये मौलिक अभ्यास हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For A=(2,-1,2), |A|=3. 2) If A·B=0 for nonzero vectors, they are perpendicular. 3) A scalar triple product of zero means the three vectors are coplanar.',
        '1) A=(2,-1,2) के लिए |A|=3। 2) अशून्य सदिशों का A·B=0 हो तो वे लंबवत हैं। 3) scalar triple गुणनफल शून्य होने पर तीनों सदिश समतलीय हैं।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Dot: scalar, symmetric, projection. Cross: axial vector, anti-commutative, oriented area. Triple product: signed volume. A polar vector (position/displacement) and axial vector (torque/angular momentum) transform differently under reflection. Exam pattern and marks are pending.',
        'dot: scalar, symmetric, projection। cross: axial vector, anti-commutative, उन्मुख क्षेत्र। triple product: signed volume। polar vector (position/displacement) और axial vector (torque/angular momentum) reflection में अलग बदलते हैं। परीक्षा प्रारूप/अंक लंबित।')
    ],
    questions: [
      { prompt: 'For perpendicular vectors A and B, A·B is / लंबवत A और B के लिए A·B है', options: ['AB', '0', 'A×B', '1'], answer: 1, explanation: 'A·B=AB cos(π/2)=0. / cos(π/2)=0।' },
      { prompt: 'The magnitude of A×B equals / A×B का परिमाण है', options: ['AB cosθ', 'AB sinθ', 'A+B', 'A/B'], answer: 1, explanation: 'It is the area AB sinθ of the parallelogram. / यह समांतर चतुर्भुज का क्षेत्रफल है।' },
      { prompt: 'Torque is an example of a / torque इसका उदाहरण है', options: ['Scalar', 'Polar vector', 'Axial vector', 'Tensor of rank zero'], answer: 2, explanation: 'Torque is formed by a cross product and transforms axially. / cross गुणनफल से बनने के कारण यह axial vector है।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit II', title: 'Unit II: Vector Calculus',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Vector calculus describes local variation of fields and accumulated change along paths, over surfaces, and through volumes. Compute differential operators, interpret flux and circulation, and state integral theorems with compatible boundaries and orientations.',
        'वेक्टर कलन fields का स्थानीय परिवर्तन और पथ, पृष्ठ तथा आयतन पर संचय बताता है। differential operators निकालें, flux/circulation समझें और सीमा तथा orientation सहित समाकल प्रमेय लिखें।'),
      ...dualBlock('heading', 'Differential operators and integral theorems', 'अवकल संचालक और समाकल प्रमेय',
        'For scalar φ, ∇φ points toward maximum increase. Divergence measures local source strength; curl measures local circulation. Line integrals of F·dr measure work/circulation; surface integrals of F·n measure flux. Gauss relates volume divergence to closed-surface flux, Stokes relates surface curl to boundary circulation, and Green is the planar case. The syllabus asks for theorem statements, not proofs. The Dirac delta is a distribution whose integral samples a function at its support.',
        'scalar φ के लिए ∇φ अधिकतम वृद्धि की दिशा में है। divergence स्थानीय source strength और curl स्थानीय circulation बताता है। F·dr का line integral work/circulation और F·n का surface integral flux है। Gauss आयतन divergence को बंद-पृष्ठ flux से, Stokes पृष्ठ curl को सीमा circulation से और Green समतलीय स्थिति को जोड़ता है। पाठ्यक्रम प्रमेय-कथन माँगता है, प्रमाण नहीं। Dirac delta ऐसा distribution है जिसका समाकल उसके support पर फलन का मान चुनता है।'),
      formula('Gradient, divergence and curl', 'gradient, divergence और curl',
        '\\nabla\\phi=(\\phi_x,\\phi_y,\\phi_z),\\quad\\nabla\\cdot\\mathbf F=P_x+Q_y+R_z,\\quad\\nabla\\times\\mathbf F'),
      formula('Delta sampling property', 'delta sampling गुण',
        '\\int_{-\\infty}^{\\infty}\\delta(x-a)f(x)\\,dx=f(a)'),
      ...dualBlock('example', 'Basic: gradient and directional rate', 'आधारभूत: gradient और दिशात्मक दर',
        'For φ=x^2+y^2+z^2 at (1,0,0), ∇φ=(2,0,0). Along unit direction u=(0,1,0), D_uφ=∇φ·u=0.',
        'φ=x^2+y^2+z^2 को (1,0,0) पर ∇φ=(2,0,0)। इकाई दिशा u=(0,1,0) में D_uφ=∇φ·u=0।'),
      ...dualBlock('example', 'Exam-level: flux using Gauss', 'परीक्षा-स्तर: Gauss से flux',
        'For F=(x,y,z) on a sphere of radius R, div F=3. Gauss gives flux=3(4πR^3/3)=4πR^3. Directly F·n=R and sphere area is 4πR^2, giving the same result.',
        'त्रिज्या R के गोले पर F=(x,y,z) के लिए div F=3। Gauss से flux=3(4πR^3/3)=4πR^3। सीधे F·n=R और क्षेत्रफल 4πR^2, इसलिए वही परिणाम।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Define flux. Answer: the oriented surface integral of the normal field component. Short: Distinguish line integral and flux. Numerical: For F=(x,y,z), find div F=3. Long/model: State Gauss’ divergence theorem and list the field, volume, closed boundary, and outward-normal conditions; no proof is claimed as a syllabus requirement. Application: Interpret positive divergence in a fluid as local net outflow. These are new questions, not PYQs.',
        'अति लघु: flux परिभाषित करें। उत्तर: normal field component का उन्मुख पृष्ठ-समाकल। लघु: line integral और flux में अंतर। संख्यात्मक: F=(x,y,z) के लिए div F=3। दीर्घ/आदर्श: Gauss divergence प्रमेय और field, आयतन, बंद सीमा, बाहरमुखी normal की शर्तें लिखें; प्रमाण को पाठ्यक्रम की आवश्यकता नहीं बताया गया। अनुप्रयोग: द्रव में धनात्मक divergence का स्थानीय net outflow अर्थ। ये नए प्रश्न हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For F=(yz,xz,xy), curl F=0 because each cross partial pair is equal. 2) ∫δ(x-2)(x^2+1)dx=5. 3) Reversing the chosen surface normal reverses the sign of flux.',
        '1) F=(yz,xz,xy) के लिए curl F=0, क्योंकि हर cross-partial जोड़ा समान है। 2) ∫δ(x-2)(x^2+1)dx=5। 3) पृष्ठ normal उलटने पर flux का चिह्न उलटता है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        '∇: scalar→vector; div: vector→scalar; curl: vector→vector. Line integral uses dr; flux uses n dS. Gauss: volume divergence ↔ closed flux. Stokes: surface curl ↔ boundary circulation. δ samples f(a). Theorems listed without proof; exam pattern remains pending.',
        '∇: scalar→vector; div: vector→scalar; curl: vector→vector। line integral में dr; flux में n dS। Gauss: आयतन divergence ↔ बंद flux। Stokes: पृष्ठ curl ↔ सीमा circulation। δ, f(a) चुनता है। प्रमेय बिना प्रमाण सूचीबद्ध; परीक्षा प्रारूप लंबित।')
    ],
    questions: [
      { prompt: 'The divergence of F=(x,y,z) is / F=(x,y,z) का divergence है', options: ['0', '1', '2', '3'], answer: 3, explanation: 'The three component derivatives sum to 3. / तीन अवयव-अवकलजों का योग 3 है।' },
      { prompt: 'The Dirac delta sampling integral returns / Dirac delta sampling समाकल देता है', options: ['f′(a)', 'f(a)', '0 always', 'The interval length'], answer: 1, explanation: '∫δ(x-a)f(x)dx=f(a), under the usual distribution interpretation. / यह distribution का sampling गुण है।' },
      { prompt: 'Gauss’ theorem relates divergence in a volume to / Gauss प्रमेय आयतन divergence को किससे जोड़ता है', options: ['Flux through its closed boundary', 'Length of an open curve', 'Gradient at a point', 'A volume centroid'], answer: 0, explanation: 'The divergence volume integral equals outward flux through the closed surface. / आयतन divergence समाकल बंद पृष्ठ के बाहरमुखी flux के बराबर है।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit III', title: 'Unit III: Coordinate systems',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Choose Cartesian, cylindrical, or spherical coordinates to match geometry. Convert points, vectors, and differential elements while keeping angle conventions, basis directions, scale factors, and Jacobians explicit.',
        'ज्यामिति के अनुसार Cartesian, cylindrical या spherical निर्देशांक चुनें। कोण-परंपरा, आधार-दिशा, scale factors और Jacobian स्पष्ट रखते हुए बिंदु, सदिश और differential elements बदलें।'),
      ...dualBlock('heading', 'Coordinate conversions and volume elements', 'निर्देशांक रूपांतरण और आयतन अवयव',
        'Cylindrical coordinates use (ρ,φ,z): x=ρcosφ, y=ρsinφ. Spherical convention here uses θ from +z and azimuth φ: x=r sinθ cosφ, y=r sinθ sinφ, z=r cosθ. An angular increment corresponds to arc length equal to radius times angle; this produces Jacobian factors ρ and r²sinθ. Basis vectors vary with position in curvilinear systems, so vector components cannot be transformed as if the basis were fixed.',
        'Cylindrical (ρ,φ,z) में x=ρcosφ, y=ρsinφ। यहाँ spherical convention में θ, +z से और φ azimuth है: x=r sinθ cosφ, y=r sinθ sinφ, z=r cosθ। कोणीय increment का arc length = radius × angle, इसलिए Jacobian में ρ और r²sinθ आते हैं। curvilinear प्रणाली में आधार-सदिश स्थान के साथ बदलते हैं; vector components को स्थिर आधार की तरह नहीं बदल सकते।'),
      formula('Cylindrical and spherical volume elements', 'cylindrical और spherical आयतन अवयव',
        'dV=\\rho\\,d\\rho\\,d\\phi\\,dz,\\qquad dV=r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi'),
      ...dualBlock('example', 'Basic: Cartesian to cylindrical', 'आधारभूत: Cartesian से cylindrical',
        'For (x,y,z)=(1,1,2), ρ=√(x²+y²)=√2, φ=atan2(1,1)=π/4, and z=2. Substitution recovers x=1 and y=1.',
        '(x,y,z)=(1,1,2) पर ρ=√(x²+y²)=√2, φ=atan2(1,1)=π/4 और z=2। वापस रखने पर x=1,y=1 मिलते हैं।'),
      ...dualBlock('example', 'Exam-level: sphere volume integral', 'परीक्षा-स्तर: गोले का आयतन समाकल',
        'For a sphere of radius R, integrate r²sinθ over 0≤r≤R, 0≤θ≤π, 0≤φ≤2π. The result is (R³/3)(2)(2π)=4πR³/3. Omitting sinθ gives an incorrect Jacobian.',
        'त्रिज्या R के गोले के लिए 0≤r≤R, 0≤θ≤π, 0≤φ≤2π पर r²sinθ का समाकल लें। परिणाम (R³/3)(2)(2π)=4πR³/3। sinθ छोड़ने पर Jacobian गलत होगा।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Which spherical angle is measured from +z under this convention? θ. Short: Why does cylindrical dV contain ρ? Because the azimuthal arc length is ρdφ. Numerical: Convert (0,2,0): ρ=2, φ=π/2, z=0. Long/model: Derive cylindrical dV from a small wedge and state spherical angle ranges. Application: Choose coordinates for a long straight wire and justify cylindrical symmetry. These are original practice, not PYQs.',
        'अति लघु: इस convention में +z से कौन-सा spherical कोण मापा जाता है? θ। लघु: cylindrical dV में ρ क्यों? azimuth arc length ρdφ है। संख्यात्मक: (0,2,0) के लिए ρ=2, φ=π/2, z=0। दीर्घ/आदर्श: छोटे wedge से cylindrical dV निकालें और spherical कोण-सीमाएँ बताएँ। अनुप्रयोग: लंबी सीधी तार के लिए निर्देशांक चुनकर cylindrical सममिति समझाएँ। ये मौलिक अभ्यास हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) Spherical point (r,θ,φ)=(2,π/2,0) is Cartesian (2,0,0). 2) The spherical volume element at θ=π/2 is r²drdθdφ. 3) At ρ=0, cylindrical azimuth is not uniquely defined.',
        '1) spherical (r,θ,φ)=(2,π/2,0) का Cartesian बिंदु (2,0,0)। 2) θ=π/2 पर spherical आयतन अवयव r²drdθdφ। 3) ρ=0 पर cylindrical azimuth अद्वितीय नहीं।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Cylindrical: x=ρcosφ, y=ρsinφ, dV=ρdρdφdz. Spherical: θ from +z, dV=r²sinθdrdθdφ. State angle ranges and Jacobian; coordinates simplify symmetry but basis vectors vary.',
        'Cylindrical: x=ρcosφ, y=ρsinφ, dV=ρdρdφdz। Spherical: θ, +z से; dV=r²sinθdrdθdφ। कोण-सीमा और Jacobian लिखें; निर्देशांक सममिति सरल करते हैं पर आधार बदलता है।')
    ],
    questions: [
      { prompt: 'The cylindrical volume element is / cylindrical आयतन अवयव है', options: ['dρdφdz', 'ρdρdφdz', 'ρ²dρdφdz', 'ρ sinφ dρdφdz'], answer: 1, explanation: 'The Jacobian factor is ρ. / Jacobian गुणक ρ है।' },
      { prompt: 'With θ measured from +z, the spherical volume element contains / θ को +z से मापने पर spherical अवयव में है', options: ['sinθ', 'cosθ', 'tanθ', 'No angular factor'], answer: 0, explanation: 'The spherical Jacobian is r²sinθ. / spherical Jacobian r²sinθ है।' },
      { prompt: 'At ρ=0, cylindrical azimuth φ is / ρ=0 पर cylindrical azimuth φ', options: ['π only', '0 only', 'Not uniquely defined', 'Always 2π'], answer: 2, explanation: 'All azimuth angles represent the same point on the axis. / अक्ष पर सभी azimuth एक ही बिंदु दर्शाते हैं।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit IV', title: 'Unit IV: Introduction to tensors',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'A tensor is characterized by how its components transform, allowing physical laws to retain coordinate-independent meaning. Use index notation carefully and distinguish component symmetry from tensor transformation behavior.',
        'टेन्सर उसके अवयवों के रूपांतरण से पहचाना जाता है, जिससे भौतिक नियम निर्देशांक-स्वतंत्र अर्थ रखते हैं। index notation सावधानी से लिखें और अवयव-सममिति को tensor रूपांतरण से अलग रखें।'),
      ...dualBlock('heading', 'Indices, rank and tensor examples', 'indices, rank और tensor उदाहरण',
        'A scalar has no index, a vector one, and a rank-2 tensor two. Upper and lower indices transform by inverse Jacobian conventions; mixed tensors carry both. Einstein convention sums a repeated upper/lower index over its range. Symmetry T_ij=T_ji or antisymmetry T_ij=-T_ji is an additional property, not the definition of a tensor. Physical examples include inertia and stress tensors; a 4-vector transforms in spacetime.',
        'scalar में index नहीं, vector में एक और rank-2 tensor में दो indices होते हैं। upper/lower indices inverse Jacobian conventions से बदलते हैं; mixed tensor में दोनों होते हैं। Einstein convention में repeated upper/lower index पर उसके range में योग होता है। T_ij=T_ji सममिति या T_ij=-T_ji antisymmetry अतिरिक्त गुण हैं, tensor की परिभाषा नहीं। भौतिक उदाहरण inertia/stress tensors हैं; 4-vector spacetime में बदलता है।'),
      formula('Einstein sum and symmetric split', 'Einstein योग और सममित विभाजन',
        'a_i b_i=\\sum_i a_i b_i,\\qquad A=\\frac{A+A^T}{2}+\\frac{A-A^T}{2}'),
      ...dualBlock('example', 'Basic: evaluate a repeated-index sum', 'आधारभूत: repeated-index योग',
        'For a=(1,2,3), a_i a_i=1²+2²+3²=14. The repeated i is summed over 1,2,3; it is not a free index.',
        'a=(1,2,3) के लिए a_i a_i=1²+2²+3²=14। repeated i पर 1,2,3 का योग है; यह free index नहीं।'),
      ...dualBlock('example', 'Exam-level: split a matrix', 'परीक्षा-स्तर: matrix का विभाजन',
        'For A=[[1,2],[4,3]], (A+Aᵀ)/2=[[1,3],[3,3]] and (A-Aᵀ)/2=[[0,-1],[1,0]]. The first is symmetric and the second skew-symmetric; this decomposition alone does not establish tensor character.',
        'A=[[1,2],[4,3]] के लिए (A+Aᵀ)/2=[[1,3],[3,3]] और (A-Aᵀ)/2=[[0,-1],[1,0]]। पहला symmetric और दूसरा skew-symmetric है; यह विभाजन tensor चरित्र सिद्ध नहीं करता।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Define tensor rank. Answer: its number of indices. Short: Why is an array not automatically a tensor? Answer: it must obey the tensor transformation law. Numerical: For a=(2,-1), calculate a_i a_i=5. Long/model: Describe covariant, contravariant, and mixed components; then distinguish symmetric/skew-symmetric properties from transformation rules. Application: Explain why stress components must transform when the measurement axes rotate. Original practice only; no PYQ source is available.',
        'अति लघु: tensor rank परिभाषित करें। उत्तर: indices की संख्या। लघु: array अपने-आप tensor क्यों नहीं? उत्तर: tensor transformation law आवश्यक है। संख्यात्मक: a=(2,-1) पर a_i a_i=5। दीर्घ/आदर्श: covariant, contravariant, mixed components समझाकर symmetry को transformation rule से अलग करें। अनुप्रयोग: मापन-अक्ष घुमाने पर stress components क्यों बदलते हैं? केवल मौलिक अभ्यास; PYQ स्रोत उपलब्ध नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) A_iB_i has no free index because i is summed. 2) If T_ij=T_ji, T is symmetric. 3) The antisymmetric part of any square matrix is (A-Aᵀ)/2.',
        '1) A_iB_i में i का योग होने से कोई free index नहीं। 2) T_ij=T_ji हो तो T symmetric है। 3) किसी square matrix का antisymmetric भाग (A-Aᵀ)/2 है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'Tensor identity depends on transformation law. Rank = number of indices. Repeated indices are summed. Symmetric/skew symmetry concerns index exchange; it does not define tensor character. Official question pattern and marks remain pending.',
        'tensor पहचान transformation law पर निर्भर। rank = indices की संख्या। repeated indices का योग करें। symmetric/skew symmetry index exchange का गुण है, tensor पहचान नहीं। आधिकारिक प्रश्न प्रारूप/अंक लंबित।')
    ],
    questions: [
      { prompt: 'In Einstein notation, a repeated index indicates / Einstein notation में repeated index बताता है', options: ['Summation', 'A derivative', 'A new coordinate', 'A tensor rank'], answer: 0, explanation: 'The repeated index is summed over its range. / repeated index पर उसके range में योग होता है।' },
      { prompt: 'A symmetric rank-2 tensor satisfies / symmetric rank-2 tensor में', options: ['T_ij=T_ji', 'T_ij=-T_ji', 'T_ii=0 always', 'T_ij has one index'], answer: 0, explanation: 'Symmetry means invariance under exchange of the two indices. / दोनों indices बदलने पर अवयव समान रहता है।' },
      { prompt: 'What establishes tensor character? / tensor चरित्र किससे स्थापित होता है', options: ['A square array alone', 'Its transformation rule', 'Its determinant only', 'Its trace only'], answer: 1, explanation: 'Tensor components obey a specific coordinate transformation law. / tensor अवयव विशिष्ट निर्देशांक-रूपांतरण नियम मानते हैं।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit V', title: 'Unit V: Dynamics of a system of particles',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Reduce many-particle motion to center-of-mass and relative motion. Derive momentum balance from Newton’s laws, distinguish internal and external forces, and identify when conservation laws apply.',
        'बहु-कण गति को center-of-mass और relative motion में सरल करें। Newton नियमों से momentum balance निकालें, internal/external बल अलग करें और conservation की शर्त पहचानें।'),
      ...dualBlock('heading', 'System momentum and center of mass', 'तंत्र संवेग और द्रव्यमान-केंद्र',
        'Define the system before summing forces. Pairwise internal forces cancel in the total momentum equation when Newton’s third-law assumptions apply, leaving dP/dt=F_ext. With constant total mass, M a_CM=F_ext. If net external impulse is zero, total momentum is conserved. A rotating reference frame is non-inertial and requires fictitious terms such as centrifugal and Coriolis forces.',
        'बल जोड़ने से पहले तंत्र की सीमा तय करें। Newton के तृतीय नियम की शर्तों में युग्मित internal forces कुल momentum समीकरण में कटते हैं; dP/dt=F_ext बचता है। कुल mass स्थिर हो तो M a_CM=F_ext। net बाहरी impulse शून्य हो तो कुल momentum संरक्षित है। rotating frame non-inertial है और centrifugal/Coriolis जैसे fictitious पद चाहिए।'),
      formula('Center of mass and momentum balance', 'द्रव्यमान-केंद्र और संवेग संतुलन',
        '\\mathbf R_{CM}=\\frac{\\sum_i m_i\\mathbf r_i}{M},\\qquad\\frac{d\\mathbf P}{dt}=\\mathbf F_{ext}=M\\mathbf a_{CM}'),
      ...dualBlock('example', 'Basic: center of mass on a line', 'आधारभूत: रेखा पर द्रव्यमान-केंद्र',
        'Masses 2 kg at x=0 and 1 kg at x=3 m have x_CM=(2·0+1·3)/3=1 m, closer to the heavier mass.',
        'x=0 पर 2 kg और x=3 m पर 1 kg mass हों तो x_CM=(2·0+1·3)/3=1 m; भारी mass के पास।'),
      ...dualBlock('example', 'Exam-level: external force and acceleration', 'परीक्षा-स्तर: बाहरी बल और त्वरण',
        'A 3 kg system experiences net external force (6,0) N. Its center-of-mass acceleration is F_ext/M=(2,0) m s^-2. Internal forces may alter relative motion but do not change this total-system result under the assumptions.',
        '3 kg तंत्र पर net external force (6,0) N है। center-of-mass त्वरण F_ext/M=(2,0) m s^-2। शर्तों के अंतर्गत internal बल relative motion बदल सकते हैं, कुल तंत्र का यह परिणाम नहीं।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: State the center-of-mass equation. Answer: M a_CM=F_ext. Short: When is momentum conserved? Answer: when net external impulse is zero. Numerical: A 4 kg system has F_ext=(0,8) N; a_CM=(0,2) m s^-2. Long/model: Sum particle equations, pair internal forces, and derive dP/dt=F_ext. Application: Explain why recoil or collision analysis is easier using total momentum. Newly authored practice; not PYQs.',
        'अति लघु: center-of-mass समीकरण लिखें। उत्तर: M a_CM=F_ext। लघु: momentum कब संरक्षित? net external impulse शून्य हो। संख्यात्मक: 4 kg तंत्र पर F_ext=(0,8) N; a_CM=(0,2) m s^-2। दीर्घ/आदर्श: कण समीकरण जोड़कर internal force युग्म काटें और dP/dt=F_ext निकालें। अनुप्रयोग: recoil/collision को कुल momentum से समझना सरल क्यों? नए अभ्यास, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) Equal masses at x=0 and x=4 m have x_CM=2 m. 2) If F_ext=0, P is constant; the center of mass has constant velocity. 3) Internal forces alone cannot change total momentum of the isolated system under the stated assumptions.',
        '1) x=0 और x=4 m पर समान mass हों तो x_CM=2 m। 2) F_ext=0 हो तो P स्थिर और center of mass का वेग स्थिर। 3) दी गई शर्तों में केवल internal forces isolated system का कुल momentum नहीं बदलते।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'R_CM=Σmᵢrᵢ/M. P=Σmᵢvᵢ. dP/dt=F_ext. Momentum conservation requires zero external impulse, not merely large internal forces. Rotating frames are non-inertial.',
        'R_CM=Σmᵢrᵢ/M। P=Σmᵢvᵢ। dP/dt=F_ext। momentum संरक्षण के लिए external impulse शून्य हो; केवल बड़े internal forces पर्याप्त नहीं। rotating frame non-inertial है।')
    ],
    questions: [
      { prompt: 'For a system of constant total mass, the center-of-mass equation is / स्थिर कुल द्रव्यमान के लिए center-of-mass समीकरण है', options: ['M a_CM=F_ext', 'M v_CM=0', 'F_int=M a_CM', 'P=0 always'], answer: 0, explanation: 'The net external force controls center-of-mass acceleration. / net बाहरी बल center-of-mass त्वरण नियंत्रित करता है।' },
      { prompt: 'Total momentum is conserved when / कुल momentum संरक्षित होता है जब', options: ['Net external impulse is zero', 'Internal force is nonzero', 'Masses are equal', 'The center of mass is at origin'], answer: 0, explanation: 'Zero net external impulse leaves total momentum unchanged. / शून्य net बाहरी impulse से momentum अपरिवर्तित रहता है।' },
      { prompt: 'The center of mass of equal masses at x=0 and x=4 is / x=0 और x=4 पर समान mass का center of mass है', options: ['0', '1', '2', '4'], answer: 2, explanation: 'The mass-weighted average is the midpoint, x=2. / mass-weighted औसत मध्यबिंदु 2 है।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit VI', title: 'Unit VI: Dynamics of a rigid body',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Describe rotation about a stated axis using torque, angular momentum, and moment of inertia. Select the correct inertia formula, derive fixed-axis dynamics, and connect rotational energy with elasticity and deformation topics.',
        'निर्दिष्ट अक्ष के बारे में torque, angular momentum और moment of inertia से घूर्णन बताएँ। सही inertia सूत्र चुनें, fixed-axis dynamics निकालें और rotational energy को elasticity/deformation से जोड़ें।'),
      ...dualBlock('heading', 'Fixed-axis dynamics and axis dependence', 'स्थिर-अक्ष dynamics और अक्ष पर निर्भरता',
        'Torque is r×F about a chosen origin. For rotation about a fixed axis with constant I, τ=Iα and K_rot=Iω²/2. Moment of inertia is Σmᵢrᵢ,⊥² and depends on the axis. General 3D rotation may require an inertia tensor; the scalar equation must not be used indiscriminately. Elastic constants, beam bending, and cylinder torsion describe deformation and require their own geometry and boundary conditions.',
        'चुने origin के बारे में torque r×F है। स्थिर अक्ष और स्थिर I के लिए τ=Iα तथा K_rot=Iω²/2। moment of inertia Σmᵢrᵢ,⊥² है और अक्ष पर निर्भर है। सामान्य 3D rotation में inertia tensor चाहिए; scalar समीकरण हर स्थिति में न लगाएँ। elastic constants, beam bending और cylinder torsion विकृति बताते हैं; उनकी ज्यामिति/सीमाएँ आवश्यक हैं।'),
      formula('Torque, angular momentum and rotational energy', 'torque, angular momentum और rotational energy',
        '\\boldsymbol\\tau=\\frac{d\\mathbf L}{dt},\\qquad \\tau=I\\alpha\\text{ (fixed axis)},\\qquad K=\\frac12I\\omega^2'),
      ...dualBlock('example', 'Basic: moment of inertia of a disk', 'आधारभूत: disk का moment of inertia',
        'For M=2 kg, R=0.5 m, a uniform disk about its central symmetry axis has I=MR²/2=0.25 kg m². State this axis when quoting the result.',
        'M=2 kg, R=0.5 m पर uniform disk का central symmetry axis के बारे में I=MR²/2=0.25 kg m²। परिणाम के साथ अक्ष लिखें।'),
      ...dualBlock('example', 'Exam-level: angular acceleration', 'परीक्षा-स्तर: angular acceleration',
        'A fixed-axis body with I=0.25 kg m² experiences τ=0.5 N m. α=τ/I=2 rad s^-2. After 3 s from rest at constant torque, ω=αt=6 rad s^-1 and K=Iω²/2=4.5 J.',
        'स्थिर-अक्ष पिंड में I=0.25 kg m² और τ=0.5 N m है। α=τ/I=2 rad s^-2। स्थिर torque पर विराम से 3 s बाद ω=αt=6 rad s^-1 और K=Iω²/2=4.5 J।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Define moment of inertia. Answer: Σmᵢrᵢ,⊥² about a specified axis. Short: Why must the axis accompany I? Its value depends on mass distances from that axis. Numerical: For I=2 kg m² and τ=6 N m, α=3 rad s^-2. Long/model: Derive τ=Iα for a fixed axis from aᵢ=αrᵢ, then state why general 3D motion needs tensor care. Application: Explain why a flywheel’s large inertia resists rapid angular-speed change. Original practice only.',
        'अति लघु: moment of inertia परिभाषित करें। उत्तर: निर्दिष्ट अक्ष के बारे में Σmᵢrᵢ,⊥²। लघु: I के साथ अक्ष क्यों? मान उस अक्ष से mass की दूरी पर निर्भर। संख्यात्मक: I=2 kg m², τ=6 N m पर α=3 rad s^-2। दीर्घ/आदर्श: aᵢ=αrᵢ से स्थिर-अक्ष τ=Iα निकालें और बताएँ सामान्य 3D motion में tensor क्यों चाहिए। अनुप्रयोग: बड़ा inertia flywheel की angular speed में तेज बदलाव का विरोध क्यों करता है? केवल मौलिक अभ्यास।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) A ring about its central perpendicular axis has I=MR². 2) If ω doubles, rotational kinetic energy becomes four times because K∝ω². 3) Check dimensions: I has kg m², torque N m, and α rad s^-2.',
        '1) central perpendicular axis के बारे में ring का I=MR²। 2) ω दोगुना हो तो K चार गुना, क्योंकि K∝ω²। 3) इकाइयाँ जाँचें: I में kg m², torque N m और α rad s^-2।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'τ=r×F. Fixed axis: τ=Iα, L=Iω, K=Iω²/2. Disk I=MR²/2; ring I=MR². Always specify axis, rigid-body assumptions, and whether elasticity/deformation is included. Exam pattern remains pending.',
        'τ=r×F। स्थिर अक्ष: τ=Iα, L=Iω, K=Iω²/2। disk I=MR²/2; ring I=MR²। अक्ष, rigid-body शर्त और elasticity/deformation शामिल है या नहीं—लिखें। परीक्षा प्रारूप लंबित।')
    ],
    questions: [
      { prompt: 'A uniform solid disk about its central perpendicular axis has / केंद्रीय लंबवत अक्ष के बारे में uniform disk का I है', options: ['MR²', 'MR²/2', '2MR²/5', 'ML²/12'], answer: 1, explanation: 'The standard central-axis result is I=MR²/2. / मानक परिणाम I=MR²/2 है।' },
      { prompt: 'For fixed-axis rotation, τ=Iα gives α as / स्थिर-अक्ष rotation में α है', options: ['τI', 'τ/I', 'I/τ', 'τ+I'], answer: 1, explanation: 'Rearrange the fixed-axis relation. / स्थिर-अक्ष संबंध को पुनर्व्यवस्थित करें।' },
      { prompt: 'If angular speed doubles, rotational kinetic energy / angular speed दोगुनी होने पर rotational kinetic energy', options: ['Doubles', 'Triples', 'Quadruples', 'Is unchanged'], answer: 2, explanation: 'K=Iω²/2 is quadratic in ω. / K, ω के वर्ग के अनुपाती है।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit VII', title: 'Unit VII: Motion of planets and satellites',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Use central-force and Newtonian-gravity ideas to separate center-of-mass and relative motion, derive circular-orbit results, and distinguish synchronous from geostationary satellite motion.',
        'central-force और Newtonian gravity से center-of-mass/relative motion अलग करें, circular-orbit परिणाम निकालें और synchronous तथा geostationary satellite motion में अंतर करें।'),
      ...dualBlock('heading', 'Central force, orbital energy and Kepler law', 'central force, कक्षीय ऊर्जा और Kepler नियम',
        'For two masses, the relative coordinate behaves like a particle of reduced mass μ=m₁m₂/(m₁+m₂) in the central potential. Angular momentum is conserved for a central force. In a circular orbit gravity supplies centripetal acceleration. Kepler’s third-law form uses semi-major axis a for an ideal two-body orbit. Geosynchronous means period matching Earth rotation; geostationary additionally requires a circular equatorial prograde orbit.',
        'दो mass के लिए relative coordinate reduced mass μ=m₁m₂/(m₁+m₂) वाले कण की तरह central potential में चलता है। central force में angular momentum संरक्षित है। circular orbit में gravity centripetal acceleration देती है। आदर्श two-body orbit में Kepler तीसरे नियम में semi-major axis a है। geosynchronous का period पृथ्वी-घूर्णन से मेल खाता है; geostationary के लिए circular, equatorial, prograde orbit भी चाहिए।'),
      formula('Reduced mass and circular orbit', 'reduced mass और circular orbit',
        '\\mu=\\frac{m_1m_2}{m_1+m_2},\\qquad v=\\sqrt{\\frac{GM}{r}},\\qquad T^2=\\frac{4\\pi^2a^3}{GM}'),
      ...dualBlock('example', 'Basic: orbital speed scaling', 'आधारभूत: कक्षीय चाल का scaling',
        'For a circular orbit v=√(GM/r). If radius changes from r to 4r around the same central mass, speed changes to v/2.',
        'एकसमान वृत्तीय कक्षा में v=√(GM/r)। समान केंद्रीय mass के चारों ओर radius r से 4r हो तो चाल v/2।'),
      ...dualBlock('example', 'Exam-level: derive circular period', 'परीक्षा-स्तर: circular period निकालें',
        'Set GMm/r²=mv²/r, so v²=GM/r. With T=2πr/v, T²=4π²r³/(GM). The satellite mass cancels; r is measured from the central body’s center.',
        'GMm/r²=mv²/r रखने पर v²=GM/r। T=2πr/v से T²=4π²r³/(GM)। satellite mass कटता है; r केंद्रीय पिंड के केंद्र से मापें।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Define reduced mass. Answer: m₁m₂/(m₁+m₂). Short: What extra conditions make a synchronous orbit geostationary? Circular, equatorial, prograde motion. Numerical: If r becomes 9r, circular speed becomes v/3. Long/model: Derive circular v and T using Newtonian gravity and centripetal acceleration; state assumptions. Application: Explain why GPS positioning needs multiple satellite signals and timing, not one satellite alone. Newly written practice, not PYQs.',
        'अति लघु: reduced mass लिखें। उत्तर: m₁m₂/(m₁+m₂)। लघु: synchronous orbit को geostationary बनाने की अतिरिक्त शर्तें? circular, equatorial, prograde गति। संख्यात्मक: r, 9r हो तो circular speed v/3। दीर्घ/आदर्श: Newton gravity और centripetal acceleration से v,T निकालें और शर्तें लिखें। अनुप्रयोग: GPS position के लिए कई satellite signals और timing क्यों चाहिए, एक satellite पर्याप्त क्यों नहीं? मौलिक अभ्यास, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) For m₁=2 kg and m₂=3 kg, μ=6/5 kg. 2) If orbital radius doubles, T scales by 2^(3/2) from T²∝r³. 3) An inclined synchronous orbit is not geostationary because its apparent latitude/longitude changes.',
        '1) m₁=2 kg, m₂=3 kg पर μ=6/5 kg। 2) कक्षीय radius दोगुनी हो तो T, 2^(3/2) गुणा क्योंकि T²∝r³। 3) inclined synchronous orbit geostationary नहीं, क्योंकि apparent latitude/longitude बदलता है।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'μ=m₁m₂/(m₁+m₂). Circular v=√(GM/r); T²=4π²a³/(GM). r is from the central body’s center. Geostationary is a special geosynchronous orbit: circular, equatorial, prograde, synchronous. Exam weights remain unverified.',
        'μ=m₁m₂/(m₁+m₂)। circular v=√(GM/r); T²=4π²a³/(GM)। r केंद्रीय पिंड के केंद्र से। geostationary विशेष geosynchronous orbit है: circular, equatorial, prograde, synchronous। परीक्षा-भार सत्यापित नहीं।')
    ],
    questions: [
      { prompt: 'The reduced mass of m₁ and m₂ is / m₁ और m₂ का reduced mass है', options: ['m₁+m₂', 'm₁m₂/(m₁+m₂)', 'm₁/m₂', 'm₁²+m₂²'], answer: 1, explanation: 'This is the two-body relative-coordinate mass. / यह two-body relative coordinate का mass है।' },
      { prompt: 'If circular-orbit radius is multiplied by 4, speed becomes / circular-orbit radius 4 गुना हो तो चाल', options: ['4v', '2v', 'v/2', 'v/4'], answer: 2, explanation: 'v∝r^-1/2, so the speed is halved. / v∝r^-1/2।' },
      { prompt: 'A geostationary orbit must be / geostationary orbit होना चाहिए', options: ['Polar and eccentric', 'Circular, equatorial and prograde', 'Any synchronous orbit', 'Retrograde and inclined'], answer: 1, explanation: 'These geometric conditions keep the satellite over one longitude. / ये शर्तें satellite को एक longitude पर स्थिर रखती हैं।' }
    ]
  },
  {
    subject: 'Physics', unit: 'Unit VIII', title: 'Unit VIII: Wave motion and simple harmonic motion',
    blocks: [
      ...dualBlock('heading', 'Chapter overview and learning objectives', 'अध्याय परिचय और अध्ययन उद्देश्य',
        'Model oscillation with a restoring-force equation and describe wave propagation through phase, frequency, wavelength, and superposition. Distinguish progressive and stationary waves, damping/forcing, and phase/group velocity.',
        'restoring-force समीकरण से दोलन मॉडल करें और phase, frequency, wavelength तथा superposition से तरंग बताएँ। progressive/stationary waves, damping/forcing और phase/group velocity अलग करें।'),
      ...dualBlock('heading', 'SHM, waves and energy', 'SHM, तरंगें और ऊर्जा',
        'An ideal linear restoring force F=-kx yields x¨+ω₀²x=0 with sinusoidal solutions. Damping reduces free-oscillation amplitude; forcing can produce resonance, whose sharpness is summarized by quality factor under a specified model. A progressive wave has phase kx-ωt; opposite waves can form a standing wave with fixed nodes and antinodes. In dispersive media, group velocity dω/dk may differ from phase velocity ω/k.',
        'आदर्श linear restoring force F=-kx से x¨+ω₀²x=0 और sinusoidal हल मिलता है। damping मुक्त दोलन का amplitude घटाता है; forcing resonance दे सकती है, जिसकी तीक्ष्णता निर्दिष्ट model में quality factor से बताई जाती है। progressive wave का phase kx-ωt; विपरीत तरंगें fixed nodes/antinodes वाली stationary wave बना सकती हैं। dispersive माध्यम में group velocity dω/dk, phase velocity ω/k से अलग हो सकती है।'),
      formula('SHM and wave relations', 'SHM और तरंग संबंध',
        '\\ddot{x}+\\omega_0^2x=0,\\qquad y=A\\cos(kx-\\omega t+\\phi),\\qquad v_p=\\frac{\\omega}{k}=f\\lambda'),
      formula('Group velocity', 'group velocity',
        'v_g=\\frac{d\\omega}{dk}'),
      { type: 'diagram', title: 'Wave motion and wavelength', text: 'Wavelength λ is the distance between adjacent points in the same phase; the envelope of a packet can travel at group velocity.' },
      ...dualBlock('example', 'Basic: spring-mass frequency', 'आधारभूत: spring-mass आवृत्ति',
        'For m=0.5 kg and k=8 N/m, ω₀=√(k/m)=4 rad/s and f=ω₀/(2π)=2/π Hz. Use angular frequency and ordinary frequency with their correct units.',
        'm=0.5 kg, k=8 N/m पर ω₀=√(k/m)=4 rad/s और f=ω₀/(2π)=2/π Hz। angular और साधारण frequency की इकाइयाँ सही रखें।'),
      ...dualBlock('example', 'Exam-level: progressive-wave speed', 'परीक्षा-स्तर: progressive-wave चाल',
        'For f=5 Hz and λ=2 m, v=fλ=10 m/s. The phase constant determines the initial displacement; it does not change this speed in a uniform nondispersive medium.',
        'f=5 Hz, λ=2 m पर v=fλ=10 m/s। phase constant प्रारंभिक displacement तय करता है; uniform nondispersive medium में चाल नहीं बदलता।'),
      ...dualBlock('heading', 'Original practice bank — pattern pending verification', 'मौलिक अभ्यास प्रश्न-संग्रह — प्रारूप सत्यापन लंबित',
        'Very short: Write the ideal SHM equation. Answer: x¨+ω₀²x=0. Short: Distinguish phase and group velocity. Numerical: If f=8 Hz and λ=0.5 m, v=4 m/s. Long/model: Derive SHM from F=-kx, solve the differential equation, and identify amplitude, phase, and angular frequency. Application: Explain why damping is added to a building or instrument model. These are original practice questions, not PYQs.',
        'अति लघु: आदर्श SHM समीकरण लिखें। उत्तर: x¨+ω₀²x=0। लघु: phase और group velocity में अंतर। संख्यात्मक: f=8 Hz, λ=0.5 m पर v=4 m/s। दीर्घ/आदर्श: F=-kx से SHM निकालकर differential equation हल करें और amplitude, phase, angular frequency बताएँ। अनुप्रयोग: भवन/यंत्र model में damping क्यों जोड़ा जाता है? ये मौलिक प्रश्न हैं, PYQ नहीं।'),
      ...dualBlock('text', 'Chapter practice test — worked answers', 'अध्याय अभ्यास-परीक्षा — हल सहित',
        '1) If ω₀=6 rad/s, period T=2π/6=π/3 s. 2) A standing wave is formed by equal-frequency waves travelling oppositely; nodes have zero displacement at all times. 3) In a nondispersive medium ω=vk, so v_g=v_p=v.',
        '1) ω₀=6 rad/s हो तो period T=2π/6=π/3 s। 2) समान frequency की विपरीत दिशाओं में चलती तरंगों से stationary wave; nodes पर हर समय displacement शून्य। 3) nondispersive medium में ω=vk, इसलिए v_g=v_p=v।'),
      ...dualBlock('summary', 'Revision sheet', 'पुनरावृत्ति-पत्र',
        'ω₀=√(k/m), T=2π/ω₀, f=1/T. Wave speed v=fλ=ω/k. Group velocity dω/dk. Standing waves have fixed nodes/antinodes. Distinguish damping, forcing, and resonance; quality-factor convention depends on the oscillator model. Exam pattern is pending.',
        'ω₀=√(k/m), T=2π/ω₀, f=1/T। तरंग चाल v=fλ=ω/k। group velocity dω/dk। stationary wave में fixed nodes/antinodes। damping, forcing, resonance अलग करें; quality-factor convention oscillator model पर निर्भर। परीक्षा प्रारूप लंबित।')
    ],
    questions: [
      { prompt: 'For a spring-mass oscillator, ω₀ is / spring-mass oscillator में ω₀ है', options: ['√(m/k)', '√(k/m)', 'k/m', '2π√(k/m)'], answer: 1, explanation: 'From m x¨=-kx, ω₀²=k/m. / समीकरण से ω₀²=k/m।' },
      { prompt: 'A wave with f=5 Hz and λ=2 m travels at / f=5 Hz और λ=2 m पर चाल है', options: ['2.5 m/s', '7 m/s', '10 m/s', '25 m/s'], answer: 2, explanation: 'v=fλ=10 m/s. / v=fλ।' },
      { prompt: 'Group velocity in a dispersive medium is / dispersive medium में group velocity है', options: ['dω/dk', 'ωk', 'k/ω', '2πf'], answer: 0, explanation: 'The packet-envelope velocity is dω/dk. / packet envelope की चाल dω/dk है।' }
    ]
  }
];

export function appendSemesterOneStudyBanks(db, courseId) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const findNote = db.prepare(`SELECT n.id,n.content,n.status,n.syllabus_status,s.id AS subject_id
      FROM notes n JOIN topics t ON t.id=n.topic_id JOIN units u ON u.id=t.unit_id
      JOIN subjects s ON s.id=u.subject_id JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id
      WHERE y.course_id=? AND se.name='Semester 1' AND s.name=? AND n.title=?`);
    const updateNote = db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?');
    const findQuestion = db.prepare('SELECT id FROM questions WHERE note_id=? AND prompt=?');
    const insertQuestion = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
      VALUES(?,?,?,?,?,?,?)`);

    for (const chapter of [...chapters, ...physicsChapters]) {
      const note = findNote.get(courseId, chapter.subject || 'Mathematics', chapter.title);
      if (!note) throw new Error(`Cannot add study bank: existing chapter note not found: ${chapter.title}`);
      if (!['published', 'draft'].includes(note.status)) throw new Error(`Cannot add study bank to note with invalid status: ${chapter.title}`);
      const blocks = JSON.parse(note.content);
      if (!Array.isArray(blocks)) throw new Error(`Cannot add study bank to invalid note content: ${chapter.title}`);
      const marker = `Study bank expansion v1 — ${chapter.unit}`;
      if (!blocks.some((block) => block.type === 'heading' && block.text === marker)) {
        updateNote.run(JSON.stringify([
          ...blocks,
          { type: 'heading', text: marker },
          ...dualBlock('callout', 'Exam pattern and question-source status', 'परीक्षा प्रारूप और प्रश्न-स्रोत स्थिति',
            'No official examination pattern or previous-year paper is available in this repository. Duration, marks, sections, internal choices, and unit weightage are therefore pending verification. All questions in this added bank are original practice; none is represented as a PYQ.',
            'इस repository में आधिकारिक परीक्षा प्रारूप या पिछले वर्ष का प्रश्नपत्र उपलब्ध नहीं है। अवधि, अंक, खंड, आंतरिक विकल्प और इकाई-भार सत्यापन तक लंबित हैं। इस जोड़े गए बैंक के सभी प्रश्न मौलिक अभ्यास हैं; किसी को PYQ नहीं बताया गया।',
            { tone: 'red' }),
          ...chapter.blocks
        ]), note.id);
      }

      for (const question of chapter.questions) {
        if (findQuestion.get(note.id, question.prompt)) continue;
        insertQuestion.run(note.subject_id, note.id, question.prompt, JSON.stringify(question.options),
          question.answer, question.explanation, 'medium');
      }
    }

    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export const semesterOneStudyBankChapterCount = chapters.length + physicsChapters.length;
