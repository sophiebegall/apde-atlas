/* Method Arena: one encounter per type of question the Part II papers actually ask.
   Problems are the real exam statements (source named in the title line); the point of the
   round is the FIRST MOVE, not the full computation. `node` = rabbit-hole room to open after. */
window.CT_BATTLE = (() => {
  const encounter = (board, node, name, problem, move, decoys, hint, firstStep, why, solution) =>
    ({ board, node, name, problem, move, decoys, hint, firstStep, why, solution });

  return [
    // ─────────────────────────────── Laplace / Poisson
    encounter('laplace', 'radial', 'Radial Oracle', [
      'Dec-25 midterm Q1 · 3 + 1 points.',
      '(a) Find all radially symmetric solutions of Laplace\'s equation in $\\mathbb R^n$, $n\\ge2$.',
      '(b) Write the fundamental solution $\\Gamma$ for $n=2$ and the PDE it solves in Cartesian coordinates.'
    ],
      'Reduce to an ODE in r', ['Separate in polar coordinates', 'Use the mean-value property', 'Expand the data in a Fourier series'],
      'A radial function has one variable, and the unknown $v$ itself never appears in the equation.',
      'Write $u(x)=v(r)$ and compute $\\Delta u=v\'\'+\\frac{n-1}{r}v\'$; then treat it as a first-order ODE for $v\'$.',
      'Laplace\'s equation on a radial profile collapses to an ODE whose $v$-term is absent, so one integration gives $v\'$ and a second gives $v$.',
      '$v\'=a\\,r^{1-n}$, so $v=b\\log r+c$ for $n=2$ and $v=b\\,r^{2-n}+c$ for $n\\ge3$. Normalising: $\\Gamma=-\\frac{1}{2\\pi}\\log|x|$ ($n=2$), $\\Gamma=\\frac{1}{4\\pi|x|}$ ($n=3$). In Cartesian coordinates $\\Gamma=-\\frac{1}{4\\pi}\\log(x^2+y^2)$ with $\\Gamma_{xx}+\\Gamma_{yy}=0$ away from the origin, and $-\\Delta\\Gamma=\\delta_0$ in the sense of distributions.'),

    encounter('laplace', 'uniqueness', 'Boundary Twin', [
      'Jan-26 Q1(a) · 2 points. (Same part appears on Mock 0.)',
      'For $\\Delta u=0$ on the annulus $D=\\{1\\lt\\|(x,y)\\|\\lt2\\}$ with $u=2x-y$ on the inner circle and $u=3$ on the outer circle, discuss the uniqueness of solutions.'
    ],
      'Difference + maximum principle', ['Compute the solution and compare', 'Fourier uniqueness of the coefficients', 'Liouville\'s theorem'],
      'You never need the solution itself. Linearity gives you a problem with zero data.',
      'Set $w=u_1-u_2$: harmonic in $D$, $w=0$ on $\\partial D$. Apply the weak maximum principle to $w$ and to $-w$.',
      'A harmonic function on a bounded domain attains its max and min on the boundary, so zero boundary data squeezes it to zero.',
      '$\\max_{\\overline D}w=\\max_{\\partial D}w=0$ and $\\min_{\\overline D}w=0$, so $w\\equiv0$. State the hypotheses: $D$ bounded, $u\\in C^2(D)\\cap C(\\overline D)$. The energy argument $\\int_D|\\nabla w|^2=-\\int_D w\\Delta w=0$ scores equally.'),

    encounter('laplace', 'basis-choice', 'Cosine Gate', [
      'Dec-25 midterm Q2 · 4 points.',
      '$u_{xx}+u_{yy}=0$ on $0\\lt x\\lt1$, $0\\lt y\\lt2$, with $u(x,0)=\\cos(2\\pi x)$, $u(x,2)=\\cos(6\\pi x)$ and $u_x(0,y)=u_x(1,y)=0$.',
      'Find the solution by separation of variables.'
    ],
      'Let the homogeneous sides pick the basis', ['Separate in polar coordinates', 'Expand both data functions in sines', 'Use the Poisson kernel'],
      'Two sides carry zero data. Which condition is it there, and what eigenfunctions does it allow?',
      'Homogeneous Neumann in $x$ gives $X_n=\\cos(n\\pi x)$, $n\\ge0$; the data then force only $n=2$ and $n=6$, and $Y$ solves $Y\'\'=(n\\pi)^2Y$.',
      'The sides with zero data define the eigenvalue problem; the remaining pair only fixes coefficients. Neumann in $x$ means cosines, so no sine ever appears.',
      '$u=\\frac{\\sinh(2\\pi(2-y))}{\\sinh 4\\pi}\\cos(2\\pi x)+\\frac{\\sinh(6\\pi y)}{\\sinh 12\\pi}\\cos(6\\pi x)$. Checked: harmonic, $u_x=0$ on both vertical sides, and both horizontal data lines are reproduced. Note the $n=0$ mode is allowed in general but absent here, since both data have zero mean.'),

    encounter('laplace', 'annulus', 'Annulus Ring', [
      'Jan-26 Q1(b) · 6 points. (Mock 0 Q1 is the same geometry.)',
      '$\\Delta u=0$ on $1\\lt r\\lt2$, $u=2x-y$ on $r=1$, $u=3$ on $r=2$.',
      'Solve by separation of variables in polar coordinates and give $u(x,y)$.'
    ],
      'Keep every radial solution, fit two circles', ['Drop the singular radial solutions', 'Use Poisson\'s formula for the disk', 'Reflect the source across each circle'],
      'Is the origin inside this domain? That decides which radial solutions you are allowed to keep.',
      'Write $v=A_0+B_0\\log r+\\sum_{n\\ge1}(A_nr^n+B_nr^{-n})(\\cdot\\cos n\\theta+\\cdot\\sin n\\theta)$, convert the data to $\\theta$, and solve a $2\\times2$ system per mode.',
      'On an annulus nothing is singular inside, so $r^{-n}$ and $\\log r$ survive — and the two circles give exactly the two equations per mode needed to fix both coefficients.',
      'With $2x-y=2\\cos\\theta-\\sin\\theta$ on $r=1$: the $n=0$ mode gives $A_0=0$, $B_0=3/\\log2$; the cosine mode $-\\frac23r+\\frac{8}{3r}$; the sine mode $\\frac13r-\\frac{4}{3r}$. In Cartesian coordinates $u=\\frac{3}{2\\log2}\\log(x^2+y^2)-\\frac23x+\\frac83\\frac{x}{x^2+y^2}+\\frac13y-\\frac43\\frac{y}{x^2+y^2}$. Checked: harmonic, both circles reproduced.'),

    encounter('laplace', 'origin-test', 'Disk Warden', [
      'Tutoring 26 Nov, pp. 1–6 (worked there).',
      '$\\Delta u=0$ on the disk $r\\lt R$ with $u=g(\\theta)$ on $r=R$.',
      'Which part of the general polar solution survives, and why?'
    ],
      'Boundedness at the origin kills the singular modes', ['Periodicity kills the singular modes', 'The boundary condition kills the singular modes', 'Nothing is killed: fit both coefficients'],
      'Look at $r^{-n}$ and $\\log r$ as $r\\to0$. Is the origin a point of your domain?',
      'Require $f$ to be defined at $r=0$: set the coefficients of $r^{-n}$ and $\\log r$ to zero, leaving $u=A_0+\\sum_{n\\ge1}r^n(A_n\\cos n\\theta+B_n\\sin n\\theta)$.',
      'The singular solutions are excluded only when the singular point lies in the domain — that single question separates the disk from the annulus.',
      'One circle then fixes everything: $A_0=a_0/2$, $A_n=a_n/R^n$, $B_n=b_n/R^n$, i.e. $u(\\rho,\\theta)=\\frac{a_0}{2}+\\sum_{n\\ge1}(\\rho/R)^n(a_n\\cos n\\theta+b_n\\sin n\\theta)$. At the centre only $a_0/2$ remains: the mean-value property.'),

    encounter('laplace', 'images', 'Mirror Well', [
      'Mock 1 Q2 · 2 + 1 + 3 points.',
      '(a) Define the Green\'s function $G(x,y;x_0,y_0)$ for the Laplace equation on an open bounded $\\Omega\\subset\\mathbb R^2$. (b) Write the representation formula for $-\\Delta u=f$, $u=0$ on $\\partial\\Omega$.',
      '(c) Determine $G$ for $\\Omega=\\{(x,y):x\\lt0\\}$.'
    ],
      'Place an image source at the mirror point', ['Separate variables on the half-plane', 'Expand $f$ in a Fourier series', 'Use the mean-value property'],
      'You need a harmonic correction that equals $\\Gamma$ exactly on the line $x=0$. Where can you put a second source without touching the inside?',
      'Reflect $(x_0,y_0)$ in the line $x=0$ to $(-x_0,y_0)$ and subtract: $G=\\Gamma(\\cdot-x_0)-\\Gamma(\\cdot-\\tilde x_0)$.',
      'Every point of the mirror line is equidistant from the source and its image, so the two cancel there; the image lies outside $\\Omega$, so it adds no singularity inside.',
      '$G=-\\frac{1}{2\\pi}\\log\\frac{\\sqrt{(x-x_0)^2+(y-y_0)^2}}{\\sqrt{(x+x_0)^2+(y-y_0)^2}}$, zero on $x=0$ and harmonic in $\\Omega$ away from the source; $u(x)=\\int_\\Omega G(x,y)f(y)\\,dy$, with the extra term $-\\int_{\\partial\\Omega}g\\,\\partial_\\nu G$ when the boundary data are not zero. Note the domain is $x\\lt0$: reflect in $x$, not in $y$.'),

    encounter('laplace', 'poisson-eq', 'Source Mode', [
      'Tutoring 26 Nov, pp. 15–16 — set up but left unfinished.',
      '$\\Delta u=4x$ on the disk $r\\lt R$, with given data on $r=R$.',
      'What is the first move?'
    ],
      'Write the source in the angular basis', ['Use the Green\'s function of the disk', 'Reflect the source across the circle', 'Average the data over the boundary'],
      '$4x=4r\\cos\\theta$. Which angular modes does that contain?',
      'Only the $n=1$ cosine mode is forced, so try $u=\\phi(r)\\cos\\theta$ and solve $\\phi\'\'+\\frac1r\\phi\'-\\frac1{r^2}\\phi=4r$.',
      'Exactly the eigenfunction-expansion idea from the Part I heat problems with a source: one ODE per mode, and a source can only excite the modes it contains.',
      'A particular solution is $\\phi_p=\\frac12r^3$ (check: $3r+\\frac32r-\\frac12r=4r$). Add the homogeneous $n=1$ part $Ar+B/r$, drop $B/r$ for boundedness at the origin, and fit the boundary data; other modes of the data are handled by the ordinary harmonic series.'),

    // ─────────────────────────────── Wave equation
    encounter('wave', 'dalembert', 'Factor Serpent', [
      'Jan-26 Q2(a) · 3 points. (Mock 0 Q3 asks the same for 3 points.)',
      'Derive d\'Alembert\'s formula for $u_{tt}-c^2u_{xx}=0$ with general data at $t=0$, and show that the parallelogram law holds.'
    ],
      'Factorise into two transport equations', ['Separate variables and sum the modes', 'Fourier transform in $x$', 'Integrate over the backward triangle'],
      'The operator factors. What equation does $v=u_t+cu_x$ satisfy?',
      'From $(\\partial_t-c\\partial_x)(\\partial_t+c\\partial_x)u=0$: $v=u_t+cu_x$ solves $v_t-cv_x=0$, so $v=\\psi(x+ct)$; then solve $u_t+cu_x=\\psi(x+ct)$ by characteristics.',
      'Each factor is a transport equation you already know, so the wave equation needs no new machinery — only the two transport steps and the initial data.',
      'Changing variables $y=x-ct+2cs$ gives $u=\\varphi(x-ct)+\\frac{1}{2c}\\int_{x-ct}^{x+ct}\\psi$, and the data force $\\varphi=g$, $\\psi=h+cg\'$, hence $u=\\frac12(g(x-ct)+g(x+ct))+\\frac{1}{2c}\\int_{x-ct}^{x+ct}h$. Writing $u=F(x+ct)+G(x-ct)$, opposite vertices of a characteristic parallelogram use the same four arguments, so $u(A)+u(C)=u(B)+u(D)$.'),

    encounter('wave', 'forced', 'Triangle Wraith', [
      'Jan-26 Q2(b),(c) · 3 + 2 points.',
      '$u_{tt}-4u_{xx}=b(x,t)$, $x\\in\\mathbb R$, $t\\gt0$, with $u(x,0)=3x^2-1$ and $u_t(x,0)=2$.',
      'Solve for $b=0$ (is the solution even or odd — why?), then for $b(x,t)=x^2+t$.'
    ],
      'd\'Alembert plus the forcing triangle', ['Separation of variables with a source', 'Reflect the data oddly', 'Expand $b$ in standing waves'],
      'Read $c$ off the equation first: $c^2=4$. The source is handled by superposing waves started at each instant $s$.',
      'Compute the homogeneous part by d\'Alembert with $c=2$, then add $u_p=\\frac{1}{2c}\\int_0^t\\int_{x-c(t-s)}^{x+c(t-s)}b(y,s)\\,dy\\,ds$.',
      'Duhamel: each slice of forcing starts a new wave with zero displacement and velocity $b\\,ds$, and only data inside the backward characteristic triangle can reach $(x,t)$.',
      'Homogeneous: $u=3x^2+12t^2+2t-1$, even in $x$ because $g$ is even and $h$ is constant (the formula is symmetric under $x\\mapsto-x$). Forced: $u_p=\\frac{t^2x^2}{2}+\\frac{t^4}{3}+\\frac{t^3}{6}$, so $u=3x^2+12t^2+2t-1+\\frac{t^2x^2}{2}+\\frac{t^4}{3}+\\frac{t^3}{6}$. Verified: it solves the PDE and both initial conditions.'),

    encounter('wave', 'regions', 'Region Weaver', [
      'Mock 0 Q2 · 3 + 2 points.',
      '$u_{tt}-u_{xx}=0$ on $\\mathbb R$, $u_t(x,0)=\\cos x$, and $u(x,0)=g(x)$ with $g=20$ for $x\\le-1$, $g=10$ for $-1\\lt x\\le1$, $g=0$ for $x\\gt1$.',
      '(a) Draw the needed characteristic lines and give $u$ in each region. (b) Then write $u(\\cdot,t)$ as a function of $x$ for fixed $t\\gt0$.'
    ],
      'Draw the characteristics through the break points', ['Reflect the data oddly about $x=0$', 'Expand $g$ in a Fourier series', 'Smooth $g$ and use Duhamel'],
      'The jumps sit at $x=\\pm1$. Which lines through them carry those jumps into the upper half-plane?',
      'Draw $x\\pm t=\\pm1$ (four lines), then evaluate $\\frac12(g(x-t)+g(x+t))$ branch by branch; the velocity term integrates once and for all.',
      'The formula only ever evaluates $g$ at $x\\pm ct$, so the lines through the break points are exactly where the formula changes branch.',
      '$\\frac{1}{2}\\int_{x-t}^{x+t}\\cos y\\,dy=\\cos x\\sin t$ everywhere, so $u=\\frac12(g(x-t)+g(x+t))+\\cos x\\sin t$, and the averaged term takes the values $20,15,10,5,0$ in the regions cut out by $x\\pm t=\\pm1$. For part (b) fix $t$ and read the horizontal slice: break points at $x=\\pm1\\pm t$, each original jump split into two half-height steps moving apart at speed 1.'),

    encounter('wave', 'lift', 'Wall Phantom', [
      'Dec-25 midterm Q3 · 3 + 1 + 3 + 1 points (8 of 16 on that paper).',
      '$u_{tt}-u_{xx}=0$ for $x\\gt0$, $t\\gt0$, with $u_t(x,0)=1$, $u(0,t)=t$, and $u(x,0)=g(x)$ where $g=0$ for $0\\lt x\\lt1$ and $g=2$ for $x\\ge1$.',
      'Find $U(t)$ such that $v=u-U(t)$ has $v(0,t)=0$, state the problem for $v$, solve it, and give $u$ in the quarter plane.'
    ],
      'Lift the boundary data, then reflect oddly', ['Reflect oddly straight away', 'Reflect evenly, then lift', 'Separate variables on $x\\gt0$'],
      'Reflection produces a solution that vanishes at $x=0$. Your wall is at $u(0,t)=t$, not $0$.',
      'Take $U(t)=t$: then $v_{tt}-v_{xx}=-U\'\'=0$, $v(x,0)=g(x)$, $v_t(x,0)=1-1=0$, $v(0,t)=0$ — now extend $g$ oddly.',
      'The odd-extension trick only enforces a zero boundary value, so the wall must be moved to zero first; a boundary datum affine in $t$ costs nothing, since $U\'\'=0$.',
      'With $\\tilde g=0$ on $(-1,1)$, $2$ for $x\\ge1$, $-2$ for $x\\le-1$: $v=\\frac12(\\tilde g(x-t)+\\tilde g(x+t))$ and $u=v+t$. Region by region: $u=t$ for $x+t\\lt1$; $u=t+1$ for $x+t\\gt1$ with $|x-t|\\lt1$; $u=t+2$ for $x-t\\gt1$; $u=t$ for $t-x\\gt1$. Check $x=0$: the last region gives $u=t$, as required.'),

    encounter('wave', 'neumann-wave', 'Drifting String', [
      'Mock 1 Q3 · 4 + 2 points.',
      '$u_{tt}-3u_{xx}=0$ on $0\\lt x\\lt1$, $t\\gt0$, with $u(x,0)=g(x)$, $u_t(x,0)=\\sin(\\pi x)$ and $u_x(0,t)=u_x(1,t)=0$.',
      '(a) Discuss the Fourier method of separation of variables. (b) Find the solution for $g(x)=2$.'
    ],
      'Neumann ends: cosine modes, and keep $n=0$', ['Dirichlet ends: sine modes', 'Extend the data oddly and use d\'Alembert', 'Use the Poisson kernel'],
      'What does $u_x=0$ at both ends allow as spatial eigenfunctions — and what happens to the mode with $n=0$?',
      'Separate: $X_n=\\cos(n\\pi x)$ for $n\\ge0$; for $n\\ge1$ the time factor oscillates, and for $n=0$ it solves $T\'\'=0$, i.e. $T_0=\\alpha+\\beta t$.',
      'With free ends nothing pins the string down, so its mean position drifts linearly at the mean initial velocity — the $n=0$ mode is real, and easy to lose.',
      '$u=\\bar g+\\bar h\\,t+\\sum_{m\\ge1}\\left(\\hat g_m\\cos(c\\mu_mt)+\\frac{\\hat h_m}{c\\mu_m}\\sin(c\\mu_mt)\\right)\\cos(\\mu_mx)$ with $\\mu_m=m\\pi$, $c=\\sqrt3$. For $g=2$, $h=\\sin\\pi x$: $\\bar g=2$, $\\bar h=2/\\pi$, $\\hat g_m=0$, and $\\hat h_m=-\\frac{4}{\\pi(m^2-1)}$ for even $m$ (zero for odd $m\\ge1$), so $u=2+\\frac{2}{\\pi}t-\\sum_{m\\ \\mathrm{even}}\\frac{4}{\\pi(m^2-1)}\\frac{\\sin(\\sqrt3\\,m\\pi t)}{\\sqrt3\\,m\\pi}\\cos(m\\pi x)$. Coefficients checked. The printed condition reads $u_x(0,t)=u_x(0,1)=0$; take it as $u_x(1,t)=0$.'),
  ];
})();
