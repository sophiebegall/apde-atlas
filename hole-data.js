// The rabbit hole: a deep dive, not a revision list. [id, parentId, hook] — the hook is the
// question that makes you want to open the door. ids are cards in data.js, except `extra` below.
(function () {
  const R = String.raw;
  const tree = [
    ['root', null, 'Two equations. One describes a world that has stopped changing; the other describes how a disturbance travels. Almost everything else follows from that difference.'],

    // ───────── Laplace / Poisson
    ['laplace', 'root', 'What does a world in equilibrium look like?'],
    ['harmonic', 'laplace', 'Soap films, steady temperatures, electric potentials — all the same equation. What are these functions?'],
    ['meanvalue', 'harmonic', 'One property turns out to be the whole story: every value is the average of its neighbours.'],
    ['maxprinciple', 'meanvalue', 'Then nothing can stick out. Why a harmonic function has no peaks.'],
    ['uniqueness', 'maxprinciple', 'And why the edge of the room determines everything inside it.'],
    ['energy-laplace', 'uniqueness', 'A completely different proof of the same thing — by energy.'],
    ['dirichlet-principle', 'energy-laplace', 'Minimise that energy and you get the solution. Riemann thought this was obvious. It wasn’t.'],
    ['random-walk', 'meanvalue', 'A random walker, wandering until it hits a wall. Its expected payoff is harmonic.'],
    ['smoothness', 'meanvalue', 'Two derivatives were assumed. Infinitely many come out. And on all of space, nothing but constants.'],
    ['complex', 'harmonic', 'In the plane, this is complex analysis wearing a different hat.'],
    ['where-from', 'harmonic', 'Who first wrote it down, and why it keeps reappearing.'],

    ['radial', 'laplace', 'Start with the simplest case: what if it only depends on the distance?'],
    ['fundamental', 'radial', 'The field of a single point source. Everything else is built from copies of it.'],
    ['poisson-eq', 'fundamental', 'Now add sources everywhere: Δu = f.'],
    ['green', 'fundamental', 'A point source in a room with walls. Green worked this out in a mill in Nottingham.'],
    ['images', 'green', 'For a flat wall you can guess the answer: put a mirror charge behind it.'],

    ['sep-polar', 'laplace', 'How do you actually find a solution? Let the shape of the domain choose the basis.'],
    ['origin-test', 'sep-polar', 'A disk and an annulus look similar and behave differently. One question separates them.'],
    ['annulus', 'origin-test', 'With a hole in the middle, a logarithm survives. What is it doing there?'],
    ['back-to-cartesian', 'annulus', 'Translate the answer back to x and y — and see what the basis really was.'],
    ['poisson-formula', 'origin-test', 'On a disk the infinite series collapses into one integral.'],
    ['sep-rect', 'sep-polar', 'In a box: oscillation across, growth along. Why detail on the wall fades so fast.'],
    ['basis-choice', 'sep-rect', 'Sines or cosines? The boundary decides, not the equation.'],

    // ───────── Wave
    ['wave', 'root', 'Now let something move. How does a disturbance travel?'],
    ['string-story', 'wave', 'An argument about a plucked string that ran for a century and built modern analysis.'],
    ['heat-vs-wave', 'string-story', 'One extra time derivative. Why waves remember and heat forgets.'],
    ['factorisation', 'wave', 'The whole chapter is one line of algebra: the operator factors.'],
    ['dalembert', 'factorisation', 'Half the shape runs left, half runs right. One of the few PDEs with a complete formula.'],
    ['domain-dependence', 'dalembert', 'Nothing reaches you faster than c. Causality, built into the equation.'],
    ['regions', 'domain-dependence', 'With a jump in the data, the picture is the answer.'],
    ['profile', 'regions', 'And what does the string look like at one fixed instant?'],
    ['huygens', 'domain-dependence', 'Why sound stops when it stops — and ripples on a pond don’t.'],
    ['parallelogram', 'dalembert', 'Four points on characteristics, one identity, no computation.'],
    ['forced', 'dalembert', 'Keep pushing: a source term, handled as a stream of tiny kicks.'],
    ['reflection', 'wave', 'Put a wall in the way. Why a pulse comes back upside down.'],
    ['lift', 'reflection', 'And if the wall itself is moving?'],
    ['quarter-plane', 'reflection', 'The echo, drawn: characteristics and their mirror images.'],
    ['interval', 'wave', 'Two walls: only certain wavelengths fit. This is where music comes from.'],
    ['neumann-wave', 'interval', 'Let the ends go free and the whole string drifts. Where does that come from?'],
    ['energy-wave', 'interval', 'Nothing decays. The energy just sloshes.'],
  ];

  const extra = {
    root: { title: 'Equilibrium and propagation', type: 'topic', chapter: '5',
      intuition: R`<p>Part II is two equations that could hardly be more different, and the contrast is the best way to understand either.</p><p><strong>Laplace's equation</strong> \(\Delta u=0\) has no time in it at all. It describes what is left when everything has settled: a stretched soap film, a steady temperature, an electrostatic field in empty space. Its solutions turn out to be astonishingly rigid — infinitely smooth, with no interior peaks, and completely determined by the values on the boundary.</p><p><strong>The wave equation</strong> \(u_{tt}=c^2\Delta u\) is the opposite. Nothing decays, nothing is forgotten, a corner stays a corner, and information travels at a strict finite speed. It was the first PDE ever written down, and the argument about how to solve it — travelling waves or standing waves? — produced Fourier series, the modern definition of a function, and a good deal of 19th-century analysis.</p><p>Two doors below. Either is a fine place to start.</p>` },
    laplace: { title: 'Laplace & Poisson', type: 'topic', chapter: '5',
      intuition: R`<p>\(\Delta u=0\) is what "nothing is happening any more" looks like, and \(-\Delta u=f\) is the same with sources added. Let the heat equation run until it stops changing and this is what remains; the same equation governs gravity outside matter, electrostatics, steady flow, and the shape of a soap film.</p><p>Three threads run through this half:</p><ul><li><strong>What these functions are</strong> — the mean-value property and everything it forces: no peaks, infinite smoothness, uniqueness, a connection to random walks and to complex analysis.</li><li><strong>Point sources</strong> — the fundamental solution, Poisson's equation, Green's function and the method of images.</li><li><strong>Finding solutions</strong> — separation of variables, where the symmetry of the domain picks the basis.</li></ul>` },
    wave: { title: 'The wave equation', type: 'topic', chapter: '6',
      intuition: R`<p>\(u_{tt}-c^2u_{xx}=0\) factors into two transport operators, so a solution is simply a shape running right plus a shape running left. From that single algebraic fact come characteristics, finite propagation speed, domains of dependence, reflection at a wall, and the standing waves of a string with two ends.</p><p>The physical readings are unusually direct: the phase flip of a pulse reflecting off a fixed end, the overtones of a guitar string, why a sharp sound in three dimensions arrives and then stops while ripples on a pond linger.</p>` },
  };

  const cardHome = {};

  // Words in the text that become links to another room (first mention per page).
  const terms = {
    'harmonic functions': 'harmonic', 'harmonic function': 'harmonic', 'harmonic': 'harmonic',
    'mean-value property': 'meanvalue', 'mean value property': 'meanvalue', 'mean-value': 'meanvalue',
    'maximum principle': 'maxprinciple',
    'Dirichlet energy': 'dirichlet-principle', "Dirichlet's principle": 'dirichlet-principle', 'Dirichlet principle': 'dirichlet-principle',
    'energy method': 'energy-laplace', 'energy argument': 'energy-laplace',
    'uniqueness': 'uniqueness',
    'Liouville': 'smoothness', 
    'Brownian motion': 'random-walk', 'random walk': 'random-walk', 'random walker': 'random-walk', 'martingale': 'random-walk',
    'holomorphic': 'complex', 'Cauchy–Riemann': 'complex', 'complex analysis': 'complex',
    'fundamental solution': 'fundamental', 'point source': 'fundamental', 'point charge': 'fundamental',
    'radial': 'radial', 'radially symmetric': 'radial',
    "Green's function": 'green', 'Green’s function': 'green', 'representation formula': 'green',
    'method of images': 'images', 'mirror charge': 'images',
    "Poisson's equation": 'poisson-eq', 'Poisson equation': 'poisson-eq',
    "Poisson's formula": 'poisson-formula', 'Poisson kernel': 'poisson-formula', 'harmonic measure': 'poisson-formula',
    'separation of variables': 'sep-polar', 'eigenfunctions': 'sep-polar', 'polar coordinates': 'sep-polar',
    'annulus': 'annulus',
    'Fourier series': 'string-story', 'Fourier': 'string-story',
    'heat equation': 'heat-vs-wave',
    "d'Alembert": 'dalembert', 'd’Alembert': 'dalembert',
    'characteristics': 'domain-dependence', 'domain of dependence': 'domain-dependence', 'finite speed': 'domain-dependence',
    'Huygens': 'huygens',
    'parallelogram law': 'parallelogram',
    'Duhamel': 'forced',
    'reflection': 'reflection', 'odd extension': 'reflection', 'even extension': 'reflection', 'echo': 'reflection',
    'standing waves': 'interval', 'standing wave': 'interval', 'harmonics': 'interval', 'overtones': 'interval',
    'conserved energy': 'energy-wave',
  };

  window.CT_HOLE_DATA = { tree: tree.map(([id, parent, hook]) => ({ id, parent, hook })), extra, cardHome, terms };
})();
