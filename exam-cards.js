(() => {
  const R = String.raw;
  const questions = [
    ['Fundamental solution', 'Construct the fundamental solution of the Laplacian. How does it solve Poisson’s equation?', R`Away from the origin a radial harmonic function satisfies \((r^{n-1}u')'=0\). For \(-\Delta\Gamma=\delta_0\), normalize by \(-|\partial B_r|\Gamma'(r)=1\). Writing \(s_n=|\partial B_1|\), integration gives \(\Gamma=-\log r/(2\pi)\) in dimension two and \(\Gamma=r^{2-n}/[(n-2)s_n]\) in higher dimensions, up to an additive constant. Integration by parts outside a shrinking ball gives the point mass at zero. Thus for smooth compactly supported \(f\), \(-\Delta(\Gamma*f)=f\).`],
    ['Mean value properties', 'Prove the sphere and ball mean value properties. Which consequences follow?', R`For harmonic \(u\), differentiate the spherical average \(M(r)\) using unit-sphere coordinates. The divergence theorem gives \(M'(r)=|\partial B_r|^{-1}\int_{B_r}\Delta u=0\), so \(M(r)=u(x)\) by continuity at the center. Integrate the sphere identity in radius with weight \(|\partial B_r|\) to get the ball identity. At an interior maximum the average equals the maximum, so continuity forces equality throughout a surrounding ball. The maximum set is then both open and closed in a connected domain. Applying this principle to a difference and its negative gives Dirichlet uniqueness on a bounded domain for solutions continuous up to the boundary.`],
    ['Green function on a ball', 'Derive the Dirichlet Green function for a ball.', R`For \(B_R(0)\) and pole \(0\ne y\in B_R\), put \(y^*=R^2y/|y|^2\). At \(|x|=R\), squaring distances gives \(|x-y^*|=(R/|y|)|x-y|\). For \(n\ge3\), subtract the harmonic image term: \[G(x,y)=\Gamma(x-y)-(R/|y|)^{n-2}\Gamma(x-y^*).\] In two dimensions the logarithmic formula is \(G=(2\pi)^{-1}\log[|y||x-y^*|/(R|x-y|)]\). The image pole lies outside the ball, so only the original unit source remains; the boundary identity gives zero trace. For a centered pole use \(G(x,0)=\Gamma(x)-\Gamma(R)\), writing \(\Gamma\) radially.`],
    ['Deriving the wave equation', 'Derive the one-dimensional wave equation from a vibrating string.', R`Let \(u(x,t)\) be small transverse displacement, \(\rho\) the constant mass per unit length and \(T\) the constant equilibrium tension. At small slopes the vertical tension component is approximately \(Tu_x\). On \([a,b]\), Newton’s law gives \(\int_a^b\rho u_{tt}\,dx=T[u_x(b,t)-u_x(a,t)]\) without external force. Because the interval is arbitrary, \(\rho u_{tt}=Tu_{xx}\), so \(c=\sqrt{T/\rho}\).`],
    ['Infinite string and initial data', 'Prove the general solution on the line. How do the initial displacement and velocity determine it?', R`Set \(\xi=x-ct,\ \eta=x+ct\). The wave operator becomes \(-4c^2\partial_{\xi\eta}\), so integrating yields \(u=F(\xi)+H(\eta)\). For initial displacement \(f\) and velocity \(g\), one has \(F+H=f\) and \(c(H'-F')=g\). Integrating and substituting gives \[u(x,t)=\tfrac12[f(x-ct)+f(x+ct)]+\tfrac1{2c}\int_{x-ct}^{x+ct}g(s)\,ds.\]`],
    ['Uniqueness on an interval', 'Prove uniqueness for the wave initial-boundary value problem on (0, ℓ).', R`Subtract two classical solutions with matching forcing, initial data and prescribed endpoint values. Their difference \(w\) solves the homogeneous equation with zero data. Multiply by \(w_t\) and integrate by parts: \[E=\tfrac12\int_0^\ell(w_t^2+c^2w_x^2)\,dx,\qquad E'=c^2[w_tw_x]_0^\ell=0.\] Fixed endpoint differences give \(w_t=0\) there (matching Neumann data instead give \(w_x=0\)). Since \(E(0)=0\), both derivatives vanish throughout. The zero initial displacement fixes the remaining constant.`]
  ];
  const section = document.querySelector('#cards-view');
  const topic = section.querySelector('select');
  const face = section.querySelector('article');
  const exam = questions.map(([title, prompt, answer], i) => ({title, prompt, answer, id: 'Q' + (i+1)}));
  const all = exam.concat(window.RFA_DATA.nodes.map(n => ({id:n.id, title:n.title, prompt:'Recall the main statement or explanation.', answer:n.precise || n.intuition})));
  exam.forEach(c => topic.add(new Option(c.id + ' · ' + c.title, c.id)));
  let index = 0;
  let revealed = false;
  function render() {
    const deck = topic.value === 'all' ? all : topic.value === 'exam' ? exam : exam.filter(c => c.id === topic.value);
    const card = deck[index];
    face.querySelector('small').textContent = card.id + ' · ' + (index+1) + ' / ' + deck.length;
    face.querySelector('h2').textContent = card.title;
    face.querySelector('p').textContent = card.prompt;
    const answer = face.querySelector('.card-answer');
    answer.hidden = !revealed;
    answer.innerHTML = revealed ? card.answer : '';
    if (revealed) window.renderMathInElement(answer);
    const flip = face.querySelector('button');
    flip.textContent = revealed ? 'Hide answer' : 'Reveal answer';
    flip.setAttribute('aria-expanded', String(revealed));
    section.querySelector('.prev').disabled = index === 0;
    section.querySelector('.next').disabled = index === deck.length-1;
  }
  function move(delta) { index += delta; revealed = false; render(); }
  topic.onchange = () => { index = 0; move(0); };
  section.querySelector('.prev').onclick = () => move(-1);
  section.querySelector('.next').onclick = () => move(1);
  face.querySelector('button').onclick = () => { revealed = !revealed; render(); };
  render();
})();
