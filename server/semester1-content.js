const lessons = [
  {
    subject: 'Mathematics',
    paperCode: '0120301',
    paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit I',
    topicTitle: 'Sequences and series',
    locator: 'Mathematics PDF p. 12, Unit I',
    intro: 'This unit develops convergence for sequences and series, including comparison and special tests. यह इकाई अनुक्रमों और श्रेणियों के अभिसरण के मानदंड समझाती है।',
    objectives: 'Define convergence of a sequence; use monotonicity and boundedness; distinguish a sequence from its series; select and justify a convergence test; distinguish absolute from conditional convergence.',
    theory: 'The official list includes an introduction to Indian ancient mathematics and mathematicians (continuous internal evaluation); sequence limits; bounded and monotone sequences; Cauchy’s convergence criterion and Cauchy sequences; limit superior and limit inferior; subsequences; and series of non-negative terms. It lists comparison, Cauchy integral, ratio, root, Raabe logarithmic, de Morgan and Bertrand tests, alternating series and Leibniz’s theorem, and absolute/conditional convergence. A test must be matched to the term structure; a zero term limit alone does not establish convergence.',
    definitions: [['Convergent sequence', 'A sequence (a_n) converges to L when every ε>0 admits N such that n≥N implies |a_n−L|<ε.'], ['Cauchy sequence', 'For every ε>0, there is N such that m,n≥N implies |a_m−a_n|<ε. In R, Cauchy sequences converge.'], ['Absolute convergence', 'A series Σa_n is absolutely convergent when Σ|a_n| converges; conditional convergence means Σa_n converges but Σ|a_n| does not.']],
    formulas: [['Monotone convergence (real sequences)', '\\text{monotone and bounded}\\Rightarrow\\text{convergent}'], ['Ratio-test limit', 'L=\\lim_{n\\to\\infty}\\left|\\frac{a_{n+1}}{a_n}\\right|'], ['p-series', '\\sum_{n=1}^{\\infty}\\frac{1}{n^p}\\text{ converges iff }p>1']],
    derivation: 'For a_n=1/n, the partial sum S_n=1+1/2+…+1/n grows without bound: group terms from 2^k+1 through 2^(k+1); each group has 2^k terms at least 1/2^(k+1), so each group contributes at least 1/2. Hence the harmonic series diverges. By contrast, comparison with the integral of x^−2 shows Σ1/n² converges.',
    example: 'Test Σ(n/2^n), n≥1. Put a_n=n/2^n. Then a_(n+1)/a_n=(n+1)/(2n), whose limit is 1/2<1. The ratio test therefore proves absolute convergence.',
    application: 'Convergence determines whether an infinite approximation has a finite value. Error series in numerical methods, power-series representations, and probability models all depend on justified convergence rather than a finite partial sum looking stable.',
    table: 'Test | Typical clue | Conclusion\\nRatio | factorials or exponentials | L<1 converges; L>1 diverges\\nRoot | nth powers | limsup nth-root <1 converges\\nComparison | positive terms bounded by a known series | transfer the bound carefully\\nAlternating | decreasing terms tending to zero | converges; absolute convergence is separate',
    mistake: 'A_n→0 is necessary for Σa_n to converge but is not sufficient. For a conditional series, do not claim absolute convergence. The ratio test is inconclusive when its limit is 1.',
    examTip: 'Write the hypotheses before naming a test: positivity, monotonicity, comparison direction, and the calculated limit. For Leibniz, verify both decreasing magnitudes and limit zero.',
    short: 'Define a Cauchy sequence. State the monotone convergence principle. What is conditional convergence? When is the ratio test inconclusive?',
    long: 'State and apply the comparison, ratio, and alternating-series tests to suitable examples. Prove that the harmonic series diverges by grouping terms. Explain absolute versus conditional convergence with one example.',
    summary: 'A real sequence converges exactly when it is Cauchy. Monotone bounded sequences converge. For series, use a test whose assumptions are verified; Σ|a_n| convergence implies Σa_n convergence, but not conversely.',
    revision: 'Monotone + bounded ⇒ convergent. Ratio L<1 ⇒ absolute convergence; L>1 ⇒ divergence. Σ1/n^p converges iff p>1. Alternating test: decreasing |a_n|→0. Always check the nth-term condition first.',
    questions: [
      { prompt: 'A real sequence is increasing and bounded above. What follows?', options: ['It converges', 'It must diverge to infinity', 'Its terms must alternate', 'Its limit must be zero'], answer: 0, explanation: 'The monotone convergence theorem states that every increasing sequence bounded above converges to its supremum.' },
      { prompt: 'For a_n=n/2^n, the ratio-test limit |a_(n+1)/a_n| is:', options: ['2', '1', '1/2', '0'], answer: 2, explanation: 'The ratio is (n+1)/(2n), which tends to 1/2; since this is below 1, the series converges absolutely.' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit II', topicTitle: 'Limits, continuity and differentiability', locator: 'Mathematics PDF p. 12, Unit II',
    intro: 'This unit connects limits with continuity and derivatives, then uses compact-interval theorems and the chain rule. सीमा, सततता और अवकलनीयता एक-दूसरे से जुड़ी हुई अवधारणाएँ हैं।',
    objectives: 'Evaluate limits from definitions and algebra; distinguish pointwise from uniform continuity; apply intermediate/extreme-value results with correct interval assumptions; use the chain rule and handle indeterminate forms.',
    theory: 'The listed scope is limits, continuity, and differentiability of a single-variable function; Cauchy and Heine definitions and their equivalence; uniform continuity; Borel’s and boundedness theorems; Bolzano’s and intermediate-value theorems; the extreme-value theorem; Darboux’s intermediate-value theorem for derivatives; the chain rule; and indeterminate forms. Continuity at c requires the function value and limit to agree. Differentiability implies continuity, but continuity alone does not imply differentiability (|x| at zero is a standard counterexample).',
    definitions: [['Limit', 'f(x)→L as x→c means values of f(x) can be made arbitrarily close to L by taking x sufficiently close to c, with x≠c.'], ['Continuity at c', 'f is continuous at c when lim_(x→c) f(x)=f(c).'], ['Uniform continuity', 'One δ works for every pair of points in the domain: |x−y|<δ implies |f(x)−f(y)|<ε.']],
    formulas: [['Derivative from first principles', 'f^{\\prime}(c)=\\lim_{h\\to0}\\frac{f(c+h)-f(c)}{h}'], ['Chain rule', '\\frac{d}{dx}f(g(x))=f^{\\prime}(g(x))g^{\\prime}(x)'], ['Intermediate value property', 'f(a)<k<f(b)\\Rightarrow\\exists c\\in(a,b):f(c)=k\\quad(f\\text{ continuous})']],
    derivation: 'For f(x)=x², the difference quotient at c is ((c+h)²−c²)/h=2c+h. Taking h→0 gives f′(c)=2c. This calculation also shows why the derivative definition excludes h=0 before the limit.',
    example: 'Find the derivative of sin(x²). Let g(x)=x² and f(u)=sin u. The chain rule gives f′(g(x))g′(x)=cos(x²)·2x. The inner derivative is essential.',
    application: 'Continuity validates root-finding by sign changes and guarantees extrema on closed bounded intervals. Differentiability supplies local rates of change in motion, optimization, and error analysis.',
    table: 'Property | What it guarantees | A key limitation\\nContinuous on [a,b] | bounded and attains a maximum/minimum | endpoint inclusion matters\\nDifferentiable at c | continuous at c | the converse can fail\\nUniformly continuous | one δ works throughout the domain | continuity on an open unbounded domain need not suffice',
    mistake: 'Do not apply the intermediate-value theorem without continuity on the whole interval. A derivative can fail at a point even when the function is continuous there.',
    examTip: 'State the interval and theorem hypotheses explicitly. For a chain rule question, identify the outer and inner functions before differentiating.',
    short: 'Give the definition of continuity at a point. Does differentiability imply continuity? State the intermediate-value theorem.',
    long: 'Prove the chain rule or derive a derivative from first principles. Compare pointwise and uniform continuity and give an example separating continuity from differentiability.',
    summary: 'Limits describe nearby behavior; continuity additionally matches the function value; differentiability is a stronger local condition. Compact-interval theorems require their full hypotheses.',
    revision: 'f′(c)=lim[h→0](f(c+h)−f(c))/h. Differentiable ⇒ continuous. Chain rule: (f∘g)′=(f′∘g)g′. Check continuity and closed-interval assumptions before using IVT/EVT.',
    questions: [
      { prompt: 'Which implication is always valid at an interior point?', options: ['Continuity implies differentiability', 'Differentiability implies continuity', 'Boundedness implies continuity', 'A derivative must be continuous'], answer: 1, explanation: 'Differentiability at a point implies continuity there; the converse is false, for example |x| at zero.' },
      { prompt: 'If f is continuous on [a,b] and f(a)<k<f(b), what theorem guarantees f(c)=k for some c?', options: ['Rolle’s theorem', 'Intermediate-value theorem', 'Taylor theorem', 'Cauchy criterion'], answer: 1, explanation: 'The intermediate-value theorem applies to a continuous function on the interval.' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit III', topicTitle: 'Mean value theorems, Taylor series and partial differentiation', locator: 'Mathematics PDF p. 12, Unit III',
    intro: 'Mean-value theorems turn local derivative information into global conclusions; Taylor expansions approximate smooth functions. अवकलज से फलनों के व्यवहार और सन्निकटन का अध्ययन किया जाता है।',
    objectives: 'Check Rolle/Lagrange/Cauchy hypotheses; use Taylor’s theorem with a stated remainder; differentiate products repeatedly; compute partial derivatives; use Euler’s theorem for homogeneous functions.',
    theory: 'The official unit lists Rolle’s theorem, Lagrange and Cauchy mean-value theorems, higher-order mean-value theorems, Taylor’s theorem with remainder forms, successive differentiation, Leibniz’s theorem, Maclaurin/Taylor series, partial differentiation, and Euler’s theorem on homogeneous functions. Taylor’s formula is a finite identity with a remainder; an infinite Taylor series represents a function only where convergence and equality are justified.',
    definitions: [['Homogeneous function', 'A function F is homogeneous of degree r when F(tx,ty)=t^rF(x,y) for admissible t.'], ['Taylor polynomial', 'The degree-n local polynomial at a is Σ_(k=0)^n f^(k)(a)(x−a)^k/k!.'], ['Partial derivative', '∂F/∂x differentiates with respect to x while holding the other independent variables fixed.']],
    formulas: [['Lagrange mean value theorem', 'f^{\\prime}(c)=\\frac{f(b)-f(a)}{b-a}'], ['Taylor formula', 'f(x)=\\sum_{k=0}^{n}\\frac{f^{(k)}(a)}{k!}(x-a)^k+R_n(x)'], ['Euler homogeneous-function theorem', 'xF_x+yF_y=rF\\quad\\text{for degree }r']],
    derivation: 'For f(x)=e^x at a=0, f^(k)(0)=1 for every k. Taylor’s polynomial through degree 2 is 1+x+x²/2, with a remainder controlled by the third derivative on the interval. This is a local approximation, not an automatic identity for every x.',
    example: 'Approximate e^0.1 to second order: 1+0.1+(0.1)²/2=1.105. The exact value is about 1.10517; the small difference is the remainder, not an algebraic error.',
    application: 'Taylor polynomials support numerical computation, uncertainty estimates, and local models in physics. Mean-value theorems justify monotonicity tests and error bounds.',
    table: 'Theorem | Conditions to check | Main conclusion\\nRolle | continuous [a,b], differentiable (a,b), f(a)=f(b) | some c has f′(c)=0\\nLagrange MVT | continuous [a,b], differentiable (a,b) | derivative equals secant slope\\nCauchy MVT | both functions continuous/differentiable as specified | relates their derivative changes',
    mistake: 'A Taylor polynomial is not the same as a convergent Taylor series. Do not invoke a mean-value theorem across a discontinuity or where differentiability fails.',
    examTip: 'Write each theorem’s hypotheses before the conclusion. For a Taylor question, specify center, degree, and remainder form.',
    short: 'State Lagrange’s mean value theorem. What does the remainder in Taylor’s formula measure? Define a homogeneous function.',
    long: 'State and prove Taylor’s theorem in one remainder form. Derive Euler’s theorem for a differentiable homogeneous function. Use a mean-value theorem to establish an inequality.',
    summary: 'Mean-value theorems connect derivative and finite changes. Taylor’s formula separates polynomial approximation from its remainder. Verify smoothness and convergence conditions rather than assuming them.',
    revision: 'MVT: f′(c)=(f(b)−f(a))/(b−a). Taylor: Σf^(k)(a)(x−a)^k/k! + remainder. Degree-r homogeneous F: xF_x+yF_y=rF.',
    questions: [
      { prompt: 'Which condition is required by Rolle’s theorem in addition to continuity and differentiability?', options: ['f(a)=f(b)', 'f′(a)=f′(b)', 'f is periodic', 'f is bounded on all of R'], answer: 0, explanation: 'Rolle’s theorem requires equal endpoint values on the closed interval.' },
      { prompt: 'The Taylor polynomial of e^x at 0 through degree 2 is:', options: ['1+x', '1+x+x²/2', 'x+x²', '1+x²/2'], answer: 1, explanation: 'All derivatives of e^x at 0 equal 1, giving 1+x+x²/2.' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit IV', topicTitle: 'Curve tracing and differential geometry basics', locator: 'Mathematics PDF p. 12, Unit IV',
    intro: 'This unit uses derivatives to study tangents, normals, curvature, and the shape of Cartesian, polar, and parametric curves. वक्रों का आकार अवकलज और वक्रता से समझा जाता है।',
    objectives: 'Find tangent/normal and asymptote candidates; use curvature and concavity; identify inflection and multiple points; trace a curve from parametric or polar data.',
    theory: 'The listed items are tangents and normals, asymptotes, curvature, evolutes and involutes, tests for concavity and convexity, points of inflexion, multiple points, parametric representation and tracing, and tracing in Cartesian and polar forms. Curve tracing combines symmetry, intercepts, derivatives, limits, and singular behavior; a sketch should be supported by these checks.',
    definitions: [['Tangent slope', 'For y=f(x), the tangent slope at a differentiable point is f′(x).'], ['Curvature', 'For a regular plane curve, curvature measures the rate at which its unit tangent changes with arc length.'], ['Inflection point', 'A point where concavity changes; a zero second derivative alone is not sufficient.']],
    formulas: [['Parametric tangent', '\\frac{dy}{dx}=\\frac{dy/dt}{dx/dt}\\quad(dx/dt\\ne0)'], ['Curvature of y=f(x)', '\\kappa=\\frac{|y^{\\prime\\prime}|}{(1+(y^{\\prime})^2)^{3/2}}'], ['Polar arc-length element', 'ds=\\sqrt{r^2+\\left(\\frac{dr}{d\\theta}\\right)^2}\\,d\\theta']],
    derivation: 'For x=t, y=t², dy/dx=(dy/dt)/(dx/dt)=2t. At t=1 the point is (1,1) and the slope is 2, so the tangent is y−1=2(x−1). The normal has slope −1/2.',
    example: 'For y=x², y′=2x and y″=2>0, so the graph is concave upward everywhere. At x=0 the tangent is horizontal, but there is no inflection because concavity does not change.',
    application: 'Curve geometry is used in orbital paths, optical design, road/rail alignment, and geometric modeling. Curvature indicates how sharply a path turns.',
    table: 'Curve form | Tangent calculation | Caution\\nCartesian y=f(x) | slope f′(x) | inspect vertical tangents separately\\nParametric x(t),y(t) | (dy/dt)/(dx/dt) | denominator may vanish\\nPolar r(θ) | convert x=r cosθ,y=r sinθ or use polar formulas | check symmetry and origin behavior',
    mistake: 'A point with y″=0 is only a possible inflection point. An asymptote candidate must be checked with a limit; a vertical tangent is not automatically an asymptote.',
    examTip: 'Trace in a fixed order: domain, symmetry, intercepts, asymptotes, stationary points, concavity, then a labeled sketch.',
    short: 'Define curvature. How is dy/dx computed for a parametric curve? What condition distinguishes an inflection point?',
    long: 'Trace a given Cartesian or polar curve, showing symmetry, asymptotes, and stationary points. Derive the parametric tangent formula and discuss its exceptional cases.',
    summary: 'A reliable sketch is a consequence of limits and derivatives. Parametric and polar representations need their own tangent/arc-length formulas and singularity checks.',
    revision: 'Parametric slope = ẏ/ẋ. Curvature for y(x): |y″|/(1+y′²)^(3/2). y″=0 is a candidate, not proof, of inflection. Check limits for asymptotes.',
    questions: [
      { prompt: 'For x=t, y=t², what is the tangent slope at t=1?', options: ['1', '2', '−2', '0'], answer: 1, explanation: 'dy/dx=(2t)/1=2t, so the slope at t=1 is 2.' },
      { prompt: 'If y″(a)=0, which conclusion is justified without further checks?', options: ['There is definitely an inflection', 'There is a candidate inflection point', 'There is a vertical asymptote', 'The curve is a straight line'], answer: 1, explanation: 'Concavity must change across the point; a zero second derivative alone is insufficient.' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit V', topicTitle: 'Definite integrals and the fundamental theorem', locator: 'Mathematics PDF p. 13, Unit V',
    intro: 'The definite integral is built from limits of sums and linked to antiderivatives by the fundamental theorem. निश्चित समाकलन क्षेत्रफल और संचय का गणितीय रूप है।',
    objectives: 'Interpret Riemann sums; recognize integrability conditions; apply the fundamental theorem; use integral mean-value results; differentiate an integral when its limits or integrand vary.',
    theory: 'The official list covers definite integrals as limits of sums, the Riemann integral, integrability of continuous and monotone functions, the fundamental theorem of integral calculus, mean-value theorems of integral calculus, and differentiation under the sign of integration. For a continuous f, the integral accumulates signed area; the fundamental theorem identifies its derivative and evaluates it through an antiderivative.',
    definitions: [['Riemann sum', 'A finite sum Σ f(ξ_i)Δx_i approximating accumulated signed area over a partition.'], ['Definite integral', 'The limit of Riemann sums as the largest subinterval width tends to zero, when that limit exists.'], ['Antiderivative', 'F is an antiderivative of f on an interval if F′=f there.']],
    formulas: [['Fundamental theorem (evaluation)', '\\int_a^b f(x)\\,dx=F(b)-F(a)\\quad(F^{\\prime}=f)'], ['Accumulation function', 'G(x)=\\int_a^x f(t)\\,dt\\Rightarrow G^{\\prime}(x)=f(x)'], ['Leibniz rule (fixed limits)', '\\frac{d}{d\\alpha}\\int_a^b f(x,\\alpha)\\,dx=\\int_a^b\\frac{\\partial f}{\\partial\\alpha}\\,dx']],
    derivation: 'Evaluate ∫₀¹2x dx. An antiderivative is F(x)=x²; hence the integral is F(1)−F(0)=1. As an accumulation function, G(x)=∫₀ˣ2t dt=x², and G′(x)=2x, recovering the integrand.',
    example: 'Compute ∫₀¹x e^(x²)dx. Set u=x², du=2x dx, so the integral is (1/2)∫₀¹e^u du=(e−1)/2. Transform both limits after substitution.',
    application: 'Definite integrals measure work, probability, mass, charge, and total change from a rate. The accumulation form is the mathematical basis for interpreting a changing quantity over an interval.',
    table: 'Question | Appropriate idea | Check\\nArea under y=f(x) | signed definite integral | split where f changes sign for geometric area\\nVariable upper limit | accumulation function | use continuity near the limit\\nParameter in integrand | differentiation under integral | justify regularity/interchange',
    mistake: 'A definite integral is signed, not always positive. Do not forget the factor from substitution or change the variable limits inconsistently.',
    examTip: 'State an antiderivative and evaluate F(b)−F(a) with parentheses. For variable limits, use Leibniz’s rule and include endpoint terms when limits vary.',
    short: 'What is a Riemann sum? State the evaluation part of the fundamental theorem. Is a definite integral always nonnegative?',
    long: 'Explain the Riemann-integral definition and state the fundamental theorem. Derive the accumulation-function result and evaluate an integral by substitution.',
    summary: 'Riemann sums lead to definite integrals. For continuous f, an antiderivative evaluates the integral, while the accumulation function differentiates back to f.',
    revision: '∫ₐᵇf=F(b)−F(a). d/dx ∫ₐˣf(t)dt=f(x). Signed area may be negative. Check integrability, limits, and substitution factors.',
    questions: [
      { prompt: 'If F′(x)=f(x), then ∫ₐᵇ f(x)dx equals:', options: ['F(a)+F(b)', 'F(b)−F(a)', 'f(b)−f(a)', 'F′(b)'], answer: 1, explanation: 'The fundamental theorem evaluates a definite integral as the upper antiderivative value minus the lower one.' },
      { prompt: 'For continuous f, the derivative of G(x)=∫₀ˣf(t)dt is:', options: ['f(x)', 'F(x)', '0', '∫₀ˣf′(t)dt'], answer: 0, explanation: 'The accumulation-function form of the fundamental theorem gives G′(x)=f(x).' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit VI', topicTitle: 'Improper integrals and beta/gamma functions', locator: 'Mathematics PDF p. 13, Unit VI',
    intro: 'Improper integrals extend integration to infinite intervals or unbounded integrands by limits. अनुचित समाकलनों में सीमाओं को सावधानी से limit के रूप में लेते हैं।',
    objectives: 'Classify an improper integral; write the defining limit; test convergence; distinguish absolute behavior; recognize beta and gamma function identities.',
    theory: 'The listed scope is classification and convergence of improper integrals, comparison, μ-test, Abel’s test, Dirichlet’s test, quotient test, and beta and gamma functions. An infinite endpoint or singularity is handled by a one-sided limit. If the defining limit is finite the integral converges; otherwise it diverges. Do not split a two-sided improper integral at a singularity without checking both one-sided limits.',
    definitions: [['Improper integral at infinity', '∫ₐ^∞f is defined as lim_(R→∞)∫ₐᴿf, if the limit exists finitely.'], ['Singular endpoint', 'An endpoint where f is unbounded; define the integral using a limit approaching that endpoint.'], ['Gamma function', 'For s>0, Γ(s)=∫₀^∞x^(s−1)e^(−x)dx, with Γ(s+1)=sΓ(s).']],
    formulas: [['Power-integral criterion', '\\int_1^{\\infty}x^{-p}\\,dx\\text{ converges iff }p>1'], ['Gamma recurrence', '\\Gamma(s+1)=s\\Gamma(s),\\qquad\\Gamma(n+1)=n!'], ['Beta-gamma relation', 'B(p,q)=\\frac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}\\quad(p,q>0)']],
    derivation: 'For p≠1, ∫₁ᴿx^−p dx=(R^(1−p)−1)/(1−p). As R→∞ this has a finite limit exactly when p>1, yielding 1/(p−1). For p=1 the value is log R and diverges.',
    example: 'Evaluate ∫₁^∞x^−2 dx. The limit is lim_(R→∞)[−1/x]₁ᴿ=lim(1−1/R)=1, so it converges.',
    application: 'Improper integrals normalize probability densities on unbounded domains and determine total mass, energy, or signal response when a model extends indefinitely.',
    table: 'Type | Definition | Typical check\\nInfinite interval | limit as R→∞ | compare tail to x^−p\\nEndpoint singularity | limit as ε→0+ | analyze each endpoint separately\\nOscillatory tail | cancellation may matter | Dirichlet/Abel hypotheses must be checked',
    mistake: 'Do not substitute infinity as an ordinary endpoint. Convergence of a symmetric principal value does not necessarily mean the improper integral converges.',
    examTip: 'Rewrite the integral as a limit before integrating. Name the test and verify its hypotheses; handle every singular endpoint separately.',
    short: 'How is ∫ₐ^∞f defined? For which p does ∫₁^∞x^−p converge? State the gamma recurrence.',
    long: 'Classify improper integrals and prove the power-integral criterion. Compare convergence tests and explain the beta-gamma relation.',
    summary: 'Improper integrals are limits, not ordinary endpoint substitutions. Their convergence depends on tail/singularity behavior; the beta and gamma functions provide useful integral families.',
    revision: '∫₁^∞x^−p=1/(p−1) for p>1; otherwise divergent. Γ(s+1)=sΓ(s), Γ(n+1)=n!. Analyze every improper endpoint separately.',
    questions: [
      { prompt: 'For which values of p does ∫₁^∞x^−p dx converge?', options: ['p<0', 'p=1 only', 'p>1', 'all real p'], answer: 2, explanation: 'Its value is 1/(p−1) when p>1; at p=1 it grows logarithmically and for p<1 it does not have a finite limit.' },
      { prompt: 'Which recurrence is satisfied by the gamma function for s>0?', options: ['Γ(s+1)=sΓ(s)', 'Γ(s+1)=Γ(s)/s', 'Γ(s)=s+1', 'Γ(1)=0'], answer: 0, explanation: 'Integration by parts in the gamma integral gives Γ(s+1)=sΓ(s).' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit VII', topicTitle: 'Applications of integration and multiple integrals', locator: 'Mathematics PDF p. 13, Unit VII',
    intro: 'Integration extends from one-dimensional accumulation to lengths, surfaces, volumes, and multiple integrals. समाकलन से लंबाई, पृष्ठीय क्षेत्रफल और आयतन निकाले जाते हैं।',
    objectives: 'Set correct limits for a region; compute volumes/surfaces of revolution; state Pappus’ theorem with its conditions; change the order of a double integral; recognize the listed multiple-integral results.',
    theory: 'The official topics are rectification, volumes and surfaces of solids of revolution, Pappus theorem, multiple integrals, changing the order of double integration, Dirichlet’s theorem, and Liouville’s theorem for multiple integrals. A double integral accumulates over a planar region; reversing the order requires describing the same region with new bounds. Pappus’ centroid theorems apply under their geometric conditions, including an axis in the plane that does not intersect the generating region.',
    definitions: [['Rectification', 'Finding the length of a curve by integrating its arc-length element.'], ['Double integral', 'The limit of sums of values over small area elements in a region, when it exists.'], ['Region bounds', 'Iterated-integral limits that describe each point of the region exactly once.']],
    formulas: [['Cartesian arc length', 'L=\\int_a^b\\sqrt{1+(y^{\\prime})^2}\\,dx'], ['Volume by disks/washers', 'V=\\pi\\int_a^b(R(x)^2-r(x)^2)\\,dx'], ['Double integral', '\\iint_R f(x,y)\\,dA']],
    derivation: 'For R={(x,y):0≤x≤1, 0≤y≤x}, integrate 1 over the region. With vertical slices, ∫₀¹∫₀ˣ1 dy dx=∫₀¹x dx=1/2. Reversing the order describes the same triangle as 0≤y≤1 and y≤x≤1, giving ∫₀¹∫ᵧ¹1 dx dy=1/2.',
    example: 'Find the volume formed by rotating y=x, 0≤x≤1, about the x-axis. Disk radius is x, so V=π∫₀¹x²dx=π/3. The radius is the distance to the axis.',
    application: 'Multiple integrals model mass and probability over regions; revolution integrals calculate volumes in engineering and geometry; arc length measures path length.',
    table: 'Method | Setup | Typical error\\nDisk/washer | π∫(outer²−inner²)dx | forgetting to square radii\\nDouble integral | describe region, then integrate | bounds describe a different region\\nOrder reversal | sketch and solve boundary inequalities | swapping symbols without changing limits',
    mistake: 'When reversing integration order, redraw the region and derive new bounds. Pappus’ centroid theorem cannot be applied blindly when the axis crosses the generating region.',
    examTip: 'Sketch the region before writing iterated limits. Mark the rotation axis and use radii measured perpendicular to it.',
    short: 'What does rectification find? State the disk formula. Why can changing the order require new limits?',
    long: 'Reverse the order of integration for a triangular region and evaluate the integral. Derive the disk volume formula and state the conditions for Pappus’ theorem.',
    summary: 'Integration accumulates length, area, volume, and other quantities. Correct geometry and bounds matter as much as the antiderivative.',
    revision: 'Arc length: ∫√(1+y′²)dx. Disk volume: π∫R²dx. For double integrals, sketch the region first; reverse order by deriving—not swapping—the bounds.',
    questions: [
      { prompt: 'The area of {(x,y):0≤y≤x≤1} is:', options: ['1', '1/2', '2', 'π'], answer: 1, explanation: 'The area is ∫₀¹x dx=1/2.' },
      { prompt: 'When reversing a double integral, what must be done?', options: ['Only exchange dx and dy', 'Redescribe the region and derive bounds', 'Negate the integrand', 'Set every bound to zero'], answer: 1, explanation: 'The same region must be represented using the new order, which generally changes the limits.' }
    ]
  },
  {
    subject: 'Mathematics', paperCode: '0120301', paperTitle: 'Differential Calculus & Integral Calculus',
    unitTitle: 'Unit VIII', topicTitle: 'Vector calculus and integral theorems', locator: 'Mathematics PDF p. 13, Unit VIII',
    intro: 'Vector calculus combines scalar and vector fields with differential and integral operators. वेक्टर क्षेत्र के परिवर्तन और flux को अवकलज तथा समाकलन से मापते हैं।',
    objectives: 'Compute gradient, divergence, and curl; interpret directional derivatives and surface normals; distinguish line/surface/volume integrals; state Gauss, Green, and Stokes theorems.',
    theory: 'The listed scope is vector differentiation, gradient, divergence and curl, normal on a surface, directional derivative, vector integration, and Gauss, Green, and Stokes theorems (without proof), with related properties. The operators describe local change, source strength, and rotation; the integral theorems relate boundary behavior to interior behavior. This guide states the theorems but does not claim their proofs are required by the source.',
    definitions: [['Gradient', 'For scalar φ, ∇φ points in the direction of greatest increase; its magnitude is the maximum directional rate.'], ['Divergence', '∇·F is local outward source strength per unit volume.'], ['Curl', '∇×F measures local rotational tendency of a vector field.']],
    formulas: [['Directional derivative', 'D_{\\mathbf u}\\phi=\\nabla\\phi\\cdot\\mathbf u\\quad(|\\mathbf u|=1)'], ['Gauss theorem', '\\iiint_V\\nabla\\cdot\\mathbf F\\,dV=\\iint_{\\partial V}\\mathbf F\\cdot\\mathbf n\\,dS'], ['Stokes theorem', '\\iint_S(\\nabla\\times\\mathbf F)\\cdot\\mathbf n\\,dS=\\oint_{\\partial S}\\mathbf F\\cdot d\\mathbf r']],
    derivation: 'For φ=x²+y²+z², ∇φ=(2x,2y,2z). At (1,0,0), the unit direction u=(0,1,0) gives directional derivative ∇φ·u=0: moving tangentially to the sphere at that point causes no first-order change.',
    example: 'For F=(x,y,z) on the unit sphere, ∇·F=3. Gauss’ theorem gives outward flux =∭_V3dV=3·(4π/3)=4π, agreeing with the direct surface result F·n=1.',
    application: 'The operators describe electrostatic fields, incompressible flow, heat gradients, and flux through surfaces. Integral theorems often turn a difficult boundary calculation into a simpler volume or surface calculation.',
    table: 'Operator | Input | Interpretation\\n∇φ | scalar field | direction/rate of greatest increase\\n∇·F | vector field | source or sink density\\n∇×F | vector field | local circulation density',
    mistake: 'Normalize the direction vector before a directional derivative. Use an outward normal consistently in Gauss’ theorem and match the boundary orientation in Stokes’ theorem.',
    examTip: 'Check whether the question is local (∇ operators) or global (integrals). For each theorem, identify the surface/volume and its oriented boundary.',
    short: 'What does divergence measure? Define the directional derivative. State Gauss’ theorem.',
    long: 'State Gauss, Green, and Stokes theorems and explain their boundary/interior relationship. Compute the gradient, divergence, and curl of a given field.',
    summary: 'Gradient acts on scalar fields; divergence and curl act on vector fields. Gauss/Green/Stokes connect suitable interior integrals with oriented boundary integrals.',
    revision: 'D_uφ=∇φ·u for unit u. ∇·F is divergence; ∇×F is curl. The source lists Gauss, Green, and Stokes without proof.',
    questions: [
      { prompt: 'For F=(x,y,z), the divergence in three dimensions is:', options: ['0', '1', '2', '3'], answer: 3, explanation: '∇·F=∂x/∂x+∂y/∂y+∂z/∂z=1+1+1=3.' },
      { prompt: 'The gradient of a scalar field points in which direction?', options: ['Direction of greatest increase', 'Direction of zero change always', 'Direction of greatest decrease', 'It has no direction'], answer: 0, explanation: 'The gradient points in the direction of the maximum local rate of increase.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit I', topicTitle: 'Vector Algebra', locator: 'Physics PDF p. 8, Unit I',
    intro: 'Vectors encode magnitude and direction; their products have distinct geometric and physical meanings. सदिश में परिमाण और दिशा दोनों होते हैं।',
    objectives: 'Distinguish scalar/vector/pseudo-scalar/pseudo-vector; resolve components; compute dot, cross, wedge, and triple products; interpret position, separation, and displacement vectors.',
    theory: 'The unit is titled Vector Algebra. The official scope includes coordinate rotation, reflection, and inversion for defining scalars, vectors, pseudo-scalars, and pseudo-vectors (with physical examples); 2D/3D component form; geometric and physical meanings of addition/subtraction, dot, wedge, cross, and triple products; and position, separation, and displacement vectors. A dot product is scalar-valued; a cross product is axial and depends on orientation.',
    definitions: [['Vector', 'A quantity with components that transform as a direction-bearing object under coordinate changes.'], ['Scalar', 'A quantity unchanged by rotation/reflection of coordinate axes.'], ['Pseudo-vector', 'An axial vector that changes differently from a polar vector under reflection, as angular momentum does.']],
    formulas: [['Dot product', '\\mathbf A\\cdot\\mathbf B=AB\\cos\\theta'], ['Cross product magnitude', '|\\mathbf A\\times\\mathbf B|=AB\\sin\\theta'], ['Scalar triple product', '[\\mathbf A,\\mathbf B,\\mathbf C]=\\mathbf A\\cdot(\\mathbf B\\times\\mathbf C)']],
    derivation: 'The component formula follows by resolving B into a component parallel to A and one perpendicular to A: A·B=|A||B|cosθ. The cross product magnitude is the parallelogram area ABsinθ; its direction is fixed by the right-hand rule.',
    example: 'Let A=(1,2,0), B=(3,4,0). Then A·B=3+8=11 and A×B=(0,0,−2). The dot product measures alignment; the cross product magnitude 2 is the parallelogram area.',
    application: 'Displacement and velocity are polar vectors; torque and angular momentum are axial vectors. Vector products express work, area, torque, and volume.',
    table: 'Operation | Result | Geometric meaning\\nA·B | scalar | projection/alignment\\nA×B | axial vector | oriented area normal\\nA·(B×C) | scalar | signed parallelepiped volume',
    mistake: 'Do not use the cross product in 2D without embedding vectors in 3D. A×B=−B×A, but A·B=B·A.',
    examTip: 'Write components and the coordinate convention before calculating. State whether a product returns a scalar or vector and include orientation.',
    short: 'Distinguish a scalar from a vector. What does the dot product measure? Give an example of a pseudo-vector.',
    long: 'Derive the component forms of dot and cross products and discuss their behavior under reflection. Explain position, separation, and displacement vectors.',
    summary: 'Dot product measures alignment; cross product gives an oriented area vector; the scalar triple product gives signed volume. Coordinate transformations distinguish polar and axial quantities.',
    revision: 'A·B=AB cosθ; |A×B|=AB sinθ. Dot is commutative; cross is anti-commutative. Torque and angular momentum are standard axial-vector examples.',
    questions: [
      { prompt: 'If two nonzero vectors are perpendicular, their dot product is:', options: ['AB', '0', 'A+B', 'AB sinθ'], answer: 1, explanation: 'A·B=AB cos(π/2)=0.' },
      { prompt: 'Which is an axial-vector example?', options: ['Position', 'Displacement', 'Torque', 'Temperature'], answer: 2, explanation: 'Torque transforms as a pseudo-vector under reflection, unlike polar displacement vectors.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit II', topicTitle: 'Vector Calculus', locator: 'Physics PDF p. 8, Unit II',
    intro: 'Vector calculus describes how scalar and vector fields vary through space. वेक्टर कलन स्थान में क्षेत्रों के परिवर्तन को मापता है।',
    objectives: 'Interpret gradient, divergence, and curl; set up line, flux, and volume integrals; state the listed theorems; recognize the Dirac delta as a localized distribution.',
    theory: 'The official Vector Calculus unit lists geometric and physical interpretations of vector differentiation; gradient, divergence, and curl; vector integration; line, surface (flux), and volume integrals; gradient, Gauss-divergence, Stokes-curl, and Green’s theorems (statement only); and introduction to the Dirac delta function. The gradient acts on a scalar; divergence/curl act on a vector. The theorems require suitable smoothness and compatible orientation.',
    definitions: [['Gradient', '∇φ gives the direction and magnitude of greatest local increase of scalar φ.'], ['Flux', 'The surface integral ∫F·n dS measures field flow through an oriented surface.'], ['Dirac delta', 'A distribution concentrated at a point, normalized so its integral against a suitable function selects that function’s value there.']],
    formulas: [['Gradient', '\\nabla\\phi=(\\partial_x\\phi,\\partial_y\\phi,\\partial_z\\phi)'], ['Divergence', '\\nabla\\cdot\\mathbf F=\\partial_xF_x+\\partial_yF_y+\\partial_zF_z'], ['Delta sampling property', '\\int_{-\\infty}^{\\infty}\\delta(x-a)f(x)\\,dx=f(a)']],
    derivation: 'For F=(x,y,z), divergence is 1+1+1=3. On a sphere of radius R, the outward flux is 3 times the enclosed volume by Gauss’ theorem: 3·(4πR³/3)=4πR³. The direct flux also equals 4πR³ because F·n=R.',
    example: 'For φ=x²+y²+z² at (1,0,0), ∇φ=(2,0,0). Along the unit direction u=(0,1,0), D_uφ=∇φ·u=0.',
    application: 'Flux is used for fluid flow and electromagnetic fields; divergence detects sources/sinks; curl detects local circulation. The delta distribution idealizes a point source.',
    table: 'Integral | Integrand | Geometric reading\\nLine | F·dr | work/circulation along a path\\nSurface | F·n dS | flux through an oriented surface\\nVolume | scalar or vector density dV | accumulated interior quantity',
    mistake: 'Do not treat δ(x) as an ordinary finite-valued function. Check units, orientation, and whether a surface is open or closed before applying a theorem.',
    examTip: 'The syllabus asks for theorem statements here; name the orientation and boundary relation accurately. Do not claim a theorem applies before checking its surface/field conditions.',
    short: 'What does curl represent? Distinguish flux from a line integral. State the delta sampling property.',
    long: 'State Gauss and Stokes theorems and explain their physical interpretations. Calculate gradient, divergence, and curl for a specified field.',
    summary: 'Vector differential operators summarize local change; integrals accumulate along curves, across surfaces, or through volumes. The stated integral theorems connect these quantities.',
    revision: '∇φ: scalar→vector; ∇·F: vector→scalar; ∇×F: vector→vector. Flux = ∫F·n dS. δ samples: ∫δ(x−a)f(x)dx=f(a).',
    questions: [
      { prompt: 'The divergence of F=(x,y,z) is:', options: ['0', '1', '2', '3'], answer: 3, explanation: 'Each component contributes a unit partial derivative, so the sum is 3.' },
      { prompt: 'What does ∫F·n dS represent?', options: ['Line length', 'Flux through an oriented surface', 'Potential at a point', 'A scalar derivative'], answer: 1, explanation: 'The normal component integrated over a surface is the flux through that oriented surface.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit III', topicTitle: 'Coordinate systems', locator: 'Physics PDF p. 8, Unit III',
    intro: 'Cartesian, spherical, and cylindrical coordinates describe the same point and field using different geometries. निर्देशांक प्रणाली का चुनाव समस्या की सममिति के अनुसार करें।',
    objectives: 'Convert coordinates; identify basis vectors and scale factors; transform displacement and volume elements; express gradient/divergence/curl in common coordinates; resolve velocity and acceleration components.',
    theory: 'The unit lists 2D/3D Cartesian, spherical, and cylindrical coordinate systems; basis vectors and transformation equations; displacement, arc-length, area, and volume elements; gradient, divergence, and curl in different systems; and velocity and acceleration components. Cylindrical coordinates suit axial symmetry; spherical coordinates suit radial symmetry. Coordinate singularities (such as r=0 or polar angle endpoints) require care.',
    definitions: [['Cylindrical coordinates', '(ρ,φ,z) with x=ρcosφ, y=ρsinφ, z=z.'], ['Spherical coordinates', '(r,θ,φ) with θ measured from +z and φ the azimuth in the xy-plane.'], ['Scale factor', 'The factor converting a coordinate increment into physical length along its coordinate direction.']],
    formulas: [['Cylindrical volume element', 'dV=\\rho\\,d\\rho\\,d\\phi\\,dz'], ['Spherical volume element', 'dV=r^2\\sin\\theta\\,dr\\,d\\theta\\,d\\phi'], ['Cartesian gradient', '\\nabla f=\\hat{\\mathbf x}f_x+\\hat{\\mathbf y}f_y+\\hat{\\mathbf z}f_z']],
    derivation: 'A small cylindrical wedge has base area (ρ dφ)dρ and height dz, so dV=ρ dρ dφ dz. The factor ρ appears because an angular increment dφ has arc length ρdφ.',
    example: 'Convert (x,y,z)=(1,1,√2) to spherical coordinates. r=√(1+1+2)=2; θ=arccos(z/r)=π/4; φ=atan2(y,x)=π/4. The chosen convention is stated explicitly.',
    application: 'Coordinate choice simplifies field equations: cylindrical systems model wires and pipes; spherical systems model point masses, stars, and central fields.',
    table: 'System | Natural symmetry | Volume element\\nCartesian | rectangular boundaries | dx dy dz\\nCylindrical | axisymmetric | ρ dρ dφ dz\\nSpherical | radial | r² sinθ dr dθ dφ',
    mistake: 'Do not interchange the spherical polar angle θ with azimuth φ. Include the Jacobian factor in volume integrals.',
    examTip: 'State the coordinate convention and angle ranges. Check a transformed point by substituting back into x,y,z.',
    short: 'Write the cylindrical volume element. Which angle is measured from the +z-axis in the stated spherical convention?',
    long: 'Derive the cylindrical volume element and transform a vector or scalar field between Cartesian and spherical coordinates.',
    summary: 'Coordinates encode geometry. Basis, scale factors, and Jacobians—not just coordinate names—determine differential operators and integration elements.',
    revision: 'Cylindrical: dV=ρdρdφdz. Spherical (θ from +z): dV=r²sinθ drdθdφ. Check angle convention and Jacobian.',
    questions: [
      { prompt: 'In spherical coordinates with θ measured from +z, what is the volume element?', options: ['r sinθ drdθdφ', 'r² sinθ drdθdφ', 'r² drdθdφ', 'drdθdφ'], answer: 1, explanation: 'The spherical Jacobian is r² sinθ.' },
      { prompt: 'The cylindrical-coordinate arc length associated with azimuth increment dφ at radius ρ is:', options: ['dφ/ρ', 'ρdφ', 'ρ²dφ', 'dρdφ'], answer: 1, explanation: 'Arc length on a circle of radius ρ is ρ times the angular increment.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit IV', topicTitle: 'Introduction to tensors', locator: 'Physics PDF p. 8, Unit IV',
    intro: 'Tensors generalize scalars and vectors to quantities whose components obey coordinate-transformation laws. टेन्सर के घटक निर्देशांक परिवर्तन के अनुसार बदलते हैं।',
    objectives: 'Explain invariance of physical laws; distinguish covariant and contravariant components; use index and summation notation; identify symmetric/antisymmetric tensors and 4-vectors.',
    theory: 'The official list covers invariance of physical laws under coordinate systems as a basis for tensors; contravariant, covariant, and mixed tensors and ranks; 4-vectors; index notation and summation convention; symmetric and skew-symmetric tensors; and examples in physics. A tensor is defined by its transformation rule, not merely by arranging numbers in an array. This introductory guide uses Cartesian/relativistic notation and does not assume a full tensor-calculus course.',
    definitions: [['Rank (order)', 'The number of covariant and contravariant indices of a tensor.'], ['Covariant component', 'A lower-index component transforming with the coordinate differential/Jacobian convention.'], ['4-vector', 'A four-component object transforming as a vector in spacetime; a common position convention is (ct,x,y,z).']],
    formulas: [['Einstein summation', 'a_i b_i=\\sum_{i=1}^{3}a_i b_i'], ['Mixed tensor transformation', 'T\\prime{}^{i}{}_{j}=\\frac{\\partial x\\prime{}^{i}}{\\partial x^k}\\frac{\\partial x^l}{\\partial x\\prime{}^{j}}T^k{}_l'], ['Symmetric / skew-symmetric', 'T_{ij}=T_{ji}\\qquad\\text{or}\\qquad T_{ij}=-T_{ji}']],
    derivation: 'Any square matrix A can be decomposed into symmetric and skew-symmetric parts: A=(A+Aᵀ)/2+(A−Aᵀ)/2. The first is unchanged by transpose; the second changes sign. This algebraic split does not by itself prove a matrix is a tensor; the transformation law is still required.',
    example: 'For a vector a=(1,2,3), Einstein notation gives a_i a_i=1²+2²+3²=14. The repeated index is summed; it is not a fourth component.',
    application: 'Stress, strain, inertia, and electromagnetic quantities use tensor components so their physical laws do not depend on a chosen coordinate frame.',
    table: 'Object | Components | Typical example\\nScalar | no index | mass, temperature\\nVector | one index | displacement, 4-position\\nRank-2 tensor | two indices | inertia or stress tensor',
    mistake: 'Do not infer tensor character from matrix shape. State the index range and summation convention; distinguish upper and lower indices.',
    examTip: 'When asked to identify a tensor, write its transformation rule or invariant meaning. Use repeated-index notation consistently.',
    short: 'What determines whether an array is a tensor? Define rank. Give one symmetric-tensor example.',
    long: 'Explain covariant, contravariant, and mixed components; derive the symmetric/skew-symmetric decomposition of a rank-2 array.',
    summary: 'Tensor components transform by defined laws. Rank counts indices; Einstein notation abbreviates sums; symmetry is a component relation, not a transformation rule.',
    revision: 'A_iB_i means sum over i. Symmetric: Tᵢⱼ=Tⱼᵢ; skew: Tᵢⱼ=−Tⱼᵢ. Verify transformation behavior before calling an array a tensor.',
    questions: [
      { prompt: 'In Einstein notation, a repeated index in a_i b_i indicates:', options: ['Multiplication with no sum', 'Summation over that index', 'A vector derivative', 'A tensor of rank four'], answer: 1, explanation: 'The repeated index is summed over its stated range.' },
      { prompt: 'Which condition defines a symmetric rank-2 array?', options: ['T_ij=−T_ji', 'T_ij=T_ji', 'T_ii=0 always', 'T_ij is a vector'], answer: 1, explanation: 'Symmetry means the components are unchanged when the two indices are exchanged.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit V', topicTitle: 'Dynamics of a system of particles', locator: 'Physics PDF p. 9, Unit V',
    intro: 'A system of particles can be described through its center of mass and total momentum. कण-तंत्र का कुल संवेग बाहरी बल से बदलता है।',
    objectives: 'Locate the center of mass; distinguish internal/external forces; derive total-momentum balance; interpret Newton’s axioms and reference frames.',
    theory: 'The official unit lists historical development of mechanics up to Newton; background, statement, and critical analysis of Newton’s axioms; dynamics of a particle system; center-of-mass motion; conservation laws and deductions; and rotating frames of reference. Internal forces cancel in the total momentum balance for an isolated interacting system under Newton’s third-law assumptions; external force controls center-of-mass acceleration.',
    definitions: [['Center of mass', 'The mass-weighted position R=(Σmᵢrᵢ)/(Σmᵢ).'], ['Total momentum', 'P=Σmᵢvᵢ for the particles in the system.'], ['Rotating frame', 'A non-inertial frame whose axes rotate relative to an inertial frame; fictitious terms appear in its equations.']],
    formulas: [['Momentum balance', '\\frac{d\\mathbf P}{dt}=\\mathbf F_{\\rm ext}'], ['Center-of-mass acceleration', 'M\\mathbf a_{\\rm CM}=\\mathbf F_{\\rm ext}'], ['Two-particle center of mass', '\\mathbf R=\\frac{m_1\\mathbf r_1+m_2\\mathbf r_2}{m_1+m_2}']],
    derivation: 'Sum Newton’s equations mᵢaᵢ=Fᵢ,ext+ΣⱼFᵢⱼ over all particles. For equal-and-opposite internal force pairs, the internal sum cancels. Thus dP/dt=F_ext and, for constant total mass, M a_CM=F_ext.',
    example: 'Masses 2 kg and 1 kg are at x=0 m and x=3 m. Their center of mass is (2·0+1·3)/(2+1)=1 m. It lies closer to the heavier mass.',
    application: 'Center-of-mass dynamics simplifies collisions, vehicle motion, and multi-body systems. Momentum conservation is used when external impulse is negligible over the interaction time.',
    table: 'System condition | Momentum result | Center of mass\\nF_ext=0 | total momentum constant | moves at constant velocity\\nF_ext≠0 | dP/dt=F_ext | M a_CM=F_ext\\nInternal forces only | cancel in pair sum under assumptions | do not accelerate CM',
    mistake: 'Momentum is conserved only when net external impulse is zero. Do not confuse center-of-mass position with the geometric midpoint unless masses are equal.',
    examTip: 'Define the system boundary first. Separate internal and external forces before summing equations.',
    short: 'Define the center of mass. State the system momentum equation. Under what condition is total momentum conserved?',
    long: 'Derive the center-of-mass equation from Newton’s laws for a system of particles. Explain the role of rotating frames and fictitious forces.',
    summary: 'The system’s external force determines total momentum change and center-of-mass acceleration; internal forces cancel only under the stated interaction assumptions.',
    revision: 'R_CM=Σmᵢrᵢ/M. dP/dt=F_ext. If F_ext=0, P is constant and the center of mass moves uniformly.',
    questions: [
      { prompt: 'For two masses 2 kg at x=0 and 1 kg at x=3 m, the center of mass is:', options: ['0.5 m', '1 m', '1.5 m', '2 m'], answer: 1, explanation: 'x_CM=(2·0+1·3)/(2+1)=1 m.' },
      { prompt: 'The rate of change of a system’s total momentum equals:', options: ['The net external force', 'The total internal energy', 'The center-of-mass position', 'The sum of all masses'], answer: 0, explanation: 'Internal action-reaction pairs cancel in the system sum under the usual Newtonian assumptions, leaving the net external force.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit VI', topicTitle: 'Dynamics of a rigid body', locator: 'Physics PDF p. 9, Unit VI',
    intro: 'Rigid-body dynamics relates torque and angular momentum to rotation, while elasticity describes deformation. कठोर पिंड की घूर्णन गति में बलाघूर्ण की भूमिका होती है।',
    objectives: 'Define torque and angular momentum; calculate simple moments of inertia; apply rotational energy and τ=Iα in fixed-axis cases; relate elastic constants, bending, and torsion.',
    theory: 'The listed scope includes angular momentum, torque, rotational energy and inertia tensor; moments of inertia of ring, disk, rod, solid/hollow sphere, solid/hollow cylinder, and rectangular lamina; combined translational/rotational motion on horizontal and inclined planes; elasticity and relations between elastic constants; bending of beams and torsion of cylinders. A scalar moment of inertia is adequate for a specified fixed axis; general 3D rotation uses an inertia tensor.',
    definitions: [['Torque', 'τ=r×F about a chosen origin.'], ['Moment of inertia', 'I=Σmᵢrᵢ,⊥² for point masses about a specified axis.'], ['Angular momentum', 'For a rigid body about a fixed principal axis, L=Iω.']],
    formulas: [['Fixed-axis rotation', '\\tau=I\\alpha'], ['Rotational kinetic energy', 'K_{\\rm rot}=\\frac12 I\\omega^2'], ['Uniform solid disk about central axis', 'I=\\frac12 MR^2']],
    derivation: 'For a rigid body rotating about a fixed axis, each particle has tangential acceleration aᵢ=αrᵢ. The torque sum is Σrᵢmᵢaᵢ=αΣmᵢrᵢ²=Iα. This scalar derivation assumes the axis is fixed and the moment of inertia is constant.',
    example: 'A uniform disk has M=2 kg, R=0.5 m. Its central-axis moment is I=(1/2)MR²=0.25 kg·m². A torque of 0.5 N·m produces α=τ/I=2 rad·s⁻².',
    application: 'Rotational inertia predicts flywheel response, rolling motion, and the torque needed for a motor. Elastic constants and torsion matter in shafts, beams, and structural design.',
    table: 'Body (about stated symmetry axis) | Moment of inertia\\nThin ring, radius R | MR²\\nSolid disk/cylinder, radius R | ½MR²\\nThin rod, length L, center perpendicular axis | ML²/12\\nSolid sphere, radius R | 2MR²/5',
    mistake: 'Always state the axis before giving I. Do not apply τ=Iα to arbitrary 3D rotation without considering the inertia tensor and angular-momentum direction.',
    examTip: 'Draw the rotation axis, list the body dimensions, then select the matching standard inertia. Check units: kg·m².',
    short: 'Define torque and moment of inertia. State the fixed-axis relation between torque and angular acceleration.',
    long: 'Derive τ=Iα for a rigid body about a fixed axis. Compare rotational inertia for ring, disk, and sphere; discuss elastic constants and torsion.',
    summary: 'Torque changes rotational motion; moment of inertia depends on mass distribution and axis. General 3D rotation requires tensor treatment.',
    revision: 'τ=Iα (fixed axis), L=Iω (principal axis), K=½Iω². Solid disk I=½MR²; verify axis and assumptions.',
    questions: [
      { prompt: 'A uniform solid disk about its central symmetry axis has moment of inertia:', options: ['MR²', '½MR²', '2/5 MR²', 'ML²/12'], answer: 1, explanation: 'For a uniform solid disk about the central perpendicular axis, I=½MR².' },
      { prompt: 'A 0.5 N·m torque acts on I=0.25 kg·m² about a fixed axis. The angular acceleration is:', options: ['0.125 rad·s⁻²', '0.5 rad·s⁻²', '2 rad·s⁻²', '8 rad·s⁻²'], answer: 2, explanation: 'Using τ=Iα gives α=0.5/0.25=2 rad·s⁻².' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit VII', topicTitle: 'Motion of planets and satellites', locator: 'Physics PDF p. 9, Unit VII',
    intro: 'Central forces reduce two-body motion to an effective one-body problem and explain planetary and satellite orbits. ग्रहों और उपग्रहों की गति गुरुत्वाकर्षण से निर्धारित होती है।',
    objectives: 'Explain reduced mass; distinguish relative and center-of-mass motion; use Newtonian gravitation and potential; state Kepler’s laws and connect orbital period to size; describe geosynchronous/geostationary conditions and GPS basics.',
    theory: 'The official unit lists the two-particle central-force problem, reduced mass, relative and center-of-mass motion, Newton’s law of gravitation, gravitational field and potential, Kepler’s laws and deductions, geosynchronous and geostationary satellite motion, and the basic idea of GPS. A geostationary satellite must have a circular equatorial orbit with the Earth’s rotation period and prograde motion; geosynchronous does not by itself guarantee a fixed point in the sky.',
    definitions: [['Central force', 'A force directed along the line joining the particle to a fixed center, with magnitude depending only on distance.'], ['Reduced mass', 'μ=m₁m₂/(m₁+m₂), used to reduce a two-body relative-motion equation.'], ['Geostationary orbit', 'A circular equatorial prograde orbit whose period matches Earth’s rotation, appearing fixed over one longitude.']],
    formulas: [['Newtonian gravity', 'F=G\\frac{m_1m_2}{r^2}'], ['Circular-orbit speed', 'v=\\sqrt{\\frac{GM}{r}}'], ['Kepler period relation', 'T^2=\\frac{4\\pi^2}{GM}a^3']],
    derivation: 'For a circular orbit, gravity supplies centripetal acceleration: GMm/r²=mv²/r. Hence v²=GM/r. With T=2πr/v, squaring gives T²=4π²r³/(GM), the circular case of Kepler’s third-law relation.',
    example: 'For a circular orbit of radius r about mass M, use v=√(GM/r). Doubling r reduces v by a factor √2; it does not double or halve the speed.',
    application: 'Satellite trajectories support communications, Earth observation, and navigation. GPS estimates position from signal travel times and satellite ephemerides; it is not simply a single-satellite range measurement.',
    table: 'Orbit term | Meaning | Important distinction\\nGeosynchronous | orbital period matches Earth’s rotation | orbit may be inclined/eccentric\\nGeostationary | circular, equatorial, prograde synchronous orbit | fixed apparent longitude\\nReduced mass | μ=m₁m₂/(m₁+m₂) | describes relative coordinate',
    mistake: 'Do not call every 24-hour orbit geostationary. Use orbital radius from the center of Earth and distinguish gravitational potential from field.',
    examTip: 'Draw the central-force direction and label r from the center. For circular motion, equate gravity to mv²/r before using period relations.',
    short: 'Define reduced mass. State Newton’s gravitational law. Distinguish geosynchronous from geostationary.',
    long: 'Derive the circular-orbit speed and period relation. Explain how center-of-mass and relative coordinates simplify the two-body problem.',
    summary: 'Central-force motion has conserved angular momentum. Newtonian gravity yields circular-orbit relations and Kepler’s laws; geostationary is a special geosynchronous orbit.',
    revision: 'μ=m₁m₂/(m₁+m₂). v=√(GM/r). T²=4π²a³/(GM). Geostationary requires circular, equatorial, prograde, synchronous motion.',
    questions: [
      { prompt: 'For a circular orbit around mass M, the orbital speed at radius r is:', options: ['√(GMr)', '√(GM/r)', 'GM/r²', '2πr/GM'], answer: 1, explanation: 'Equating gravitational acceleration GM/r² to v²/r gives v=√(GM/r).' },
      { prompt: 'Which is required for a satellite to be geostationary?', options: ['A polar orbit', 'An eccentric inclined orbit', 'Circular equatorial prograde orbit with matching period', 'Any orbit with the same altitude'], answer: 2, explanation: 'A geostationary orbit must be circular, equatorial, prograde, and synchronous with Earth’s rotation.' }
    ]
  },
  {
    subject: 'Physics', paperCode: '0120101', paperTitle: 'Mathematical Physics & Newtonian Mechanics',
    unitTitle: 'Unit VIII', topicTitle: 'Wave motion and simple harmonic motion', locator: 'Physics PDF p. 9, Unit VIII',
    intro: 'Simple harmonic motion is a restoring-force model; wave motion describes the propagation and superposition of disturbances. सरल आवर्त गति में restoring force विस्थापन के समानुपाती और विपरीत दिशा में होता है।',
    objectives: 'Solve the SHM differential equation; distinguish free/damped/forced motion and quality factor; use superposition and Lissajous figures; derive wave speed relations; explain reflection, standing waves, phase/group velocity.',
    theory: 'The official list covers the SHM differential equation and solution, complex notation, damped and forced oscillations, quality factor, composition of SHM and Lissajous figures; wave equation; plane progressive waves in fluid media; reflection and phase change; pressure and energy distribution; superposition, stationary waves, and phase/group velocity. SHM is sinusoidal only for a linear restoring force; damping and forcing change the steady/transient response.',
    definitions: [['Simple harmonic motion', 'Motion satisfying ẍ+ω₀²x=0, with acceleration proportional to and opposite displacement.'], ['Quality factor', 'A dimensionless measure of resonance sharpness/energy storage relative to loss; exact definition depends on the oscillator model.'], ['Group velocity', 'The speed of a wave packet/envelope, given in dispersive media by dω/dk.']],
    formulas: [['SHM equation', '\\ddot{x}+\\omega_0^2x=0'], ['Progressive wave', 'y(x,t)=A\\cos(kx-\\omega t+\\phi)'], ['Wave speed', 'v=f\\lambda=\\omega/k']],
    derivation: 'For an ideal spring, F=−kx and Newton’s law gives m ẍ=−kx, so ẍ+(k/m)x=0. Writing ω₀²=k/m gives x=A cos(ω₀t+φ), which satisfies the differential equation.',
    example: 'A wave has frequency f=5 Hz and wavelength λ=2 m. Its phase speed is v=fλ=10 m·s⁻¹. If the medium is dispersive, phase and group speeds need not be equal.',
    application: 'Oscillators model clocks, sensors, and resonant circuits; waves carry sound and energy through fluids. Resonance and damping are central in structures and instrumentation.',
    table: 'Wave type | Relation | Description\\nProgressive | y=A cos(kx−ωt+φ) | phase travels through the medium\\nStanding | superposition of opposite waves | nodes and antinodes remain fixed\\nDispersive packet | v_g=dω/dk | envelope speed may differ from phase speed',
    mistake: 'Do not confuse angular frequency ω with ordinary frequency f: ω=2πf. For wave speed use v=ω/k=fλ consistently.',
    examTip: 'Check the sign in the wave phase against the propagation direction. For a standing wave, identify nodes, antinodes, and boundary conditions.',
    short: 'Write the SHM equation. Define phase velocity. What does a standing wave have that a progressive wave does not?',
    long: 'Derive the ideal spring SHM solution. Explain damped/forced oscillations, superposition, and the difference between phase and group velocity.',
    summary: 'Linear restoring force gives SHM. Progressive waves carry phase; superposition can form stationary patterns. Damping, forcing, and dispersion alter response and velocity.',
    revision: 'ẍ+ω₀²x=0; x=A cos(ω₀t+φ). v_phase=ω/k=fλ; v_group=dω/dk. ω=2πf. Standing waves have fixed nodes/antinodes.',
    questions: [
      { prompt: 'For an ideal spring-mass oscillator, the angular frequency is:', options: ['√(m/k)', '√(k/m)', 'k/m', '2πk/m'], answer: 1, explanation: 'From m ẍ=−kx, the equation is ẍ+(k/m)x=0, so ω₀=√(k/m).' },
      { prompt: 'A wave with f=5 Hz and λ=2 m has phase speed:', options: ['2.5 m/s', '7 m/s', '10 m/s', '25 m/s'], answer: 2, explanation: 'v=fλ=5×2=10 m/s.' }
    ]
  }
];

const sequenceSeriesQuestions = [
  {
    prompt: 'For a_n=(3n+1)/(2n−1), what is lim a_n? / इस अनुक्रम की सीमा क्या है?',
    options: ['0', '1/2', '3/2', '2'],
    answer: 2,
    explanation: 'Divide numerator and denominator by n; the limit is 3/2. / अंश और हर को n से भाग देने पर सीमा 3/2 है।'
  },
  {
    prompt: 'Which sequence is bounded but does not converge? / कौन-सा अनुक्रम परिबद्ध है लेकिन अभिसरित नहीं होता?',
    options: ['a_n=1/n', 'a_n=(−1)^n', 'a_n=n', 'a_n=2'],
    answer: 1,
    explanation: 'The terms of (−1)^n stay between −1 and 1 but keep oscillating. / (−1)^n के पद −1 और 1 के बीच हैं, पर दोलित होते रहते हैं।'
  },
  {
    prompt: 'Which condition defines a Cauchy sequence? / कॉशी अनुक्रम की परिभाषा कौन-सी है?',
    options: ['Terms eventually become arbitrarily close to one another / पर्याप्त बड़े पद परस्पर मनचाहे निकट हों', 'Every term is positive / हर पद धनात्मक हो', 'Terms are increasing / पद वर्धमान हों', 'The first term is zero / पहला पद शून्य हो'],
    answer: 0,
    explanation: 'For every ε>0, all sufficiently late pairs satisfy |a_m−a_n|<ε. In R this is equivalent to convergence. / प्रत्येक ε>0 के लिए पर्याप्त बड़े m,n पर |a_m−a_n|<ε होता है; R में यह अभिसरण के तुल्य है।'
  },
  {
    prompt: 'If a_n→L, every subsequence of (a_n): / यदि a_n→L, तो प्रत्येक उप-अनुक्रम:',
    options: ['Also tends to L / भी L की ओर अभिसरित होता है', 'Must tend to 0 / 0 की ओर ही जाता है', 'Must diverge / अपसारित होता है', 'Has no limit / इसकी सीमा नहीं होती'],
    answer: 0,
    explanation: 'Taking a subsequence does not change the limit of a convergent sequence. / अभिसारी अनुक्रम के उप-अनुक्रम की सीमा वही रहती है।'
  },
  {
    prompt: 'For a_n=(−1)^n, (lim inf a_n, lim sup a_n) equals: / इस अनुक्रम के lim inf और lim sup हैं:',
    options: ['(0,0)', '(−1,1)', '(1,−1)', '(−∞,∞)'],
    answer: 1,
    explanation: 'The even subsequence is 1 and the odd subsequence is −1. / सम पदों का उप-अनुक्रम 1 और विषम पदों का −1 है।'
  },
  {
    prompt: 'For non-negative terms, if 0≤a_n≤b_n eventually and Σb_n converges, then: / अशून्य ऋणेतर पदों के लिए यदि a_n≤b_n और Σb_n अभिसारी है, तो:',
    options: ['Σa_n converges / Σa_n अभिसारी है', 'Σa_n diverges / Σa_n अपसारी है', 'a_n is increasing / a_n वर्धमान है', 'No conclusion is possible / कोई निष्कर्ष नहीं'],
    answer: 0,
    explanation: 'This is the direct comparison test for non-negative series. / यह ऋणेतर श्रेणियों का प्रत्यक्ष तुलना परीक्षण है।'
  },
  {
    prompt: 'The integral test applied to Σ1/n² gives: / Σ1/n² पर समाकल परीक्षण का निष्कर्ष:',
    options: ['Convergence / अभिसरण', 'Divergence / अपसरण', 'Conditional convergence / सप्रतिबंध अभिसरण', 'No conclusion because terms are positive / पद धनात्मक होने से निष्कर्ष नहीं'],
    answer: 0,
    explanation: '∫₁∞x⁻² dx=1 is finite, so the series converges. / ∫₁∞x⁻² dx=1 सीमित है, अतः श्रेणी अभिसारी है।'
  },
  {
    prompt: 'If the ratio-test limit L=lim|a_(n+1)/a_n| is 1, the ratio test is: / यदि अनुपात परीक्षण में L=1 हो, तो परीक्षण:',
    options: ['Conclusive for convergence / अभिसरण के लिए निर्णायक', 'Conclusive for divergence / अपसरण के लिए निर्णायक', 'Inconclusive / अनिर्णायक', 'The terms must be zero / पद शून्य ही होंगे'],
    answer: 2,
    explanation: 'At L=1, convergent and divergent series are both possible. / L=1 पर अभिसारी और अपसारी दोनों प्रकार की श्रेणियाँ संभव हैं।'
  },
  {
    prompt: 'For a_n=(3/5)^n, lim (a_n)^(1/n) is: / a_n=(3/5)^n के लिए nth-root सीमा:',
    options: ['3/5', '5/3', '1', '0'],
    answer: 0,
    explanation: 'The nth root is 3/5<1, so the root test proves convergence. / nवाँ मूल 3/5<1 है, अतः मूल परीक्षण से अभिसरण मिलता है।'
  },
  {
    prompt: 'Raabe’s quantity for a_n=1/n^p tends to: / a_n=1/n^p के लिए Raabe राशि की सीमा:',
    options: ['0', 'p', '1/p', '∞ for every p'],
    answer: 1,
    explanation: 'n[(1+1/n)^p−1]→p. Thus p>1 gives convergence and p<1 divergence. / n[(1+1/n)^p−1]→p; p>1 पर अभिसरण और p<1 पर अपसरण।'
  },
  {
    prompt: 'For a_n=1/[n(log n)^p], the Bertrand limit is p. The test proves convergence when: / Bertrand सीमा p हो, तो अभिसरण कब सिद्ध होता है?',
    options: ['p>1', 'p<0', 'p=0 only', 'For every p'],
    answer: 0,
    explanation: 'The Bertrand threshold is 1; p>1 converges and p<1 diverges. / Bertrand परीक्षण की सीमा 1 है; p>1 पर अभिसरण और p<1 पर अपसरण।'
  },
  {
    prompt: 'The alternating-series test requires (b_n) to be: / एकांतर श्रेणी परीक्षण में b_n के लिए आवश्यक शर्त:',
    options: ['Increasing and bounded / वर्धमान और परिबद्ध', 'Decreasing to 0 / घटते हुए 0 की ओर जाना', 'Constant and non-zero / अचर और अशून्य', 'Alternating itself / स्वयं एकांतर होना'],
    answer: 1,
    explanation: 'If b_n≥0 decreases to 0, Σ(−1)^(n−1)b_n converges by Leibniz’s theorem. / b_n≥0 घटते हुए 0 हो, तो Leibniz प्रमेय से एकांतर श्रेणी अभिसारी होती है।'
  },
  {
    prompt: 'The alternating harmonic series is: / एकांतर harmonic श्रेणी है:',
    options: ['Absolutely convergent / निरपेक्ष अभिसारी', 'Conditionally convergent / सप्रतिबंध अभिसारी', 'Divergent by its nth term / पद सीमा के कारण अपसारी', 'A sequence / एक अनुक्रम'],
    answer: 1,
    explanation: 'It converges by Leibniz, while its absolute-value series Σ1/n diverges. / Leibniz से अभिसरण है, पर निरपेक्ष श्रेणी Σ1/n अपसारी है।'
  },
  {
    prompt: 'Which statement is necessary for convergence of Σa_n? / Σa_n के अभिसरण के लिए कौन-सा कथन आवश्यक है?',
    options: ['a_n→0', 'a_n is decreasing', 'a_n is bounded below by 1/n', 'The ratio limit is below 1'],
    answer: 0,
    explanation: 'If a series converges, its terms tend to zero; the converse is false (harmonic series). / अभिसारी श्रेणी के पद 0 की ओर जाते हैं; इसका विलोम सत्य नहीं (harmonic श्रेणी)।'
  },
  {
    prompt: 'For a_n=1/n, which description is correct? / a_n=1/n का सही वर्णन:',
    options: ['Increasing and unbounded / वर्धमान और अपरिबद्ध', 'Decreasing, bounded, and convergent to 0 / घटता, परिबद्ध और 0 पर अभिसारी', 'Alternating and divergent / एकांतर और अपसारी', 'Constant / अचर'],
    answer: 1,
    explanation: 'For n≥1, 0<a_n≤1; the terms decrease and tend to zero. / n≥1 पर 0<a_n≤1, पद घटते हैं और 0 की ओर जाते हैं।'
  },
  {
    prompt: 'If a sequence is bounded but has lim inf ≠ lim sup, it: / परिबद्ध अनुक्रम में lim inf ≠ lim sup हो, तो वह:',
    options: ['Cannot converge / अभिसारी नहीं हो सकता', 'Must be monotone / एकदिष्ट ही होगा', 'Must tend to 0 / 0 की ओर ही जाएगा', 'Is Cauchy / कॉशी होगा'],
    answer: 0,
    explanation: 'A bounded sequence converges exactly when its lim inf and lim sup agree. / परिबद्ध अनुक्रम तभी अभिसरित होता है जब उसका lim inf और lim sup समान हों।'
  }
];

const limitsContinuityQuestions = [
  {
    prompt: 'If limₓ→₂ f(x)=5, what does the limit say about f(2)? / यदि limₓ→₂ f(x)=5, तो f(2) के बारे में क्या निष्कर्ष है?',
    options: ['f(2) must equal 5 / f(2)=5 होना आवश्यक है', 'The limit concerns nearby values; f(2) may differ or be undefined / सीमा पास के मानों की है; f(2) अलग या अपरिभाषित हो सकता है', 'f is differentiable at 2 / f, 2 पर अवकलनीय है', 'f is bounded on ℝ / f, ℝ पर परिबद्ध है'],
    answer: 1,
    explanation: 'A limit depends on values near the point, not necessarily the value at the point. / सीमा बिंदु के निकट मानों पर निर्भर करती है, उस बिंदु के मान पर नहीं।'
  },
  {
    prompt: 'For f(x)=x², which δ proves |f(x)−4|<ε when |x−2|<δ? / f(x)=x² के लिए कौन-सा δ पर्याप्त है?',
    options: ['δ=min(1,ε/5) / δ=min(1,ε/5)', 'δ=5ε / δ=5ε', 'δ=ε²+1 / δ=ε²+1', 'δ=1/ε for every ε / हर ε के लिए δ=1/ε'],
    answer: 0,
    explanation: 'If δ≤1, then |x+2|<5, so |x²−4|=|x−2||x+2|<5δ≤ε. / δ≤1 पर |x+2|<5, अतः |x²−4|<5δ≤ε।'
  },
  {
    prompt: 'Heine’s definition of a limit is stated using: / हाइने की सीमा-परिभाषा किसका प्रयोग करती है?',
    options: ['Every sequence approaching the point / बिंदु की ओर जाने वाला प्रत्येक अनुक्रम', 'Only the value at the point / केवल बिंदु का मान', 'A derivative table / अवकलज-सारणी', 'An open cover only / केवल खुला आवरण'],
    answer: 0,
    explanation: 'For every sequence xₙ→a with xₙ≠a, f(xₙ) must tend to the same limit L. / xₙ→a, xₙ≠a के प्रत्येक अनुक्रम के लिए f(xₙ) उसी L की ओर जाना चाहिए।'
  },
  {
    prompt: 'The Cauchy and Heine definitions of a finite real limit are: / परिमित वास्तविक सीमा की कॉशी और हाइने परिभाषाएँ:',
    options: ['Equivalent / तुल्य', 'Equivalent only for polynomials / केवल बहुपदों के लिए तुल्य', 'Opposite / विपरीत', 'Unrelated to limits / सीमा से असंबंधित'],
    answer: 0,
    explanation: 'The ε–δ and sequential criteria characterize the same limit in ℝ. / ε–δ और अनुक्रमीय कसौटियाँ ℝ में एक ही सीमा को व्यक्त करती हैं।'
  },
  {
    prompt: 'In uniform continuity, δ may depend on: / एकसमान सततता में δ किस पर निर्भर हो सकता है?',
    options: ['ε, but not the chosen points / ε पर, चुने हुए बिंदुओं पर नहीं', 'The point x only / केवल x पर', 'The value f(x) only / केवल f(x) पर', 'Neither ε nor the points / न ε पर, न बिंदुओं पर'],
    answer: 0,
    explanation: 'For each ε one δ works simultaneously for every pair of points in the domain. / प्रत्येक ε के लिए एक δ पूरे प्रांत के सभी बिंदु-युग्मों पर लागू होता है।'
  },
  {
    prompt: 'Which statement is the Bolzano root theorem? / कौन-सा कथन बोल्ज़ानो मूल प्रमेय है?',
    options: ['A sign change of a continuous f on [a,b] guarantees a root / [a,b] पर सतत f के चिह्न बदलने पर मूल मिलता है', 'Every derivative is continuous / हर अवकलज सतत है', 'Every bounded function attains a maximum / हर परिबद्ध फलन अधिकतम प्राप्त करता है', 'Every limit is a derivative / हर सीमा अवकलज है'],
    answer: 0,
    explanation: 'If f is continuous and f(a)f(b)<0, the intermediate-value theorem gives c∈(a,b) with f(c)=0. / f सतत और f(a)f(b)<0 हो, तो मध्यवर्ती मान प्रमेय से f(c)=0।'
  },
  {
    prompt: 'The extreme-value theorem applies when f is continuous on: / चरम मान प्रमेय कब लागू होता है?',
    options: ['A closed bounded interval [a,b] / बंद परिबद्ध अंतराल [a,b] पर', 'Any open interval / किसी भी खुले अंतराल पर', 'Only an unbounded interval / केवल अपरिबद्ध अंतराल पर', 'A single point is excluded / एक बिंदु हटाकर'],
    answer: 0,
    explanation: 'Continuity on a compact interval guarantees attained maximum and minimum values. / संहत अंतराल पर सततता से अधिकतम और न्यूनतम दोनों प्राप्त होते हैं।'
  },
  {
    prompt: 'A continuous real-valued function on [a,b] is: / [a,b] पर वास्तविक-मान सतत फलन:',
    options: ['Bounded / परिबद्ध होता है', 'Necessarily constant / अनिवार्यतः अचर होता है', 'Unbounded / अपरिबद्ध होता है', 'Necessarily one-to-one / अनिवार्यतः एक-एक होता है'],
    answer: 0,
    explanation: 'The boundedness theorem gives a finite bound on every closed bounded interval. / परिबद्धता प्रमेय के अनुसार बंद परिबद्ध अंतराल पर फलन का परिमित बंध होता है।'
  },
  {
    prompt: 'Which implication holds at c? / c पर कौन-सा निहितार्थ सही है?',
    options: ['Differentiability implies continuity / अवकलनीयता से सततता मिलती है', 'Continuity always implies differentiability / सततता से हमेशा अवकलनीयता मिलती है', 'Boundedness implies continuity / परिबद्धता से सततता मिलती है', 'A derivative must be continuous / अवकलज का सतत होना आवश्यक है'],
    answer: 0,
    explanation: 'Differentiability implies continuity, but |x| is continuous and not differentiable at 0. / अवकलनीयता से सततता मिलती है; पर |x|, 0 पर सतत है पर अवकलनीय नहीं।'
  },
  {
    prompt: 'The derivative has the intermediate-value property even if it is not continuous. This is: / अवकलज असतत होने पर भी मध्यवर्ती मान गुण रखता है; यह है:',
    options: ['Darboux’s theorem / डार्बू प्रमेय', 'Extreme-value theorem / चरम मान प्रमेय', 'Heine–Borel theorem / हाइने–बोरेल प्रमेय', 'Chain rule / श्रृंखला नियम'],
    answer: 0,
    explanation: 'Darboux’s theorem says a derivative cannot jump over an intermediate value. / डार्बू प्रमेय के अनुसार अवकलज किसी मध्यवर्ती मान को लाँघकर छलाँग नहीं लगा सकता।'
  },
  {
    prompt: 'If y=sin(x²), then dy/dx is: / यदि y=sin(x²), तो dy/dx है:',
    options: ['cos(x²)', '2x cos(x²)', '2x sin(x²)', '−sin(x²)'],
    answer: 1,
    explanation: 'Apply the chain rule: cos(x²) multiplied by d(x²)/dx=2x. / श्रृंखला नियम से cos(x²) को 2x से गुणा करें।'
  },
  {
    prompt: 'limₓ→₂ (x²−4)/(x−2) equals: / limₓ→₂ (x²−4)/(x−2) का मान है:',
    options: ['0', '2', '4', 'Does not exist / अस्तित्व नहीं'],
    answer: 2,
    explanation: 'Factor x²−4=(x−2)(x+2); for x≠2 the quotient is x+2, whose limit is 4. / गुणनखंड करने पर x+2 मिलता है, जिसकी सीमा 4 है।'
  },
  {
    prompt: 'limₓ→₀ (√(1+x)−1)/x equals: / limₓ→₀ (√(1+x)−1)/x का मान है:',
    options: ['0', '1/2', '1', 'Does not exist / अस्तित्व नहीं'],
    answer: 1,
    explanation: 'Rationalizing gives 1/(√(1+x)+1), which tends to 1/2. / परिमेयकरण से 1/(√(1+x)+1) मिलता है, जिसकी सीमा 1/2 है।'
  },
  {
    prompt: 'For f(x)=x³ on [−1,1], which value must f attain by the intermediate-value theorem? / [−1,1] पर f(x)=x³ के लिए कौन-सा मान अवश्य प्राप्त होगा?',
    options: ['2', '−2', '1/2', '3'],
    answer: 2,
    explanation: 'f is continuous, f(−1)=−1 and f(1)=1, so it attains every value between them, including 1/2. / सततता और सिरों के मानों के कारण बीच का प्रत्येक मान, 1/2 सहित, प्राप्त होता है।'
  },
  {
    prompt: 'Which function is not uniformly continuous on (0,1)? / (0,1) पर कौन-सा फलन एकसमान सतत नहीं है?',
    options: ['f(x)=x', 'f(x)=sin x', 'f(x)=1/x', 'f(x)=x²'],
    answer: 2,
    explanation: 'For xₙ=1/n and yₙ=1/(n+1), |xₙ−yₙ|→0 while |1/xₙ−1/yₙ|=1, contradicting uniform continuity. / इन बिंदुओं की दूरी 0 की ओर जाती है, पर फलन-मानों का अंतर 1 रहता है।'
  },
  {
    prompt: 'If f is continuous on [0,1], which is guaranteed? / यदि f, [0,1] पर सतत है, तो क्या सुनिश्चित है?',
    options: ['f is bounded and uniformly continuous / f परिबद्ध और एकसमान सतत है', 'f is differentiable everywhere / f हर जगह अवकलनीय है', 'f is one-to-one / f एक-एक है', 'f(0)=f(1) / f(0)=f(1)'],
    answer: 0,
    explanation: 'The closed bounded interval is compact; continuity gives boundedness and uniform continuity. / बंद परिबद्ध अंतराल संहत है; सततता से परिबद्धता और एकसमान सततता मिलती है।'
  }
];

function limitsContinuitySupplement() {
  const marker = '12. Complete Unit II notes | इकाई II के सम्पूर्ण नोट्स';
  return [
    { type: 'heading', text: marker },
    { type: 'callout', tone: 'red', title: 'Official syllabus boundary | आधिकारिक पाठ्यक्रम सीमा', text: 'Verified directly against the official Maa Shakumbhari University FYUP Mathematics PDF, PDF p. 12 (printed p. 3), B.Sc. I Semester I, Part A, Unit II. The exact listed scope is: limit, continuity and differentiability of a function of one variable; Cauchy’s definition; Heine’s definition and equivalence of the Cauchy and Heine definitions; uniform continuity; Borel’s theorem; boundedness theorem; Bolzano’s theorem; intermediate-value theorem; extreme-value theorem; Darboux’s intermediate-value theorem for derivatives; chain rule; and indeterminate forms. “Limits, continuity and differentiability” is the existing Study Hub descriptive topic label, not a separately printed unit heading. / आधिकारिक PDF के पृष्ठ 12 (मुद्रित पृष्ठ 3), B.Sc. प्रथम वर्ष, सेमेस्टर I, भाग A, इकाई II से सीधे सत्यापित। आधिकारिक सूची में एक चर के फलन की सीमा, सततता और अवकलनीयता; कॉशी की परिभाषा; हाइने की परिभाषा और दोनों की तुल्यता; एकसमान सततता; बोरेल प्रमेय; परिबद्धता प्रमेय; बोल्ज़ानो प्रमेय; मध्यवर्ती मान प्रमेय; चरम मान प्रमेय; अवकलजों के लिए डार्बू मध्यवर्ती मान प्रमेय; श्रृंखला नियम; और अनिर्धारित रूप सम्मिलित हैं।' },
    { type: 'heading', text: '13. Learning path | अध्ययन क्रम' },
    { type: 'text', text: 'Begin with the idea of a limit, then its ε–δ and sequential definitions. Use limits to define continuity; use continuity to establish interval theorems; define the derivative by a difference quotient; finish with the chain rule, Darboux’s property, and indeterminate forms. / पहले सीमा की सहज धारणा, फिर ε–δ और अनुक्रमीय परिभाषाएँ पढ़ें। सीमा से सततता, सततता से अंतराल प्रमेय, और अंतर-भागफल से अवकलज समझें; अंत में श्रृंखला नियम, डार्बू गुण और अनिर्धारित रूप पढ़ें।' },
    { type: 'heading', text: '14. Limit of a function | फलन की सीमा' },
    { type: 'text', text: 'The statement limₓ→ₐ f(x)=L describes values near a, with x≠a. It does not by itself specify f(a), and f(a) may be different or undefined. For a two-sided limit, the left- and right-hand limits must agree. / limₓ→ₐ f(x)=L, a के पास x≠a पर फलन के मान बताता है। इससे f(a) तय नहीं होता; f(a) अलग या अपरिभाषित हो सकता है। द्विपार्श्व सीमा के लिए बाएँ और दाएँ की सीमाएँ समान होनी चाहिए।' },
    { type: 'formula', label: 'Cauchy ε–δ definition / कॉशी ε–δ परिभाषा', latex: '\\lim_{x\\to a}f(x)=L\\iff\\forall\\varepsilon>0\\;\\exists\\delta>0:\\ 0<|x-a|<\\delta\\Rightarrow|f(x)-L|<\\varepsilon' },
    { type: 'example', title: 'Step-by-step ε–δ proof / ε–δ से चरणबद्ध प्रमाण', text: 'Show limₓ→₂ x²=4. Factor |x²−4|=|x−2||x+2|. Restrict δ≤1; then |x−2|<1 gives 1<x<3 and |x+2|<5. Choose δ=min(1,ε/5). Thus 0<|x−2|<δ implies |x²−4|<5δ≤ε. / limₓ→₂x²=4 सिद्ध करें। |x²−4|=|x−2||x+2|। δ≤1 रखने पर 1<x<3 और |x+2|<5। अतः δ=min(1,ε/5) चुनें; तब |x²−4|<5δ≤ε।' },
    { type: 'formula', label: 'Heine sequential definition / हाइने अनुक्रमीय परिभाषा', latex: '\\lim_{x\\to a}f(x)=L\\iff\\text{for every }x_n\\to a,\\ x_n\\ne a,\\ f(x_n)\\to L' },
    { type: 'text', language: 'hi', text: 'कॉशी की ε–δ परिभाषा में हर ε के लिए एक δ चुनते हैं। हाइने की परिभाषा कहती है कि a की ओर जाने वाले, a से भिन्न प्रत्येक अनुक्रम पर फलन-मान L की ओर जाएँ। दोनों परिभाषाएँ वास्तविक संख्याओं में तुल्य हैं। इसके लिए परिभाषा-क्षेत्र के सभी निकटवर्ती बिंदुओं पर विचार करें, केवल एक चुने हुए अनुक्रम पर नहीं।' },
    { type: 'callout', tone: 'green', title: 'Cauchy criterion for a finite limit | परिमित सीमा की कॉशी कसौटी', text: 'A finite real limit exists exactly when, for every ε>0, all x,y sufficiently close to a (and different from a) satisfy |f(x)−f(y)|<ε. This pairwise criterion uses completeness of ℝ. / परिमित वास्तविक सीमा तभी है जब प्रत्येक ε>0 के लिए a के पास के सभी x,y≠a पर |f(x)−f(y)|<ε हो। यह कसौटी ℝ की पूर्णता पर निर्भर करती है।' },
    { type: 'table', text: 'Method | Test | Example use\\nFactor / simplify | Cancel a common factor only for x≠a | (x²−4)/(x−2)\\nConjugate | Multiply by the conjugate | (√(1+x)−1)/x\\nStandard limit | Substitute into a known limit | sin x / x → 1\\nOne-sided check | Compare left and right limits | |x|/x at 0\\nSequence check | Test every sequence approaching a | Heine criterion' },
    { type: 'heading', text: '15. Continuity and its algebra | सततता और उसके नियम' },
    { type: 'formula', label: 'Continuity at a / a पर सततता', latex: 'f\\text{ is continuous at }a\\iff\\lim_{x\\to a}f(x)=f(a)' },
    { type: 'text', text: 'Continuity at a has three parts: f(a) is defined; the two-sided limit exists; and the limit equals f(a). Sums, products, and compositions of continuous functions remain continuous wherever defined; a quotient is continuous where its denominator is nonzero. Polynomials are continuous everywhere and rational functions on their domains. / a पर सततता के लिए f(a) परिभाषित हो, द्विपार्श्व सीमा मौजूद हो, और सीमा f(a) के बराबर हो। सतत फलनों का योग, गुणनफल और संयोजन उपयुक्त प्रांत में सतत हैं; भागफल हर उस बिंदु पर सतत है जहाँ हर शून्य न हो।' },
    { type: 'example', title: 'Removable discontinuity / दूर की जा सकने वाली असततता', text: 'Let f(x)=(x²−1)/(x−1) for x≠1 and f(1)=k. For x≠1, f(x)=x+1, so limₓ→₁f(x)=2. The function is continuous at 1 exactly when k=2. / x≠1 पर f(x)=x+1, इसलिए सीमा 2 है। f को 1 पर सतत बनाने के लिए और केवल तभी k=2 रखें।' },
    { type: 'heading', text: '16. Uniform continuity | एकसमान सततता' },
    { type: 'formula', label: 'Uniform continuity / एकसमान सततता', latex: '\\forall\\varepsilon>0\\;\\exists\\delta>0\\;\\forall x,y\\in D:\\ |x-y|<\\delta\\Rightarrow|f(x)-f(y)|<\\varepsilon' },
    { type: 'text', text: 'Pointwise continuity permits δ to depend on both ε and the point a. Uniform continuity allows δ to depend on ε only and works for every x,y in the domain. Every continuous function on a closed bounded interval [a,b] is uniformly continuous (Heine–Cantor theorem). A continuous function on an open or unbounded domain need not be uniformly continuous. / बिंदुवार सततता में δ, ε और बिंदु a दोनों पर निर्भर हो सकता है। एकसमान सततता में δ केवल ε पर निर्भर होता है और पूरे प्रांत पर काम करता है। बंद परिबद्ध [a,b] पर हर सतत फलन एकसमान सतत होता है; खुले या अपरिबद्ध प्रांत पर यह आवश्यक नहीं।' },
    { type: 'example', title: 'Uniform versus non-uniform / एकसमान और असमान सततता', text: 'f(x)=x² is uniformly continuous on [0,1]; indeed |x²−y²|=|x−y||x+y|≤2|x−y|, so δ=ε/2 works. In contrast, f(x)=1/x on (0,1) is not uniformly continuous: xₙ=1/n and yₙ=1/(n+1) satisfy |xₙ−yₙ|→0 but |f(xₙ)−f(yₙ)|=1. / [0,1] पर x² के लिए |x²−y²|≤2|x−y|, अतः δ=ε/2 पर्याप्त है। (0,1) पर 1/x एकसमान सतत नहीं: xₙ=1/n और yₙ=1/(n+1) की दूरी 0 की ओर जाती है, पर फलन-मानों का अंतर 1 है।' },
    { type: 'heading', text: '17. Borel and boundedness theorems | बोरेल और परिबद्धता प्रमेय' },
    { type: 'text', text: 'Borel’s compactness theorem for a closed bounded interval states that every open cover of [a,b] has a finite subcover (often presented as the Heine–Borel theorem). This compactness principle underlies the standard interval results in this unit. Textbook naming can vary; follow the theorem statement used in your course notes. / बंद परिबद्ध अंतराल के लिए बोरेल संहतता प्रमेय कहता है कि [a,b] के हर खुले आवरण से एक परिमित उप-आवरण चुना जा सकता है (इसे कई पुस्तकों में हाइने–बोरेल प्रमेय कहते हैं)। यही संहतता इस इकाई के कई अंतराल-परिणामों का आधार है। पुस्तकों में नामों का प्रयोग अलग हो सकता है; कक्षा में प्रयुक्त कथन देखें।' },
    { type: 'callout', tone: 'green', title: 'Boundedness theorem / परिबद्धता प्रमेय', text: 'If f is continuous on [a,b], then there is M>0 such that |f(x)|≤M for every x∈[a,b]. The interval must be closed and bounded; continuity alone on an open interval is not enough. / यदि f, [a,b] पर सतत है, तो कोई M>0 ऐसा है कि प्रत्येक x∈[a,b] पर |f(x)|≤M। अंतराल बंद और परिबद्ध होना चाहिए; खुले अंतराल पर केवल सततता पर्याप्त नहीं।' },
    { type: 'heading', text: '18. Bolzano and intermediate-value theorems | बोल्ज़ानो और मध्यवर्ती मान प्रमेय' },
    { type: 'formula', label: 'Bolzano root theorem / बोल्ज़ानो मूल प्रमेय', latex: 'f\\in C[a,b],\\ f(a)f(b)<0\\Rightarrow\\exists c\\in(a,b):f(c)=0' },
    { type: 'text', text: 'Bolzano’s theorem is the root form of the intermediate-value theorem. If f is continuous on [a,b] and f(a),f(b) have opposite signs, at least one root lies strictly between them. The general theorem says that every value between f(a) and f(b) is attained. It guarantees existence, not uniqueness or a numerical root by itself. / बोल्ज़ानो प्रमेय मध्यवर्ती मान प्रमेय का मूल-रूप है। [a,b] पर f सतत हो और सिरों के मानों के चिह्न विपरीत हों, तो बीच में कम-से-कम एक मूल है। सामान्य प्रमेय कहता है कि f(a), f(b) के बीच का प्रत्येक मान फलन प्राप्त करता है। इससे अस्तित्व मिलता है, एकमात्रता या संख्यात्मक मूल नहीं।' },
    { type: 'formula', label: 'Intermediate-value theorem / मध्यवर्ती मान प्रमेय', latex: 'f\\in C[a,b],\\ k\\text{ between }f(a),f(b)\\Rightarrow\\exists c\\in[a,b]:f(c)=k' },
    { type: 'example', title: 'Existence of a root / मूल का अस्तित्व', text: 'For f(x)=x³+x−1, f(0)=−1 and f(1)=1. Since f is continuous, Bolzano’s theorem guarantees a root c∈(0,1). Also f′(x)=3x²+1>0, so f is strictly increasing and the root is unique. / f(0)=−1, f(1)=1 और f सतत है, इसलिए (0,1) में मूल है। साथ ही f′(x)=3x²+1>0 से फलन वर्धमान है; अतः मूल अद्वितीय है।' },
    { type: 'heading', text: '19. Extreme-value theorem | चरम मान प्रमेय' },
    { type: 'callout', tone: 'green', title: 'Maximum and minimum are attained | अधिकतम और न्यूनतम प्राप्त होते हैं', text: 'A continuous real function on [a,b] attains both an absolute maximum and an absolute minimum. Boundedness alone does not ensure attainment: f(x)=x on (0,1) is bounded but has no maximum or minimum there. / [a,b] पर सतत वास्तविक फलन परम अधिकतम और परम न्यूनतम दोनों प्राप्त करता है। केवल परिबद्धता पर्याप्त नहीं: (0,1) पर f(x)=x परिबद्ध है, पर वहाँ अधिकतम/न्यूनतम नहीं लेता।' },
    { type: 'table', text: 'Theorem | Hypotheses | Conclusion\\nBoundedness | f continuous on [a,b] | f is bounded\\nBolzano | f continuous; endpoint signs differ | a root exists inside\\nIntermediate value | f continuous on [a,b] | every between-value is attained\\nExtreme value | f continuous on [a,b] | max and min are attained\\nUniform continuity | f continuous on [a,b] | one δ works throughout' },
    { type: 'heading', text: '20. Differentiability and continuity | अवकलनीयता और सततता' },
    { type: 'formula', label: 'Derivative from first principles / प्रथम सिद्धांत से अवकलज', latex: 'f\\prime(a)=\\lim_{h\\to0}\\frac{f(a+h)-f(a)}{h}' },
    { type: 'text', text: 'The derivative is the limit of the difference quotient and represents the instantaneous rate of change or tangent slope. If f is differentiable at a, then f is continuous at a: write f(a+h)−f(a)=h·[(f(a+h)−f(a))/h] and let h→0. The converse is false. / अवकलज अंतर-भागफल की सीमा है और तात्क्षणिक परिवर्तन-दर या स्पर्शरेखा की ढाल बताता है। a पर अवकलनीयता से सततता मिलती है: f(a+h)−f(a)=h·[(f(a+h)−f(a))/h] में h→0 लें। विलोम सत्य नहीं।' },
    { type: 'example', title: 'Continuous but not differentiable / सतत पर अवकलनीय नहीं', text: 'For f(x)=|x|, limₓ→₀f(x)=0=f(0), so f is continuous at 0. The left derivative is −1 and the right derivative is +1; hence the derivative at 0 does not exist. / f(x)=|x| के लिए 0 पर सीमा और फलन-मान दोनों 0 हैं, अतः सततता है। बायाँ अवकलज −1 और दायाँ +1 है, इसलिए 0 पर अवकलज नहीं है।' },
    { type: 'diagram', title: 'Continuity curve diagram', text: 'A smooth parabola and tangent illustrate local slope at a point. Compare with the worked |x| example: its corner is continuous but has no single tangent slope.' },
    { type: 'heading', text: '21. Darboux’s theorem for derivatives | अवकलजों के लिए डार्बू प्रमेय' },
    { type: 'text', text: 'If f is differentiable on an interval and f′ takes values A and B, then f′ takes every intermediate value between A and B somewhere between the corresponding points. Thus derivatives have the intermediate-value property, even when f′ is not continuous. A derivative can be discontinuous, but it cannot have a jump discontinuity. / यदि f किसी अंतराल पर अवकलनीय है और f′ के मान A तथा B हैं, तो इनके बीच का हर मान संबंधित बिंदुओं के बीच कहीं प्राप्त होता है। अतः अवकलज सतत न होते हुए भी मध्यवर्ती मान गुण रखता है; उसमें छलाँग-असततता नहीं हो सकती।' },
    { type: 'heading', text: '22. Chain rule | श्रृंखला नियम' },
    { type: 'formula', label: 'Chain rule / श्रृंखला नियम', latex: '\\frac{d}{dx}f(g(x))=f\\prime(g(x))g\\prime(x)' },
    { type: 'example', title: 'Step-by-step chain rule / श्रृंखला नियम का हल', text: 'Differentiate y=sin(x²). Let u=x² and y=sin u. Then dy/du=cos u and du/dx=2x. Therefore dy/dx=(dy/du)(du/dx)=2x cos(x²). / u=x² रखें। dy/du=cos u और du/dx=2x; इसलिए dy/dx=2x cos(x²)।' },
    { type: 'heading', text: '23. Indeterminate forms and limit strategy | अनिर्धारित रूप और सीमा-विधि' },
    { type: 'text', text: 'An indeterminate form does not determine the limit by substitution alone. Common forms are 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞, and ∞⁰. Transform the expression using factorization, a common denominator, a conjugate, logarithms, or standard limits, then evaluate the resulting limit. For example, 0/0 can lead to different answers or divergence; it is not itself a value. / केवल प्रतिस्थापन से अनिर्धारित रूप सीमा नहीं बताता। सामान्य रूप 0/0, ∞/∞, 0·∞, ∞−∞, 0⁰, 1^∞ और ∞⁰ हैं। गुणनखंड, समान हर, सहयुक्त, लघुगणक या मानक सीमाओं से रूप बदलकर फिर सीमा निकालें। 0/0 स्वयं कोई मान नहीं है; इससे अलग-अलग सीमाएँ या अपसरण संभव है।' },
    { type: 'example', title: 'Two indeterminate-form examples / अनिर्धारित रूप के दो उदाहरण', text: '(i) limₓ→₂(x²−4)/(x−2) is initially 0/0; factor to get lim(x+2)=4. (ii) limₓ→₀(sin x)/x is 0/0; the standard trigonometric limit gives 1. The initial form alone gives neither answer. / (i) पहली सीमा 0/0 रूप है; गुणनखंड से सीमा 4 मिलती है। (ii) sin x/x भी 0/0 है; मानक त्रिकोणमितीय सीमा से मान 1 है। केवल प्रारंभिक रूप से उत्तर नहीं मिलता।' },
    { type: 'callout', tone: 'red', title: 'Common errors | सामान्य त्रुटियाँ', text: 'Do not assume f(a)=lim f(x); do not reverse the implication “differentiable ⇒ continuous”; do not apply interval theorems on open intervals without checking hypotheses; and do not treat 0/0 as a number. / f(a)=सीमा मानना, “अवकलनीय ⇒ सतत” का विलोम करना, प्रमेय की अंतराल-शर्तें छोड़ना और 0/0 को संख्या मानना—इनसे बचें।' },
    { type: 'callout', tone: 'green', title: 'Exam method | परीक्षा विधि', text: 'Write the theorem’s hypotheses first, identify the interval and endpoint values, then state the conclusion. For limits, show the algebra that removes the indeterminate form; for derivatives, name the outer and inner functions before applying the chain rule. / पहले प्रमेय की परिकल्पनाएँ लिखें, अंतराल और सिरों के मान बताएँ, फिर निष्कर्ष दें। सीमा में अनिर्धारित रूप हटाने के चरण दिखाएँ; श्रृंखला नियम में बाहरी और भीतरी फलन पहचानें।' },
    { type: 'heading', text: '24. Short-answer questions | लघु उत्तरीय प्रश्न' },
    { type: 'text', text: '1. State Cauchy’s ε–δ definition of a limit. / सीमा की कॉशी ε–δ परिभाषा लिखिए।\\n2. State Heine’s sequential definition and its relation to Cauchy’s definition. / हाइने की अनुक्रमीय परिभाषा तथा कॉशी परिभाषा से उसका संबंध लिखिए।\\n3. Define continuity at a point and uniform continuity. / बिंदु पर सततता और एकसमान सततता परिभाषित कीजिए।\\n4. State Bolzano’s root theorem and the intermediate-value theorem. / बोल्ज़ानो मूल प्रमेय तथा मध्यवर्ती मान प्रमेय लिखिए।\\n5. State the boundedness and extreme-value theorems. / परिबद्धता और चरम मान प्रमेय लिखिए।\\n6. Why does differentiability imply continuity, but not conversely? / अवकलनीयता से सततता क्यों मिलती है, पर विलोम क्यों नहीं?\\n7. State Darboux’s theorem for derivatives. / अवकलजों के लिए डार्बू प्रमेय लिखिए।\\n8. List the seven common indeterminate forms. / सात सामान्य अनिर्धारित रूप लिखिए।' },
    { type: 'heading', text: '25. Long-answer questions | दीर्घ उत्तरीय प्रश्न' },
    { type: 'text', text: '1. Prove the equivalence of the ε–δ (Cauchy) and sequential (Heine) definitions of a finite limit. / परिमित सीमा की ε–δ (कॉशी) और अनुक्रमीय (हाइने) परिभाषाओं की तुल्यता सिद्ध कीजिए।\\n2. State and prove that differentiability at a point implies continuity there; give a counterexample to the converse. / सिद्ध कीजिए कि बिंदु पर अवकलनीयता से वहाँ सततता मिलती है; विलोम का प्रतिउदाहरण दीजिए।\\n3. State Bolzano’s and the intermediate-value theorems and use them to prove a root exists for a continuous function. / बोल्ज़ानो और मध्यवर्ती मान प्रमेय लिखकर सतत फलन के मूल का अस्तित्व सिद्ध कीजिए।\\n4. State the boundedness, extreme-value, and uniform-continuity theorems for [a,b], including hypotheses. / [a,b] के लिए परिबद्धता, चरम मान और एकसमान सततता प्रमेय परिकल्पनाओं सहित लिखिए।\\n5. Prove the chain rule and use it to differentiate a composite function. / श्रृंखला नियम सिद्ध करके संयोजित फलन का अवकलन कीजिए।\\n6. Explain Darboux’s intermediate-value property for derivatives and why a derivative cannot have a jump. / अवकलज के डार्बू मध्यवर्ती मान गुण और छलाँग न होने का कारण समझाइए।' },
    { type: 'heading', text: '26. Numerical and practice set | गणितीय अभ्यास प्रश्न' },
    { type: 'text', text: 'Solve first; answers follow in order. / पहले हल करें; उत्तर क्रम में दिए हैं।\\n1. Evaluate limₓ→₃(x²−9)/(x−3).\\n2. Evaluate limₓ→₀(√(1+2x)−1)/x.\\n3. Evaluate limₓ→₀(sin 5x)/x.\\n4. Find k so f(x)=(x²−1)/(x−1) for x≠1 and f(1)=k is continuous at 1.\\n5. For f(x)=x², verify continuity at x=−1 from the limit definition.\\n6. Find f′(a) from first principles for f(x)=x².\\n7. Differentiate (3x²+1)⁵.\\n8. Differentiate cos(x³).\\n9. Find the limit limₓ→₁(x³−1)/(x−1).\\n10. Show x³+x−1 has a root in (0,1); explain why it is unique.\\n11. Is f(x)=1/x uniformly continuous on (0,1)? Give a proof or counterexample.\\n12. Find the derivative of |x| at 0, or explain why it does not exist.\\nAnswer key: 1) 6. 2) 1. 3) 5. 4) k=2. 5) limₓ→−₁x²=1=f(−1). 6) 2a. 7) 30x(3x²+1)⁴. 8) −3x²sin(x³). 9) 3. 10) f(0)=−1, f(1)=1 and f′(x)=3x²+1>0, so exactly one root lies in (0,1). 11) No: choose xₙ=1/n,yₙ=1/(n+1); the input gap tends to 0 but output gap is 1. 12) It does not exist: left derivative −1, right derivative +1.' },
    { type: 'heading', text: '27. MCQs with explanations | उत्तर-व्याख्या सहित बहुविकल्पीय प्रश्न' },
    ...limitsContinuityQuestions.map((question, index) => ({
      type: 'mcq',
      title: `Question ${index + 1} / प्रश्न ${index + 1}`,
      text: question.prompt,
      options: question.options,
      answer: question.options[question.answer],
      explanation: question.explanation
    })),
    { type: 'summary', title: 'Unit II summary | इकाई II सारांश', text: 'Limits describe nearby behavior; continuity additionally requires f(a)=lim f(x); differentiability implies continuity. Cauchy ε–δ and Heine sequential limits are equivalent. Uniform continuity uses one δ across the domain. On [a,b], continuity gives boundedness, attained extrema, and uniform continuity. Bolzano and IVT guarantee intermediate values; Darboux gives derivatives the intermediate-value property. The chain rule differentiates compositions. Indeterminate forms require transformation before evaluation. / सीमा निकट व्यवहार बताती है; सततता में f(a)=सीमा; अवकलनीयता से सततता मिलती है। कॉशी ε–δ और हाइने अनुक्रमीय परिभाषाएँ तुल्य हैं। एकसमान सततता में एक δ पूरे प्रांत पर काम करता है। [a,b] पर सततता से परिबद्धता, प्राप्त चरम मान और एकसमान सततता मिलती है। बोल्ज़ानो/मध्यवर्ती मान प्रमेय और डार्बू प्रमेय के कथन याद रखें; संयोजन पर श्रृंखला नियम लगाएँ; अनिर्धारित रूप को पहले बदलें।' },
    { type: 'summary', title: 'Revision sheet | त्वरित पुनरावृत्ति-पत्र', text: 'Limit: ∀ε>0 ∃δ>0, 0<|x−a|<δ ⇒ |f(x)−L|<ε. Continuity: limₓ→ₐf(x)=f(a). Derivative: f′(a)=limₕ→₀[f(a+h)−f(a)]/h. Differentiable ⇒ continuous (converse false). Chain: (f∘g)′=f′(g)g′. Continuous on [a,b] ⇒ bounded, attains max/min, uniformly continuous. Bolzano: f(a)f(b)<0 ⇒ a root in (a,b). IVT: every between-value is attained. Darboux: derivatives have no jump. / सीमा की ε–δ परिभाषा; सततता में सीमा=फलन-मान; अवकलज अंतर-भागफल की सीमा है; अवकलनीय ⇒ सतत; श्रृंखला नियम (f∘g)′=f′(g)g′; [a,b] पर सतत ⇒ परिबद्ध, अधिकतम/न्यूनतम प्राप्त, एकसमान सतत; बोल्ज़ानो मूल और IVT; डार्बू में अवकलज की छलाँग नहीं।' }
  ];
}

function sequenceSeriesSupplement() {
  const marker = '12. Complete Unit I notes | इकाई I के सम्पूर्ण नोट्स';
  return [
    { type: 'heading', text: marker },
    { type: 'callout', tone: 'red', title: 'Official syllabus boundary | आधिकारिक पाठ्यक्रम सीमा', text: 'Checked against the university Mathematics PDF, p. 12 (printed page 3), Unit I. The entry names sequence definition and limit theorems; bounded and monotone sequences; Cauchy criterion/sequences; lim sup and lim inf; subsequences; non-negative series and convergence/divergence tests (comparison, Cauchy integral, ratio, root, Raabe logarithmic, de Morgan and Bertrand); alternating series and Leibniz; absolute and conditional convergence. “Introduction to Indian Ancient Mathematics and Mathematicians” is assigned to Continuous Internal Evaluation (CIE); the PDF does not enumerate subtopics for that introduction. The topic label “Sequences and series” is an editorial grouping, not a quoted official subheading. Explanations and examples below are study material within that boundary.' },
    { type: 'heading', text: '13. Sequence: meaning and notation | अनुक्रम: अर्थ और संकेत' },
    { type: 'text', text: 'A sequence is an ordered list of real numbers indexed by the natural numbers: a₁,a₂,…,aₙ,… . Formally, it is a function a:ℕ→ℝ, with nth term aₙ. A finite list of terms may suggest a pattern, but the rule or nth term defines the whole sequence.' },
    { type: 'text', language: 'hi', text: 'अनुक्रम प्राकृतिक संख्याओं द्वारा क्रमित वास्तविक संख्याओं की सूची है: a₁,a₂,…,aₙ,…। औपचारिक रूप से अनुक्रम a:ℕ→ℝ फलन है और aₙ इसका nवाँ पद है। केवल शुरुआती पद देखकर नियम निश्चित नहीं होता; nवें पद का नियम आवश्यक है।' },
    { type: 'table', text: 'Description | Example | Property\\nConstant | aₙ=4 | every term is equal\\nIncreasing / non-decreasing | aₙ=n/(n+1) | aₙ₊₁≥aₙ\\nDecreasing / non-increasing | aₙ=1/n | aₙ₊₁≤aₙ\\nBounded | aₙ=(−1)ⁿ | −1≤aₙ≤1\\nAlternating | aₙ=(−1)ⁿ/n | signs alternate; magnitudes may shrink' },
    { type: 'callout', tone: 'green', title: 'Terminology note', text: 'Some texts use “monotone” for either non-decreasing or non-increasing; “strictly increasing/decreasing” means the inequality is strict. / कुछ पुस्तकों में monotone का अर्थ non-decreasing या non-increasing होता है; strictly में असमानता कड़ी होती है।' },
    { type: 'heading', text: '14. Limit, convergence and divergence | सीमा, अभिसरण और अपसरण' },
    { type: 'text', text: 'We say aₙ→L if for every ε>0 there is N such that n≥N implies |aₙ−L|<ε. The terms need not equal L; they must eventually stay as close to L as requested. If no finite L has this property, the sequence diverges (it may oscillate or grow without bound).' },
    { type: 'text', language: 'hi', text: 'aₙ→L का अर्थ है: प्रत्येक ε>0 के लिए कोई N मिले ताकि n≥N होने पर |aₙ−L|<ε हो। पदों का L के बराबर होना आवश्यक नहीं; उन्हें अंततः L के मनचाहे निकट रहना चाहिए। ऐसा कोई सीमित L न हो तो अनुक्रम अपसारी है; वह दोलन कर सकता है या अपरिबद्ध हो सकता है।' },
    { type: 'formula', label: 'ε–N definition / ε–N परिभाषा', latex: '\\forall\\varepsilon>0\\;\\exists N\\in\\mathbb{N}: n\\ge N\\Rightarrow |a_n-L|<\\varepsilon' },
    { type: 'formula', label: 'Limit laws / सीमा के नियम', latex: 'a_n\\to A,\\ b_n\\to B\\Rightarrow a_n\\pm b_n\\to A\\pm B,\\quad a_nb_n\\to AB,\\quad \\frac{a_n}{b_n}\\to\\frac AB\\ (B\\ne0)' },
    { type: 'example', title: 'Solved example 1 — limit by ε–N / ε–N से सीमा', text: 'Let aₙ=n/(2n+1). Divide top and bottom by n to predict L=1/2. Verify: |aₙ−1/2|=1/(4n+2)<1/(4n). Given ε>0, choose an integer N>1/(4ε). Then n≥N gives |aₙ−1/2|<ε, so aₙ→1/2. / n से भाग देने पर सीमा 1/2 मिलती है; ε के लिए N>1/(4ε) चुनने पर परिभाषा पूरी होती है।' },
    { type: 'heading', text: '15. Boundedness and monotonicity | परिबद्धता और एकदिष्टता' },
    { type: 'formula', label: 'Bounded sequence / परिबद्ध अनुक्रम', latex: '\\exists M>0\\ \\forall n:\\ |a_n|\\le M' },
    { type: 'formula', label: 'Monotone sequence / एकदिष्ट अनुक्रम', latex: 'a_{n+1}\\ge a_n\\ \\forall n\\quad\\text{or}\\quad a_{n+1}\\le a_n\\ \\forall n' },
    { type: 'text', text: 'Boundedness alone does not imply convergence: (−1)ⁿ is bounded but oscillates. Monotonicity alone does not imply a finite limit: aₙ=n is increasing and unbounded. Both conditions together are enough over ℝ.' },
    { type: 'text', language: 'hi', text: 'केवल परिबद्धता से अभिसरण नहीं मिलता: (−1)ⁿ परिबद्ध है पर दोलित होता है। केवल एकदिष्टता भी पर्याप्त नहीं: aₙ=n वर्धमान और अपरिबद्ध है। वास्तविक संख्याओं में परिबद्धता और एकदिष्टता साथ हों तो अभिसरण मिलता है।' },
    { type: 'formula', label: 'Monotone convergence theorem / एकदिष्ट अभिसरण प्रमेय', latex: '\\text{monotone and bounded}\\Rightarrow\\text{convergent}' },
    { type: 'example', title: 'Solved example 2 — monotone and bounded / एकदिष्ट तथा परिबद्ध', text: 'Set x₁=1 and xₙ₊₁=√(2+xₙ). If 0<xₙ<2, then xₙ₊₁<2 and xₙ₊₁>xₙ because 2+xₙ−xₙ²=(2−xₙ)(xₙ+1)>0. Induction gives an increasing sequence bounded above by 2, so it converges. If its limit is L, continuity of √ gives L=√(2+L), hence L²−L−2=0. Since 0≤L≤2, L=2. / आवर्ती संबंध से 0<xₙ<2 और xₙ₊₁>xₙ सिद्ध होते हैं। अतः सीमा है; सीमा में रखने पर L=√(2+L), इसलिए L=2।' },
    { type: 'heading', text: '16. Limit theorems and Cauchy criterion | सीमा प्रमेय और कॉशी कसौटी' },
    { type: 'text', text: 'Uniqueness: a sequence cannot have two different limits. Order: if aₙ≤bₙ eventually and both converge, then lim aₙ≤lim bₙ. Squeeze: if aₙ≤bₙ≤cₙ eventually and aₙ,cₙ→L, then bₙ→L. Every subsequence of a convergent sequence has the same limit. These facts help prove limits without recomputing from the definition each time.' },
    { type: 'text', language: 'hi', text: 'सीमा की अद्वितीयता: किसी अनुक्रम की दो अलग सीमाएँ नहीं हो सकतीं। क्रम नियम: अंततः aₙ≤bₙ और दोनों अभिसारी हों, तो उनकी सीमाओं में भी यही क्रम रहता है। Sandwich नियम: aₙ≤bₙ≤cₙ और दोनों बाहरी अनुक्रम L पर जाएँ, तो मध्य अनुक्रम भी L पर जाता है। अभिसारी अनुक्रम का हर उप-अनुक्रम उसी सीमा पर जाता है।' },
    { type: 'formula', label: 'Cauchy sequence / कॉशी अनुक्रम', latex: '\\forall\\varepsilon>0\\ \\exists N:\\ m,n\\ge N\\Rightarrow |a_m-a_n|<\\varepsilon' },
    { type: 'text', text: 'Cauchy convergence criterion in ℝ: a real sequence converges if and only if it is Cauchy. The forward direction follows because two late terms are both close to the same limit. The reverse direction uses completeness of ℝ: a Cauchy sequence has a real limit. This equivalence is special to complete number systems; do not silently assume it in an arbitrary space.' },
    { type: 'text', language: 'hi', text: 'ℝ में कॉशी अभिसरण कसौटी: वास्तविक अनुक्रम तभी और केवल तभी अभिसारी है जब वह कॉशी हो। अभिसरण से कॉशी होना त्रिभुज असमानता से मिलता है; उलटी दिशा ℝ की पूर्णता पर निर्भर करती है।' },
    { type: 'example', title: 'Solved example 3 — a Cauchy estimate / कॉशी अनुमान', text: 'For aₙ=1/n and m,n≥N, assume m≥n or n≥m. Then |1/m−1/n|≤1/N. Given ε>0, choose N>1/ε; every pair of terms after N differs by less than ε. Thus (1/n) is Cauchy (and converges to 0). / m,n≥N पर दोनों पदों का अंतर 1/N से अधिक नहीं; N>1/ε लेने पर कॉशी शर्त मिलती है।' },
    { type: 'heading', text: '17. Subsequences, lim sup and lim inf | उप-अनुक्रम, lim sup और lim inf' },
    { type: 'text', text: 'A subsequence (aₙₖ) is formed by choosing strictly increasing indices n₁<n₂<… . A convergent sequence has every subsequence converging to the same limit. Conversely, two subsequences with different limits show that the original sequence does not converge.' },
    { type: 'text', language: 'hi', text: 'उप-अनुक्रम (aₙₖ) में सूचकांक n₁<n₂<… सख्ती से बढ़ते हैं। मूल अनुक्रम अभिसारी हो तो हर उप-अनुक्रम उसी सीमा पर जाता है। अलग-अलग सीमाओं वाले दो उप-अनुक्रम मूल अनुक्रम के अपसरण को सिद्ध करते हैं।' },
    { type: 'formula', label: 'Tail definitions for a bounded sequence / परिबद्ध अनुक्रम की tail परिभाषाएँ', latex: '\\limsup a_n=\\lim_{N\\to\\infty}\\sup_{n\\ge N}a_n,\\qquad \\liminf a_n=\\lim_{N\\to\\infty}\\inf_{n\\ge N}a_n' },
    { type: 'text', text: 'For a bounded real sequence, the tail suprema decrease and the tail infima increase, so their limits exist. A bounded sequence converges exactly when lim sup = lim inf; the common value is its limit. These quantities capture the largest and smallest persistent limiting behavior.' },
    { type: 'text', language: 'hi', text: 'परिबद्ध वास्तविक अनुक्रम के tail supremum घटते और tail infimum बढ़ते हैं; इसलिए उनकी सीमाएँ मौजूद हैं। परिबद्ध अनुक्रम तभी अभिसरित होता है जब lim sup = lim inf; समान मान ही उसकी सीमा है।' },
    { type: 'example', title: 'Solved example 4 — subsequences and tail limits / उप-अनुक्रम और tail सीमाएँ', text: 'Let aₙ=(−1)ⁿ+1/n. Along even n, aₙ→1; along odd n, aₙ→−1. Hence the sequence is bounded but divergent, with lim sup=1 and lim inf=−1. / सम n पर सीमा 1 और विषम n पर −1 है; इसलिए अनुक्रम परिबद्ध लेकिन अपसारी है, lim sup=1 तथा lim inf=−1।' },
    { type: 'diagram', title: 'Sequence convergence diagram', text: 'Discrete points illustrate 1/n approaching zero and (−1)^n/n alternating toward zero. A sequence is plotted at integer n only; connecting strokes are visual guides, not extra terms.' },
    { type: 'heading', text: '18. Series: partial sums and basic facts | श्रेणी: आंशिक योग और मूल तथ्य' },
    { type: 'text', text: 'A series Σaₙ is the sequence of partial sums sₙ=a₁+…+aₙ. The series converges to S exactly when sₙ→S. If aₙ≥0, then (sₙ) is increasing; the non-negative series converges exactly when its partial sums are bounded above.' },
    { type: 'text', language: 'hi', text: 'श्रेणी Σaₙ के आंशिक योग sₙ=a₁+…+aₙ होते हैं। श्रेणी का अभिसरण तभी है जब sₙ→S। यदि aₙ≥0, तो आंशिक योग वर्धमान हैं; वे ऊपर से परिबद्ध हों तभी श्रेणी अभिसारी है।' },
    { type: 'formula', label: 'Necessary term condition / पद की आवश्यक शर्त', latex: '\\sum_{n=1}^{\\infty}a_n\\text{ converges}\\Rightarrow a_n\\to0' },
    { type: 'callout', tone: 'red', title: 'Not a converse! / विलोम सत्य नहीं', text: 'aₙ→0 alone does not imply Σaₙ converges: the harmonic series Σ1/n diverges. Always distinguish convergence of a sequence from convergence of the series made from its terms. / केवल aₙ→0 से Σaₙ का अभिसरण नहीं मिलता; harmonic श्रेणी इसका उदाहरण है।' },
    { type: 'heading', text: '19. Positive-term convergence tests | धनात्मक पदों की अभिसरण कसौटियाँ' },
    { type: 'text', text: 'Comparison: for non-negative terms, 0≤aₙ≤bₙ eventually and Σbₙ convergent imply Σaₙ convergent; if 0≤bₙ≤aₙ and Σbₙ diverges, then Σaₙ diverges. Limit comparison: if aₙ,bₙ>0 and aₙ/bₙ→c with 0<c<∞, the two series have the same behavior.' },
    { type: 'text', language: 'hi', text: 'तुलना: 0≤aₙ≤bₙ और Σbₙ अभिसारी हो, तो Σaₙ अभिसारी है; 0≤bₙ≤aₙ और Σbₙ अपसारी हो, तो Σaₙ अपसारी है। सीमा-तुलना में aₙ/bₙ→c, 0<c<∞ हो तो दोनों श्रेणियों का व्यवहार समान है।' },
    { type: 'formula', label: 'Cauchy integral test / कॉशी समाकल परीक्षण', latex: 'f\\text{ positive, continuous, decreasing},\\quad a_n=f(n):\\quad \\sum a_n\\text{ and }\\int_1^{\\infty}f(x)\\,dx\\text{ have the same behavior}' },
    { type: 'formula', label: 'p-series (derived by the integral test) / p-श्रेणी', latex: '\\sum_{n=1}^{\\infty}\\frac{1}{n^p}\\text{ converges iff }p>1' },
    { type: 'example', title: 'Solved example 5 — integral comparison / समाकल तुलना', text: 'For f(x)=x⁻ᵖ with p>0, f is positive, continuous, and decreasing. Its improper integral ∫₁∞x⁻ᵖdx converges exactly when p>1 (value 1/(p−1)); it diverges for 0<p≤1. Thus the integral test gives the same threshold for Σ1/nᵖ. For example, p=3/2 converges, while p=1/2 diverges. / p>0 पर f(x)=x⁻ᵖ धनात्मक, सतत और घटता है; इसका अनुचित समाकल तभी अभिसरित है जब p>1। अतः Σ1/nᵖ के लिए भी वही सीमा मिलती है।' },
    { type: 'heading', text: '20. Ratio, root and logarithmic tests | अनुपात, मूल और लघुगणकीय परीक्षण' },
    { type: 'formula', label: 'Ratio test / अनुपात परीक्षण', latex: 'L=\\lim\\left|\\frac{a_{n+1}}{a_n}\\right|:\\quad L<1\\Rightarrow\\text{absolute convergence},\\quad L>1\\Rightarrow\\text{divergence}' },
    { type: 'text', text: 'If L=1, the ratio test is inconclusive. The root test uses ρ=limsup √[n]{|aₙ|}: ρ<1 gives absolute convergence and ρ>1 gives divergence. At ρ=1 it is inconclusive. These tests are especially useful for factorials, exponentials, and nth powers.' },
    { type: 'text', language: 'hi', text: 'L=1 होने पर अनुपात परीक्षण अनिर्णायक है। मूल परीक्षण में ρ=limsup ⁿ√|aₙ| लें: ρ<1 पर निरपेक्ष अभिसरण, ρ>1 पर अपसरण; ρ=1 पर निष्कर्ष नहीं।' },
    { type: 'formula', label: 'Raabe logarithmic test / राबे लघुगणकीय परीक्षण', latex: 'R=\\lim n\\left(\\frac{a_n}{a_{n+1}}-1\\right):\\quad R>1\\Rightarrow\\text{convergence},\\quad R<1\\Rightarrow\\text{divergence}' },
    { type: 'formula', label: 'De Morgan ratio refinement / डी मॉर्गन अनुपात परिष्करण', latex: 'D=\\lim n\\log\\!\\left(\\frac{a_n}{a_{n+1}}\\right):\\quad D>1\\Rightarrow\\text{convergence},\\quad D<1\\Rightarrow\\text{divergence}' },
    { type: 'formula', label: 'Bertrand refinement (positive terms) / बर्ट्रेंड परिष्करण', latex: 'B=\\lim\\left[n\\log n\\left(\\frac{a_n}{a_{n+1}}-1\\right)-\\log n\\right]:\\quad B>1\\Rightarrow\\text{convergence},\\quad B<1\\Rightarrow\\text{divergence}' },
    { type: 'callout', tone: 'red', title: 'Boundary warning | सीमा पर सावधानी', text: 'For Raabe, De Morgan, and Bertrand tests, equality at the threshold is inconclusive. The ratios require positive terms (eventually); log-based formulas require n large enough for log n>0. Textbooks sometimes group/name the De Morgan–Bertrand refinements differently, so match the exact stated convention used in class. / सीमा मान पर ये परीक्षण अनिर्णायक हैं; पद अंततः धनात्मक होने चाहिए। पुस्तकों में नामों का वर्गीकरण अलग हो सकता है, अतः कक्षा में दी गई सटीक परिभाषा अपनाएँ।' },
    { type: 'example', title: 'Solved example 6 — choose the test / उचित परीक्षण चुनें', text: '(i) For aₙ=1/n!, |aₙ₊₁/aₙ|=1/(n+1)→0<1: convergence. (ii) For aₙ=(3/5)ⁿ, ⁿ√aₙ=3/5<1: convergence. (iii) For aₙ=1/nᵖ, Raabe’s limit is n[(1+1/n)ᵖ−1]→p, giving convergence for p>1 and divergence for p<1 (p=1 is inconclusive here). (iv) For aₙ=1/[n(log n)ᵖ], the Bertrand quantity tends to p, so p>1 converges and p<1 diverges. / हर पद के रूप के अनुसार परीक्षण चुनें; सीमा मान की जाँच करके निष्कर्ष लिखें।' },
    { type: 'heading', text: '21. Alternating series; absolute and conditional convergence | एकांतर, निरपेक्ष और सप्रतिबंध अभिसरण' },
    { type: 'formula', label: 'Leibniz alternating-series theorem / Leibniz एकांतर श्रेणी प्रमेय', latex: 'b_n\\ge0,\\ b_{n+1}\\le b_n,\\ b_n\\to0\\quad\\Rightarrow\\quad\\sum_{n=1}^{\\infty}(-1)^{n-1}b_n\\text{ converges}' },
    { type: 'text', text: 'Absolute convergence means Σ|aₙ| converges; it always implies convergence of Σaₙ. Conditional convergence means Σaₙ converges but Σ|aₙ| diverges. For the alternating harmonic series, bₙ=1/n decreases to zero, so Leibniz proves convergence; its absolute series is the divergent harmonic series, hence convergence is conditional.' },
    { type: 'text', language: 'hi', text: 'निरपेक्ष अभिसरण का अर्थ Σ|aₙ| का अभिसरण है; इससे Σaₙ अभिसरित होती है। सप्रतिबंध अभिसरण में Σaₙ अभिसारी लेकिन Σ|aₙ| अपसारी होती है। एकांतर harmonic श्रेणी Leibniz से अभिसारी है, पर उसका निरपेक्ष रूप harmonic श्रेणी होने से अपसारी है।' },
    { type: 'example', title: 'Solved example 7 — conditional convergence / सप्रतिबंध अभिसरण', text: 'For Σ(−1)ⁿ⁻¹/n, bₙ=1/n is decreasing and tends to zero, so the series converges by Leibniz’s theorem. But Σ|(−1)ⁿ⁻¹/n|=Σ1/n diverges. Therefore it is conditionally, not absolutely, convergent. / bₙ=1/n घटता हुआ 0 है, इसलिए Leibniz से मूल श्रेणी अभिसारी है; निरपेक्ष श्रेणी Σ1/n अपसारी है।' },
    { type: 'heading', text: '22. Short-answer questions | लघु उत्तरीय प्रश्न' },
    { type: 'text', text: '1. Define convergence of a sequence using ε and N. / ε और N से अनुक्रम अभिसरण परिभाषित करें।\\n2. Define bounded and monotone sequences; give one example of each. / परिबद्ध तथा एकदिष्ट अनुक्रम परिभाषित कर उदाहरण दें।\\n3. State the Cauchy convergence criterion in ℝ. / ℝ में कॉशी अभिसरण कसौटी लिखें।\\n4. Define lim sup and lim inf using tail suprema/infima. / tail supremum/infimum से lim sup और lim inf परिभाषित करें।\\n5. What is a subsequence? What happens to subsequences of a convergent sequence? / उप-अनुक्रम क्या है? अभिसारी अनुक्रम के उप-अनुक्रमों का क्या परिणाम है?\\n6. State the necessary nth-term condition for a convergent series and explain why it is not sufficient. / अभिसारी श्रेणी की आवश्यक पद-शर्त लिखें और बताएं कि वह पर्याप्त क्यों नहीं।\\n7. State Raabe’s or the ratio test, including its inconclusive boundary. / राबे अथवा अनुपात परीक्षण तथा उसकी अनिर्णायक सीमा लिखें।\\n8. Distinguish absolute and conditional convergence. / निरपेक्ष और सप्रतिबंध अभिसरण में अंतर बताइए।' },
    { type: 'heading', text: '23. Long-answer questions | दीर्घ उत्तरीय प्रश्न' },
    { type: 'text', text: '1. State and prove the monotone convergence theorem for real sequences. / वास्तविक अनुक्रमों के एकदिष्ट अभिसरण प्रमेय को लिखकर सिद्ध करें।\\n2. State and prove the Cauchy criterion in ℝ, identifying where completeness is used. / ℝ की पूर्णता का उल्लेख करते हुए कॉशी कसौटी लिखें और सिद्ध करें।\\n3. State the comparison and Cauchy integral tests; apply them to Σ1/n and Σ1/n². / तुलना तथा कॉशी समाकल परीक्षण लिखकर Σ1/n और Σ1/n² पर लागू करें।\\n4. State the ratio, root, and Raabe tests; discuss their boundary cases and solve a suitable example. / अनुपात, मूल तथा राबे परीक्षण लिखें, सीमा स्थितियाँ बताएं और उदाहरण हल करें।\\n5. State Leibniz’s theorem and distinguish absolute from conditional convergence using the alternating harmonic series. / Leibniz प्रमेय लिखें और एकांतर harmonic श्रेणी से दोनों अभिसरणों में अंतर स्पष्ट करें।\\n6. Explain subsequences, lim sup, and lim inf; use them to show why (−1)ⁿ+1/n diverges. / उप-अनुक्रम, lim sup और lim inf समझाकर (−1)ⁿ+1/n का अपसरण सिद्ध करें।' },
    { type: 'heading', text: '24. Numerical practice + revision test | गणितीय अभ्यास एवं पुनरावृत्ति परीक्षा' },
    { type: 'text', text: 'Try first, then check the key: (a) Find lim (5n−2)/(3n+7). (b) Classify 1/n as bounded/monotone and find its limit. (c) Decide Σ1/n³ using the integral test. (d) Apply the ratio test to Σn/3ⁿ. (e) Use Raabe’s test on Σ1/n². (f) Test Σ(−1)ⁿ⁻¹/√n and decide absolute or conditional convergence.\\nAnswer key: (a) 5/3. (b) Positive, decreasing, bounded by 1; limit 0. (c) Converges since ∫₁∞x⁻³dx is finite. (d) Ratio limit 1/3, so converges absolutely. (e) Raabe limit 2>1, so converges. (f) Leibniz gives convergence; Σ1/√n diverges, so conditional. / पहले हल करें, फिर उत्तर-कुंजी मिलाएँ।' },
    { type: 'heading', text: '25. MCQ revision test | बहुविकल्पीय पुनरावृत्ति परीक्षा' },
    ...sequenceSeriesQuestions.map((question, index) => ({
      type: 'mcq',
      title: `Question ${index + 1} / प्रश्न ${index + 1}`,
      text: question.prompt,
      options: question.options,
      answer: question.options[question.answer],
      explanation: question.explanation
    })),
    { type: 'summary', title: 'Unit revision summary | इकाई पुनरावृत्ति सार', text: 'Sequence convergence means eventual ε-closeness to a finite L. In ℝ, Cauchy ⇔ convergent; monotone + bounded ⇒ convergent. Subsequences preserve a limit; for bounded sequences, lim inf=lim sup iff convergence. A series is the sequence of partial sums; aₙ→0 is necessary, not sufficient. For positive terms choose comparison, integral, ratio, root, Raabe, De Morgan, or Bertrand according to its hypotheses and boundary. Leibniz requires decreasing magnitudes tending to zero. Absolute convergence implies convergence; conditional convergence does not imply absolute convergence. / अनुक्रम की सीमा ε–N परिभाषा से; ℝ में कॉशी ⇔ अभिसारी; एकदिष्ट + परिबद्ध ⇒ अभिसारी। श्रेणी आंशिक योगों का अनुक्रम है; aₙ→0 आवश्यक पर पर्याप्त नहीं। परीक्षण की सभी शर्तें जाँचें। Leibniz में घटते परिमाण 0 पर जाएँ; निरपेक्ष अभिसरण से अभिसरण मिलता है।' },
    { type: 'summary', title: 'Important formulas | महत्वपूर्ण सूत्र-पत्र', text: 'Sequence: aₙ→L ⇔ ∀ε>0 ∃N: n≥N ⇒ |aₙ−L|<ε. Cauchy: ∀ε>0 ∃N: m,n≥N ⇒ |aₘ−aₙ|<ε. Monotone bounded ⇒ convergent. Bounded sequence: convergence ⇔ lim inf=lim sup. Series: sₙ=Σₖ₌₁ⁿaₖ; convergence ⇔ sₙ has a finite limit. Necessary: aₙ→0. p-series: Σ1/nᵖ converges iff p>1. Ratio L<1 ⇒ absolute convergence; L>1 ⇒ divergence. Root limsup ⁿ√|aₙ|<1 ⇒ absolute convergence. Raabe R>1 ⇒ convergence, R<1 ⇒ divergence. Leibniz: bₙ↓0 ⇒ Σ(−1)ⁿ⁻¹bₙ converges. Σ|aₙ| convergent ⇒ Σaₙ convergent.' }
  ];
}

function makeBlocks(lesson) {
  const definitions = `Term\tMeaning\n${lesson.definitions.map(([term, meaning]) => `${term}\t${meaning}`).join('\n')}`;
  const topicNote = lesson.subject === 'Mathematics'
    ? 'The Mathematics topic label is an editorial grouping of the listed syllabus text, not an official subheading.'
    : 'The Physics topic label matches the heading in the official syllabus table.';
  const diagram = lesson.topicTitle.includes('Vector Algebra')
    ? [{ type: 'diagram', title: 'Vector addition diagram', text: 'A and B are placed head to tail; the resultant runs from the initial point to the final point.' }]
    : lesson.topicTitle.includes('Curve tracing')
      ? [{ type: 'diagram', title: 'Curve tracing diagram', text: 'A parabola illustrates a horizontal tangent at its vertex; the sketch supports, but does not replace, derivative tests.' }]
      : lesson.topicTitle.includes('Wave motion')
        ? [{ type: 'diagram', title: 'Wave motion diagram', text: 'The marked wavelength λ is the distance between adjacent points in the same phase.' }]
        : [];
  const blocks = [
    { type: 'callout', tone: 'red', title: 'Syllabus scope', text: `This guide follows the checked Semester 1 unit/topic at ${lesson.locator}. ${topicNote} Study explanations and examples are supplementary.` },
    { type: 'heading', text: '1. Introduction' },
    { type: 'text', text: lesson.intro },
    { type: 'heading', text: '2. Learning objectives' },
    { type: 'text', text: lesson.objectives },
    { type: 'heading', text: '3. Detailed theory and syllabus coverage' },
    { type: 'text', text: lesson.theory },
    { type: 'heading', text: '4. Key definitions' },
    { type: 'table', text: definitions },
    { type: 'heading', text: '5. Important formulas' },
    ...lesson.formulas.map(([label, latex]) => ({ type: 'formula', label, latex })),
    { type: 'heading', text: '6. Proof / derivation' },
    { type: 'example', title: 'Step-by-step derivation', text: lesson.derivation },
    { type: 'heading', text: '7. Solved example' },
    { type: 'example', title: 'Worked example', text: lesson.example },
    { type: 'heading', text: '8. Applications' },
    { type: 'text', text: lesson.application },
    ...diagram,
    { type: 'heading', text: '9. Comparison / revision table' },
    { type: 'table', text: lesson.table },
    { type: 'callout', tone: 'red', title: 'Common mistake', text: lesson.mistake },
    { type: 'callout', tone: 'green', title: 'Exam preparation tip', text: lesson.examTip },
    { type: 'heading', text: '10. Short-answer questions' },
    { type: 'text', text: lesson.short },
    { type: 'heading', text: '11. Long-answer questions' },
    { type: 'text', text: lesson.long },
    { type: 'summary', title: 'Topic summary', text: lesson.summary },
    { type: 'summary', title: 'Revision / formula sheet', text: lesson.revision }
  ];
  return blocks;
}

export function seedSemesterOneContent(db, courseId) {
  db.exec('BEGIN IMMEDIATE');
  try {
    const getSubject = db.prepare(`SELECT s.id FROM subjects s JOIN semesters se ON se.id=s.semester_id
      JOIN academic_years y ON y.id=se.year_id WHERE y.course_id=? AND se.name='Semester 1' AND s.name=?`);
    const getPaper = db.prepare(`SELECT p.id,p.source_id FROM syllabus_papers p JOIN syllabus_sources src ON src.id=p.source_id
      WHERE p.subject_id=? AND p.paper_code=? AND p.paper_title=?`);
    const getUnit = db.prepare('SELECT id FROM syllabus_units WHERE paper_id=? AND title=?');
    const insertUnit = db.prepare(`INSERT INTO syllabus_units(paper_id,title,position,coverage_status,source_locator)
      VALUES(?,?,?,'covered',?)`);
    const getSyllabusTopic = db.prepare('SELECT id FROM syllabus_topics WHERE unit_id=? AND title=?');
    const insertSyllabusTopic = db.prepare(`INSERT INTO syllabus_topics(unit_id,title,position,coverage_status,source_locator)
      VALUES(?,?,?,'covered',?)`);
    const getAnchorUnit = db.prepare("SELECT id FROM units WHERE subject_id=? AND name='Semester 1 syllabus notes (system link only)'");
    const insertAnchorUnit = db.prepare("INSERT INTO units(subject_id,name,position) VALUES(?,'Semester 1 syllabus notes (system link only)',0)");
    const getAnchorTopic = db.prepare("SELECT id FROM topics WHERE unit_id=? AND name='Syllabus-linked notes'");
    const insertAnchorTopic = db.prepare("INSERT INTO topics(unit_id,name,position) VALUES(?,'Syllabus-linked notes',0)");
    const getNote = db.prepare('SELECT id,content FROM notes WHERE topic_id=? AND title=?');
    const insertNote = db.prepare(`INSERT INTO notes(topic_id,title,language,content,status,syllabus_status)
      VALUES(?,?,'both',?,'published','verified')`);
    const insertResource = db.prepare(`INSERT INTO syllabus_resources(topic_id,resource_type,label,resource_url)
      SELECT ?,?,?,? WHERE NOT EXISTS(
        SELECT 1 FROM syllabus_resources WHERE topic_id=? AND resource_type=? AND resource_url=?
      )`);
    const getQuestion = db.prepare('SELECT id FROM questions WHERE note_id=? AND prompt=?');
    const insertQuestion = db.prepare(`INSERT INTO questions(subject_id,note_id,prompt,options,answer_index,explanation,difficulty)
      VALUES(?,?,?,?,?,?,?)`);

    for (const lesson of lessons) {
      const subject = getSubject.get(courseId, lesson.subject);
      if (!subject) throw new Error(`Missing Semester 1 subject: ${lesson.subject}`);
      const paper = getPaper.get(subject.id, lesson.paperCode, lesson.paperTitle);
      if (!paper) throw new Error(`Missing verified syllabus paper ${lesson.paperCode} for ${lesson.subject}.`);

      let unit = getUnit.get(paper.id, lesson.unitTitle);
      if (!unit) {
        const unitNumber = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'].indexOf(lesson.unitTitle.replace('Unit ', '')) + 1;
        if (unitNumber < 1) throw new Error(`Invalid Semester 1 unit label: ${lesson.unitTitle}`);
        const result = insertUnit.run(paper.id, lesson.unitTitle, unitNumber, lesson.locator);
        unit = { id: result.lastInsertRowid };
      }
      let topic = getSyllabusTopic.get(unit.id, lesson.topicTitle);
      if (!topic) {
        const sourceLocator = lesson.subject === 'Mathematics'
          ? `${lesson.locator}; descriptive grouping, not an official subheading`
          : lesson.locator;
        const result = insertSyllabusTopic.run(unit.id, lesson.topicTitle, 1, sourceLocator);
        topic = { id: result.lastInsertRowid };
      }

      let anchorUnit = getAnchorUnit.get(subject.id);
      if (!anchorUnit) {
        const result = insertAnchorUnit.run(subject.id);
        anchorUnit = { id: result.lastInsertRowid };
      }
      let anchorTopic = getAnchorTopic.get(anchorUnit.id);
      if (!anchorTopic) {
        const result = insertAnchorTopic.run(anchorUnit.id);
        anchorTopic = { id: result.lastInsertRowid };
      }

      const title = `${lesson.unitTitle}: ${lesson.topicTitle}`;
      let note = getNote.get(anchorTopic.id, title);
      if (!note) {
        const result = insertNote.run(anchorTopic.id, title, JSON.stringify(makeBlocks(lesson)));
        note = { id: result.lastInsertRowid, content: JSON.stringify(makeBlocks(lesson)) };
      }
      if (lesson.subject === 'Mathematics' && lesson.unitTitle === 'Unit I') {
        const supplement = sequenceSeriesSupplement();
        const marker = supplement[0].text;
        const existingBlocks = JSON.parse(note.content);
        if (!existingBlocks.some((block) => block.type === 'heading' && block.text === marker)) {
          db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?')
            .run(JSON.stringify([...existingBlocks, ...supplement]), note.id);
        } else {
          const previousPrompt = 'If (a_n) is increasing and bounded above, then it: / यदि (a_n) वर्धमान और ऊपर से परिबद्ध है, तो:';
          const revisedQuestion = sequenceSeriesQuestions[1];
          const revisedExamples = new Map(supplement
            .filter((block) => block.type === 'example')
            .map((block) => [block.title, block]));
          const previousExampleText = new Map([
            ['Solved example 5 — integral comparison / समाकल तुलना',
              'For f(x)=x⁻², f is positive, continuous, and decreasing, and ∫₁∞x⁻²dx=[−1/x]₁∞=1. Hence Σ1/n² converges. For f(x)=1/x, ∫₁∞dx/x diverges, so the harmonic series diverges. The comparison and integral hypotheses matter; state them before applying the test. / x⁻² का समाकल सीमित (1) है, इसलिए Σ1/n² अभिसारी है; 1/x का समाकल अपरिमित है, इसलिए harmonic श्रेणी अपसारी है।'],
            ['Solved example 6 — choose the test / उचित परीक्षण चुनें',
              '(i) For aₙ=n/2ⁿ, |aₙ₊₁/aₙ|=(n+1)/(2n)→1/2<1: convergence. (ii) For aₙ=(3/5)ⁿ, ⁿ√aₙ=3/5<1: convergence. (iii) For aₙ=1/nᵖ, Raabe’s limit is n[(1+1/n)ᵖ−1]→p, giving convergence for p>1 and divergence for p<1 (p=1 is inconclusive here). (iv) For aₙ=1/[n(log n)ᵖ], the Bertrand quantity tends to p, so p>1 converges and p<1 diverges. / हर पद के रूप के अनुसार परीक्षण चुनें; सीमा मान की जाँच करके निष्कर्ष लिखें।']
          ]);
          let revised = false;
          const updatedBlocks = existingBlocks.map((block) => {
            if (block.type === 'mcq' && block.title === 'Question 2 / प्रश्न 2' && block.text === previousPrompt) {
              revised = true;
              return {
                ...block,
                text: revisedQuestion.prompt,
                options: revisedQuestion.options,
                answer: revisedQuestion.options[revisedQuestion.answer],
                explanation: revisedQuestion.explanation
              };
            }
            if (block.type === 'example' && revisedExamples.has(block.title) &&
              block.text === previousExampleText.get(block.title)) {
              revised = true;
              return { ...block, text: revisedExamples.get(block.title).text };
            }
            return block;
          });
          if (revised) {
            db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?')
              .run(JSON.stringify(updatedBlocks), note.id);
          }
        }
      }
      if (lesson.subject === 'Mathematics' && lesson.unitTitle === 'Unit II') {
        const supplement = limitsContinuitySupplement();
        const marker = supplement[0].text;
        const existingBlocks = JSON.parse(note.content);
        if (!existingBlocks.some((block) => block.type === 'heading' && block.text === marker)) {
          db.prepare('UPDATE notes SET content=?,updated_at=CURRENT_TIMESTAMP WHERE id=?')
            .run(JSON.stringify([...existingBlocks, ...supplement]), note.id);
        }
      }
      const hasNotePractice = lesson.subject === 'Mathematics' &&
        ['Unit I', 'Unit II'].includes(lesson.unitTitle);
      const practiceUrl = hasNotePractice
        ? `/practice?subjectId=${subject.id}&noteId=${note.id}`
        : `/practice?subjectId=${subject.id}`;
      if (hasNotePractice) {
        db.prepare(`UPDATE syllabus_resources SET resource_url=?
          WHERE topic_id=? AND resource_type='mcq' AND label=? AND resource_url=?`)
          .run(practiceUrl, topic.id, `Practice MCQs: ${lesson.topicTitle}`, `/practice?subjectId=${subject.id}`);
      }
      for (const [resourceType, label, url] of [
        ['notes', `Study notes: ${lesson.topicTitle}`, `/notes/${note.id}`],
        ['mcq', `Practice MCQs: ${lesson.topicTitle}`, practiceUrl]
      ]) {
        insertResource.run(topic.id, resourceType, label, url, topic.id, resourceType, url);
      }
      const questions = lesson.subject === 'Mathematics' && lesson.unitTitle === 'Unit I'
        ? [...lesson.questions, ...sequenceSeriesQuestions]
        : lesson.subject === 'Mathematics' && lesson.unitTitle === 'Unit II'
          ? [...lesson.questions, ...limitsContinuityQuestions]
          : lesson.questions;
      if (lesson.subject === 'Mathematics' && lesson.unitTitle === 'Unit I') {
        const previousPrompt = 'If (a_n) is increasing and bounded above, then it: / यदि (a_n) वर्धमान और ऊपर से परिबद्ध है, तो:';
        const revisedQuestion = sequenceSeriesQuestions[1];
        db.prepare(`UPDATE questions SET prompt=?,options=?,answer_index=?,explanation=?
          WHERE note_id=? AND prompt=?`)
          .run(revisedQuestion.prompt, JSON.stringify(revisedQuestion.options), revisedQuestion.answer,
            revisedQuestion.explanation, note.id, previousPrompt);
      }
      for (const question of questions) {
        if (getQuestion.get(note.id, question.prompt)) continue;
        insertQuestion.run(subject.id, note.id, question.prompt, JSON.stringify(question.options),
          question.answer, question.explanation, 'medium');
      }
    }

    db.exec('COMMIT');
  } catch (error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export const semesterOneLessonCount = lessons.length;
