// AI-adapted study answers from the dated APDE class-note transcriptions.
// Structure follows ct-atlas/study-data.js: statement, numbered proof, remarks.
// TeX inside these HTML strings uses &lt;, &gt; and &amp; for HTML metacharacters.
// Source mapping and editorial scope: FLASHCARD-SOURCES.md. Not an official marking scheme.
(() => {
  const R = String.raw;
  // Link selected prose terms explicitly: the same word can mean a different
  // method in the Laplace and wave proofs. Keep links outside TeX fragments.
  let conceptIndex = 0;
  const concept = (id, label) => `<a id="exam-concept-${++conceptIndex}" class="rh-link" href="#rabbit-hole-view" data-study-kind="hole" data-study-id="${id}" title="Explore ${label} in the rabbit hole">${label}</a>`;
  window.APDE_EXAM_CARDS = [
    {
      id: 'Q1',
      title: 'Fundamental solution',
      prompt: 'Construct the fundamental solution of the Laplacian and prove that its convolution with a source solves Poisson’s equation.',
      sources: '30 Oct 2026 · Radial solutions; Poisson equation and convolution',
      statement: R`<p>Use the convention \(-\Delta u=f\). Let \(d\ge2\), \(\alpha(d)=|B_1(0)|\), and \(s_d=d\alpha(d)=|\partial B_1(0)|\). The ${concept("fundamental", "fundamental solution")} is</p>
        \[\Phi_d(x)=\begin{cases}-\dfrac{1}{2\pi}\log|x|,&amp;d=2,\\[4pt]\dfrac{|x|^{2-d}}{(d-2)s_d},&amp;d\ge3.\end{cases}\]
        <p>It satisfies \(-\Delta\Phi_d=\delta_0\) in distributions and is ${concept("harmonic", "harmonic")} away from zero. For \(f\in C_c^3(\mathbb R^d)\), as assumed in the notes,</p>
        \[u(x)=(\Phi_d*f)(x)=\int_{\mathbb R^d}\Phi_d(y)f(x-y)\,dy\]
        <p>belongs to \(C^2(\mathbb R^d)\) and solves \(-\Delta u=f\).</p>`,
      proof: R`<ol>
        <li><strong>Find the ${concept("radial", "radial harmonic functions")}.</strong> Put \(v=v(r)\), \(r=|x|&gt;0\). Since \(\partial_i r=x_i/r\), summing the second derivatives gives
          \[\Delta v=v''+\frac{d-1}{r}v'=r^{1-d}(r^{d-1}v')'.\]
          Thus \(v'=Cr^{1-d}\), giving a logarithm for \(d=2\) and a multiple of \(r^{2-d}\) for \(d\ge3\).</li>
        <li><strong>Normalize the ${concept("fundamental", "point source")}.</strong> Require unit outward flux for \(-\nabla\Phi_d\):
          \[-s_dr^{d-1}\Phi_d'(r)=1,\qquad \Phi_d'(r)=-\frac1{s_dr^{d-1}}.\]
          Integration gives the displayed formula (with a conventional additive constant). The punctured-domain calculation below justifies this normalization distributionally.</li>
        <li><strong>Differentiate the smooth factor.</strong> The singularity of \(\Phi_d\) is locally integrable: its integral over \(B_\varepsilon\) is \(O(\varepsilon^2)\) for \(d\ge3\), and \(O(\varepsilon^2(1+|\log\varepsilon|))\) for \(d=2\). Compact support of \(f\) and dominated convergence, locally in \(x\), therefore give
          \[\Delta u(x)=\int\Phi_d(y)\Delta f(x-y)\,dy=I_\varepsilon+J_\varepsilon.\]
          Here \(I_\varepsilon\) is the integral over \(B_\varepsilon\), so \(|I_\varepsilon|\le\|\Delta f\|_\infty\int_{B_\varepsilon}|\Phi_d|\to0\).</li>
        <li><strong>Integrate by parts twice outside the ball.</strong> Set \(g(y)=f(x-y)\). On \(D_\varepsilon=\mathbb R^d\setminus\overline B_\varepsilon\), the inner outward normal is \(\nu=-y/\varepsilon\). Compact support removes the boundary at infinity and \(\Delta\Phi_d=0\) on \(D_\varepsilon\), hence
          \[J_\varepsilon=\int_{\partial B_\varepsilon}(\Phi_d\partial_\nu g-g\partial_\nu\Phi_d)\,dS.\]
          The first term tends to zero: its absolute value is \(O(\varepsilon)\) for \(d\ge3\), or \(O(\varepsilon|\log\varepsilon|)\) for \(d=2\).</li>
        <li><strong>Recover the source and conclude.</strong> On this inner boundary,
          \[\partial_\nu\Phi_d=\frac1{s_d\varepsilon^{d-1}},\qquad
          \int_{\partial B_\varepsilon}g\partial_\nu\Phi_d\,dS
          =\frac1{|\partial B_\varepsilon|}\int_{\partial B_\varepsilon}f(x-y)\,dS\longrightarrow f(x).\]
          Consequently \(\Delta u(x)=-f(x)\). The same calculation with a compactly supported smooth test function \(g\) gives \(\int\Phi_d(-\Delta g)=g(0)\), which is precisely \(-\Delta\Phi_d=\delta_0\).</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> radial ODE → unit flux → differentiate \(f\) → excise the singularity → boundary average.</p>
        <p><strong>Check the sign:</strong> the outward normal of the punctured domain points <em>towards</em> the hole. Do not write \(\Delta\Phi_d=0\) on all of \(\mathbb R^d\), or differentiate the singular kernel twice under the integral without justification. This constructs a solution; uniqueness on the whole space requires an additional condition.</p>`
    },
    {
      id: 'Q2',
      title: 'Mean value properties',
      prompt: 'State and prove the sphere and ball mean value properties for harmonic functions. Deduce the maximum principles and Dirichlet uniqueness.',
      sources: '10 Nov 2026 · Harmonic functions and the mean value property; maximum principles; consequences',
      statement: R`<p>If \(U\subset\mathbb R^d\) is open and \(u\in C^2(U)\) satisfies \(\Delta u=0\), then for every \(\overline{B_r(x)}\subset U\),</p>
        \[u(x)=\frac1{|\partial B_r|}\int_{\partial B_r(x)}u\,dS
        =\frac1{|B_r|}\int_{B_r(x)}u\,dy.\]
        <p>If also \(U\) is bounded and \(u\in C(\overline U)\), its maximum and minimum occur on the boundary. If \(U\) is connected and a global maximum is attained in \(U\), then \(u\) is constant. Therefore the ${concept("uniqueness", "Poisson–Dirichlet problem")} has <strong>at most one</strong> classical solution continuous on \(\overline U\).</p>`,
      proof: R`<ol>
        <li><strong>Fix the integration domain.</strong> For a fixed center \(x\), rescale the spherical average:
          \[M(r)=\frac1{|\partial B_r|}\int_{\partial B_r(x)}u(y)\,dS_y
          =\frac1{s_d}\int_{\partial B_1}u(x+rz)\,dS_z.\]
          The surface factor \(r^{d-1}\) cancels in the normalized average.</li>
        <li><strong>Differentiate and use harmonicity.</strong> Since \(z\) is the outward normal after rescaling,
          \[\begin{aligned}M'(r)&amp;=\frac1{s_d}\int_{\partial B_1}\nabla u(x+rz)\cdot z\,dS_z\\
          &amp;=\frac1{|\partial B_r|}\int_{\partial B_r(x)}\partial_\nu u\,dS
          =\frac1{|\partial B_r|}\int_{B_r(x)}\Delta u\,dy=0.\end{aligned}\]
          Thus \(M\) is constant. Continuity gives \(|M(r)-u(x)|\le\sup_{|y-x|=r}|u(y)-u(x)|\to0\); hence \(M(r)=u(x)\).</li>
        <li><strong>Integrate the ${concept("meanvalue", "sphere identity")} in radius.</strong> Polar integration yields
          \[\int_{B_r(x)}u=\int_0^r\int_{\partial B_s(x)}u\,dS\,ds
          =u(x)\int_0^r s_ds^{d-1}\,ds=u(x)|B_r|.\]
          Divide by \(|B_r|\).</li>
        <li><strong>Prove the ${concept("maxprinciple", "strong maximum principle")}.</strong> Suppose \(u(x_0)=M=\max_{\overline U}u\). On every sufficiently small ball about \(x_0\), the average equals \(M\), while \(u\le M\). If \(u(y_0)&lt;M\), continuity gives a smaller ball of positive volume where \(u\le M-\varepsilon\), making the average strictly smaller than \(M\), a contradiction. Thus \(u=M\) on the ball. The nonempty set \(A=\{u=M\}\) is open by this argument and closed in \(U\) by continuity. Connectedness implies \(A=U\).</li>
        <li><strong>Obtain the weak principle and uniqueness.</strong> Compactness gives a maximum on \(\overline U\). If attained inside, the preceding argument makes \(u\) constant on that connected component; continuity carries that value to its boundary. Apply the same reasoning to \(-u\) for the minimum. For two solutions of \(-\Delta u=f\) with the same boundary values, \(w=u_1-u_2\) is harmonic and zero on \(\partial U\). The two principles give \(0\le w\le0\), so \(u_1=u_2\).</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> rescale → differentiate → divergence theorem → shrink to the center → integrate in radius.</p>
        <p><strong>Two useful consequences:</strong> for \(C^2\) functions the mean value property also implies harmonicity: \(M'=0\) gives \(\int_{B_r(x)}\Delta u=0\), and dividing by \(|B_r|\) then shrinking \(r\) gives \(\Delta u(x)=0\). For two harmonic solutions with boundary data \(g_1,g_2\), the principles give \(\|u_1-u_2\|_{C(\overline U)}\le\|g_1-g_2\|_{C(\partial U)}\).</p>
        <p><strong>Avoid the source slips:</strong> the denominator in \(M'\) remains the <em>surface area</em>; openness of the maximum set follows from the averaging argument; connectedness makes constancy global. The uniqueness proof does not establish existence.</p>`
    },
    {
      id: 'Q3',
      title: 'Green function on a ball',
      prompt: 'Construct the Dirichlet Green function on the unit ball by inversion. Derive the Poisson kernel and explain the radius-R version.',
      sources: '17 Nov 2026 · Green representation and corrector; 19 Nov 2026 · Green’s function and Poisson kernel on the ball',
      statement: R`<p>Let \(d\ge2\), \(B=B_1(0)\), \(s_d=d\alpha(d)\), and use \(-\Delta\Phi_d=\delta_0\). Following the notes, fix the pole \(x\in B\) and differentiate in \(y\). For \(x\ne0\), set \(x^*=x/|x|^2\). Then</p>
        \[G(x,y)=\Phi_d(x-y)-\Phi_d\bigl(|x|(x^*-y)\bigr),\quad y\ne x.\]
        <p>It satisfies \(-\Delta_yG(x,\cdot)=\delta_x\) and \(G(x,y)=0\) on \(\partial B\). For \(x=0\), use \(G(0,y)=\Phi_d(y)-\Phi_d(1)\), where \(\Phi_d(r)\) denotes its radial value. The ${concept("poisson-formula", "Poisson kernel")} is</p>
        \[P(x,\sigma)=-\partial_{\nu_y}G(x,\sigma)=\frac{1-|x|^2}{s_d|x-\sigma|^d}.\]`,
      proof: R`<ol>
        <li><strong>Find a harmonic boundary corrector.</strong> Seek \(G=\Phi_d(x-y)-h_x(y)\), with \(h_x\) harmonic in \(B\) and equal to \(\Phi_d(x-y)\) on the boundary. The inverted pole lies outside: \(|x^*|=1/|x|&gt;1\).</li>
        <li><strong>Prove the boundary distance identity.</strong> For \(|\sigma|=1\),
          \[|x|^2|\sigma-x^*|^2=|x|^2-2x\cdot\sigma+1=|x-\sigma|^2.\]
          Thus \(|x||\sigma-x^*|=|x-\sigma|\). Set \(h_x(y)=\Phi_d(|x|(x^*-y))\). For \(d\ge3\) this is \(|x|^{2-d}\Phi_d(x^*-y)\); for \(d=2\) it is \(\Phi_2(x^*-y)-(2\pi)^{-1}\log|x|\). Both are harmonic in \(B\) and match the boundary values, so their subtraction gives the claimed ${concept("green", "Green function")}.</li>
        <li><strong>Recover the ${concept("green", "representation formula")}.</strong> For a classical solution smooth up to the boundary, with \(-\Delta u=f\) and \(u=g\) on \(\partial B\), apply Green’s second identity on \(B\setminus\overline{B_\varepsilon(x)}\). Since \(\Delta_yG=0\) there,
          \[\int_{B\setminus\overline{B_\varepsilon(x)}}Gf
          =\int_{\partial(B\setminus\overline{B_\varepsilon(x)})}(u\partial_\nu G-G\partial_\nu u).\]
          On the outer boundary \(G=0\). On the inner boundary, the singular part contributes the spherical average of \(u\), tending to \(u(x)\); the remaining terms vanish as in Q1. Therefore
          \[u(x)=\int_B G(x,y)f(y)\,dy-\int_{\partial B}g(\sigma)\partial_{\nu_y}G(x,\sigma)\,dS_\sigma.\]</li>
        <li><strong>Compute the normal derivative.</strong> Use \(\nabla\Phi_d(z)=-z/(s_d|z|^d)\). On \(|\sigma|=1\), the boundary distance identity gives
          \[\nabla_y\Phi_d(x-\sigma)=\frac{x-\sigma}{s_d|x-\sigma|^d},\qquad
          \nabla_yh_x(\sigma)=\frac{x-|x|^2\sigma}{s_d|x-\sigma|^d}.\]
          Subtract and dot with \(\nu(\sigma)=\sigma\) to obtain
          \[\partial_{\nu_y}G(x,\sigma)=\frac{|x|^2-1}{s_d|x-\sigma|^d}.\]
          At \(x=0\), the same formula follows directly from the centered Green function.</li>
        <li><strong>Write ${concept("poisson-formula", "Poisson’s formula")} and scale.</strong> For harmonic \(u\), the volume term vanishes:
          \[u(x)=\frac{1-|x|^2}{s_d}\int_{\partial B_1}\frac{g(\sigma)}{|x-\sigma|^d}\,dS_\sigma.\]
          Rescaling \(x=R\hat x\), \(\sigma=R\hat\sigma\), including \(dS_\sigma=R^{d-1}dS_{\hat\sigma}\), gives
          \[P_R(x,\sigma)=\frac{R^2-|x|^2}{s_dR|x-\sigma|^d}.\]</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> invert the pole → prove the distance identity → subtract a harmonic image → take the outward normal derivative.</p>
        <p><strong>Radius-\(R\) Green function:</strong> for \(0&lt;|x|&lt;R\), put \(x^*=R^2x/|x|^2\). Then
        \[G_R(x,y)=\Phi_d(x-y)-\Phi_d\bigl((|x|/R)(x^*-y)\bigr).\]
        In dimension two this reads \(G_R=(2\pi)^{-1}\log\bigl(|x||x^*-y|/(R|x-y|)\bigr)\). For \(x=0\), use \(\Phi_d(y)-\Phi_d(R)\).</p>
        <p><strong>Checks:</strong> the volume integral has a plus sign for \(-\Delta u=f\); \(P_R=-\partial_{\nu_y}G_R\); the denominator contains \(R\). In particular \(P_R(0,\sigma)=1/(s_dR^{d-1})\), so its boundary integral equals one. State which variable is the pole before differentiating.</p>`
    },
    {
      id: 'Q4',
      title: 'Deriving the wave equation',
      prompt: 'Derive the one-dimensional wave equation from a vibrating string. State the modelling assumptions and identify the wave speed.',
      sources: '20 Nov 2026 · Vibrating string; force balance; initial and boundary conditions',
      statement: R`<p>Let \(u(t,x)\) be the transverse displacement of a ${concept("string-story", "flexible homogeneous string")}, with reference linear density \(\rho&gt;0\). Assume purely vertical motion, small slopes \(|u_x|\ll1\), tangent tension, no external transverse force, and a constant equilibrium horizontal tension \(T_0&gt;0\). The ${concept("wave", "linear model")} is</p>
        \[\rho u_{tt}=T_0u_{xx},\qquad u_{tt}-c^2u_{xx}=0,\qquad c=\sqrt{T_0/\rho}.\]`,
      proof: R`<ol>
        <li><strong>Resolve the tension.</strong> Let \(\alpha(t,x)\) be the tangent angle and \(T(t,x)\) the tension magnitude. Since the graph is \((x,u(t,x))\), \(\tan\alpha=u_x\). Horizontal and vertical components are \(T\cos\alpha\) and \(T\sin\alpha\).</li>
        <li><strong>Use horizontal balance.</strong> There is no horizontal acceleration. For a segment \([a,b]\),
          \[T(t,b)\cos\alpha(t,b)-T(t,a)\cos\alpha(t,a)=0.\]
          Hence \(T(t,x)\cos\alpha(t,x)=T_0(t)\) is independent of \(x\). In the constant-tension linear model take \(T_0(t)=T_0\), independent of time as well. This last assertion is a modelling assumption, not a consequence of horizontal balance alone.</li>
        <li><strong>Express the vertical force by the slope.</strong>
          \[T\sin\alpha=(T\cos\alpha)\tan\alpha=T_0u_x.\]
          Equivalently, the unit tangent is \((1,u_x)/\sqrt{1+u_x^2}\); at small slope its vertical tension component is approximately \(Tu_x\), with \(T\simeq T_0\).</li>
        <li><strong>Apply Newton’s law and localize.</strong> The net transverse tension on \([a,b]\) is the right-end force minus the left-end force. Thus
          \[\int_a^b\rho u_{tt}(t,x)\,dx
          =T_0[u_x(t,b)-u_x(t,a)]=\int_a^bT_0u_{xx}(t,x)\,dx.\]
          Since the interval is arbitrary and the integrand is continuous, \(\rho u_{tt}=T_0u_{xx}\). Dividing by \(\rho\) gives the ${concept("wave", "wave equation")} and \(c^2=T_0/\rho\).</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> assumptions → horizontal balance → vertical component → Newton’s law → arbitrary interval.</p>
        <p><strong>Data to specify:</strong> a second-order time equation needs both \(u(0,x)=\phi(x)\) and \(u_t(0,x)=\psi(x)\). On \((0,\ell)\), fixed endpoints give \(u(t,0)=u(t,\ell)=0\); free ends give \(u_x(t,0)=u_x(t,\ell)=0\). An external force per unit reference length \(q\) gives \(\rho u_{tt}-T_0u_{xx}=q\).</p>
        <p><strong>Check:</strong> zero <em>net</em> horizontal force does not mean zero tension. Use mass \(\rho\,\Delta x\), not \(\rho\,\Delta t\). The small-slope assumption is part of the linear approximation.</p>`
    },
    {
      id: 'Q5',
      title: 'Infinite string and initial data',
      prompt: 'Prove the general solution of the wave equation on the line. Derive d’Alembert’s formula from the two initial conditions and verify it.',
      sources: '20 Nov 2026 · Characteristic coordinates and d’Alembert; 27 Nov 2026 · Classical regularity and stability. Follow-ups: 1 and 4 Dec 2026',
      statement: R`<p>Let \(c&gt;0\), \(\phi\in C^2(\mathbb R)\), \(\psi\in C^1(\mathbb R)\). The ${concept("dalembert", "Cauchy problem")}</p>
        \[u_{tt}-c^2u_{xx}=0,\qquad u(0,x)=\phi(x),\quad u_t(0,x)=\psi(x)\]
        <p>has the unique classical solution</p>
        \[u(t,x)=\frac{\phi(x+ct)+\phi(x-ct)}2+\frac1{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy.\]
        <p>The general classical solution is \(u(t,x)=F(x+ct)+H(x-ct)\): two profiles travelling in opposite directions.</p>`,
      proof: R`<ol>
        <li><strong>Change to ${concept("factorisation", "characteristic coordinates")}.</strong> Put \(\xi=x+ct\), \(\eta=x-ct\), \(u(t,x)=U(\xi,\eta)\). The transformation is invertible because \(c&gt;0\), and
          \[\partial_t=c(\partial_\xi-\partial_\eta),\qquad \partial_x=\partial_\xi+\partial_\eta,\qquad
          u_{tt}-c^2u_{xx}=-4c^2U_{\xi\eta}.\]
          Thus \(U_{\xi\eta}=0\). Integrating first in \(\eta\), then in \(\xi\), gives \(U=F(\xi)+H(\eta)\). This also holds on the half-plane corresponding to \(t&gt;0\), whose coordinate slices are connected.</li>
        <li><strong>Impose both initial conditions.</strong> At \(t=0\),
          \[F+H=\phi,\qquad cF'-cH'=\psi.\]
          Differentiate the first identity and solve the two linear equations:
          \[F'=\tfrac12\phi'+\tfrac1{2c}\psi,\qquad H'=\tfrac12\phi'-\tfrac1{2c}\psi.\]</li>
        <li><strong>Integrate from a finite base point.</strong> Fix \(a\in\mathbb R\) and write
          \[F(z)=\tfrac12\phi(z)+\tfrac1{2c}\int_a^z\psi(s)\,ds+C,\]
          \[H(z)=\tfrac12\phi(z)-\tfrac1{2c}\int_a^z\psi(s)\,ds-C.\]
          Substitute \(z=x+ct\) and \(z=x-ct\). The constants cancel, and the difference of the integrals is \(\int_{x-ct}^{x+ct}\psi\), yielding ${concept("dalembert", "d’Alembert’s formula")}. No decay at infinity is needed.</li>
        <li><strong>Verify existence and the data.</strong> These profiles are \(C^2\), so differentiating \(F(x+ct)+H(x-ct)\) twice gives \(u_{tt}=c^2u_{xx}\). At \(t=0\), the integral is zero and \(u(0,x)=\phi(x)\). Leibniz’s rule gives
          \[u_t(t,x)=\tfrac c2[\phi'(x+ct)-\phi'(x-ct)]+\tfrac12[\psi(x+ct)+\psi(x-ct)],\]
          so \(u_t(0,x)=\psi(x)\). Continuity also gives the joint limits as \((t,x)\to(0,x_0)\).</li>
        <li><strong>Prove uniqueness.</strong> Every classical solution has the characteristic form derived in step 1. Its initial conditions determine \(F'\), \(H'\), and \(F+H\), so the only freedom is opposite additive constants, which cancel in \(u\). Equivalently, zero displacement and zero velocity give the zero solution.</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> chain rule → mixed derivative zero → two travelling profiles → two initial conditions → constants cancel.</p>
        <p><strong>27 November check:</strong> only data on \([x-ct,x+ct]\) can affect \(u(t,x)\). For bounded data differences and \(0\le t\le T\),</p>
        \[\|u_1(t,\cdot)-u_2(t,\cdot)\|_\infty\le\|\phi_1-\phi_2\|_\infty+T\|\psi_1-\psi_2\|_\infty.\]
        <p>This is finite-time stability; do not claim a time-independent bound from this estimate.</p>
        <details><summary>Later-note follow-ups: reflection and forcing</summary>
          <p><strong>1 December — reflection:</strong> on the half-line, use odd extensions of both initial data for a homogeneous Dirichlet boundary, or even extensions for Neumann, then apply d’Alembert and restrict to \(x&gt;0\). For Dirichlet and \(0&lt;x&lt;ct\), oddness cancels the middle part of the integral:</p>
          \[u(t,x)=\tfrac12[\phi(ct+x)-\phi(ct-x)]+\tfrac1{2c}\int_{ct-x}^{ct+x}\psi(y)\,dy.\]
          <p>For a classical solution across the reflected characteristic, require the extensions to have the regularity used above. For example, \(C^2\) odd extension of \(\phi\) needs \(\phi(0)=\phi''(0)=0\), and \(C^1\) odd extension of \(\psi\) needs \(\psi(0)=0\).</p>
          <p><strong>4 December — forcing:</strong> for \(u_{tt}-c^2u_{xx}=f(t,x)\), add</p>
          \[v(t,x)=\frac1{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}f(s,y)\,dy\,ds.\]
          <p>Duhamel’s proof: let \(W(s,\tau,x)=(2c)^{-1}\int_{x-c\tau}^{x+c\tau}f(s,y)\,dy\). For each fixed \(s\), it solves the homogeneous wave equation in \((\tau,x)\), with \(W(s,0,x)=0\) and \(W_\tau(s,0,x)=f(s,x)\). Since \(v=\int_0^t W(s,t-s,x)\,ds\), Leibniz’s rule gives</p>
          \[v_{tt}-c^2v_{xx}=W_\tau(t,0,x)+\int_0^t(W_{\tau\tau}-c^2W_{xx})(s,t-s,x)\,ds=f(t,x).\]
          <p>The initial displacement and velocity are zero. It suffices that \(f\in C^1\) for these classical differentiations. The characteristic triangle gives \(\|v(t,\cdot)\|_\infty\le t^2\|f\|_{\infty,[0,t]\times\mathbb R}/2\).</p>
        </details>`
    },
    {
      id: 'Q6',
      title: 'Uniqueness on an interval',
      prompt: 'State and prove uniqueness for the wave initial-boundary value problem on (0, ℓ), with Dirichlet or Neumann conditions, using energy.',
      sources: '24 Nov 2026 · Uniqueness by the energy method; 27 Nov 2026 · L² stability; 1 Dec 2026 · Finite interval reflection',
      statement: R`<p>Fix \(c&gt;0\), \(\ell&gt;0\), a time horizon \(\tau&gt;0\), initial displacement \(\phi\), initial velocity \(\psi\), and a forcing \(f\). There is at most one classical solution (take \(u\in C^2([0,\tau]\times[0,\ell])\) for this proof) of</p>
        \[u_{tt}-c^2u_{xx}=f,\qquad u(0,x)=\phi(x),\quad u_t(0,x)=\psi(x),\]
        <p>with prescribed ${concept("interval", "Dirichlet data at both endpoints")}, or prescribed ${concept("neumann-wave", "Neumann data at both endpoints")}. The same proof allows one of each. The two solutions must have the <strong>same forcing, both initial data, and the same boundary data</strong>.</p>`,
      proof: R`<ol>
        <li><strong>Subtract the two solutions.</strong> If \(u,v\) have the same data, \(w=u-v\) satisfies
          \[w_{tt}-c^2w_{xx}=0,\qquad w(0,x)=w_t(0,x)=0,\]
          and homogeneous boundary conditions of the corresponding type. In particular \(w_x(0,x)=0\), because \(w(0,\cdot)\) is identically zero.</li>
        <li><strong>Choose the ${concept("energy-wave", "total energy")}.</strong> Set
          \[E(t)=\tfrac12\int_0^\ell\bigl(w_t^2+c^2w_x^2\bigr)\,dx\ge0.\]
          This is the physical energy \(\frac12\int(\rho w_t^2+T_0w_x^2)\) divided by \(\rho\), since \(c^2=T_0/\rho\).</li>
        <li><strong>Differentiate and integrate by parts.</strong>
          \[\begin{aligned}E'(t)&amp;=\int_0^\ell(w_tw_{tt}+c^2w_xw_{xt})\,dx\\
          &amp;=c^2\int_0^\ell(w_tw_{xx}+w_xw_{xt})\,dx\\
          &amp;=c^2[w_tw_x]_0^\ell-c^2\int_0^\ell w_{tx}w_x\,dx+c^2\int_0^\ell w_xw_{xt}\,dx\\
          &amp;=c^2[w_tw_x]_0^\ell.\end{aligned}\]
          The interior terms cancel because mixed derivatives agree.</li>
        <li><strong>Show that each endpoint flux vanishes.</strong> At a Dirichlet endpoint, \(w(t,\cdot)=0\) for every \(t\), so differentiating this boundary trace gives \(w_t=0\). At a Neumann endpoint, \(w_x=0\) directly. Either way, \(w_tw_x=0\) at that endpoint. Hence \(E'=0\) and \(E(t)=E(0)=0\).</li>
        <li><strong>Conclude equality, including the constant mode.</strong> Both squared terms are nonnegative and continuous, so zero energy implies \(w_t=w_x=0\) throughout. In particular,
          \[w(t,x)=w(0,x)+\int_0^t w_t(s,x)\,ds=0.\]
          Thus \(u=v\). This also resolves the ${concept("neumann-wave", "spatial constant left by Neumann conditions")}: the initial displacement fixes it.</li>
        </ol>`,
      notes: R`<p><strong>Recall route:</strong> difference → kinetic plus potential energy → integrate by parts → kill endpoint flux → zero energy → zero difference.</p>
        <p><strong>Avoid the source slips:</strong> both \(w(0,x)=0\) and \(w_t(0,x)=0\) are needed. Pair \(\rho\) with \(T_0\), or \(1\) with \(c^2\); do not use \(c\) as the kinetic coefficient. For Dirichlet data the flux vanishes because \(w_t=0\) at the endpoints, not because \(w_x=0\). This proves uniqueness, not existence.</p>
        <details><summary>Later-note follow-ups: stability and reflection</summary>
          <p><strong>27 November — Dirichlet stability:</strong> for differences of solutions with the same homogeneous Dirichlet boundary data, put \(a=\phi_1-\phi_2\), \(b=\psi_1-\psi_2\), and \(\beta_k=k\pi/\ell\). The sine-series coefficient at time \(t\) is \(a_k\cos(c\beta_kt)+b_k\sin(c\beta_kt)/(c\beta_k)\). Parseval, \((p+q)^2\le2(p^2+q^2)\), and \(\beta_k\ge\pi/\ell\) give</p>
          \[\|u_1(t)-u_2(t)\|_{L^2(0,\ell)}^2\le2\max\{1,(\ell/(\pi c))^2\}\bigl(\|a\|_{L^2}^2+\|b\|_{L^2}^2\bigr).\]
          <p>The estimate uses Dirichlet’s positive lowest frequency. Do not transfer it unchanged to Neumann: its zero mode can grow as \(A_0+B_0t\).</p>
          <p><strong>1 December — finite interval reflection:</strong> odd \(2\ell\)-periodic extensions of the data allow the whole-line formula to enforce zero Dirichlet values at both endpoints. If the extensions have the required classical regularity, the construction gives a solution, and the energy proof above shows it is the only one.</p>
        </details>`
    }
  ];
})();
