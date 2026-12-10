// Problems read visually from the two user-supplied PDFs. Solutions are independently
// worked study answers; page references identify the original statements.
(() => {
  const R = String.raw;
  const ferace = (pages, excerptPage) => ({label: `Ferace · PDF pp. ${pages}`, href: `sources/ferace-selected-exercises.pdf#page=${excerptPage}`});
  const session = n => ({label: `Problem session 10 Dec 2026 · Ex. ${n}`, href: null});
  const tutoring = page => ({label: `Tutoring 12-10-2026 · PDF p. ${page}`, href: `sources/tutoring-12-10-2026.pdf#page=${page}`});
  window.APDE_PRACTICE = [
    {
      id:'ferace-disk', topic:'laplace', title:'Harmonic disk: uniqueness and boundary modes', source:ferace('2–6',1), cards:['Q2','Q3'], rooms:['meanvalue','uniqueness','poisson-formula'],
      connection:'Use the maximum principle for uniqueness; the ball representation and Fourier modes give the same harmonic extension.',
      statement:R`<p><strong>Ferace, elliptic Exercise 1.</strong> In \(D=\{x^2+y^2<4\}\), solve \(\Delta u=0\) with \(u=2x^2-y+1\) on \(\partial D\). Discuss uniqueness, solve by separation in polar coordinates, and give \(u(x,y)\).</p>`,
      hint:R`<p>On \(r=2\), use \(2x^2=8\cos^2\theta=4+4\cos2\theta\). Keep only modes bounded at the origin. Before computing anything, apply Q2 to the difference of two solutions.</p>`,
      answer:R`<ol><li>If \(w=u_1-u_2\), then \(\Delta w=0\) and \(w=0\) on the boundary. The maximum and minimum principles imply \(w=0\).</li><li>The boundary data are \(5+4\cos2\theta-2\sin\theta\). In a disk, regular harmonic modes are \(1,r^n\cos n\theta,r^n\sin n\theta\). Matching at \(r=2\) gives \(u=5+r^2\cos2\theta-r\sin\theta\).</li><li>Hence \(\boxed{u(x,y)=5+x^2-y^2-y}\). Its Laplacian is \(2-2=0\), and on \(x^2+y^2=4\) it equals \(1+2x^2-y\).</li></ol><p><strong>Apply the proof:</strong> Q2 predicts \(u(0,0)=5\), the boundary average. Alternatively, inserting the same boundary data into Q3’s Poisson formula reproduces these modes.</p>`
    },
    {
      id:'ferace-rectangle', topic:'laplace', title:'Rectangle: two boundary frequencies', source:ferace('11–13',3), cards:['Q2'], rooms:['sep-rect','basis-choice','uniqueness'],
      connection:'The maximum principle certifies the separated solution; the zero side values select the sine basis.',
      statement:R`<p><strong>Ferace, elliptic Exercise 3.</strong> Solve \(\Delta u=0\) on \((0,\pi)\times(0,\pi)\), with \(u(0,y)=u(\pi,y)=0\), \(u(x,0)=2\sin x\), and \(u(x,\pi)=\sin3x\), by separation of variables.</p>`,
      hint:R`<p>Use \(X_n(x)=\sin nx\) and \(Y_n''-n^2Y_n=0\). Construct one mode that is one at the lower edge and zero at the upper edge, and another with the opposite values.</p>`,
      answer:R`<p>For a mode \(\sin nx\), the vertical factor is a combination of \(\sinh ny\) and \(\cosh ny\). The two prescribed frequencies give</p>\[\boxed{u(x,y)=2\frac{\sinh(\pi-y)}{\sinh\pi}\sin x+\frac{\sinh3y}{\sinh3\pi}\sin3x.}\]<p>Each product is harmonic because its second \(x\)-derivative is \(-n^2\) times itself and its second \(y\)-derivative is \(+n^2\) times itself. Substitution verifies all four boundaries. Q2 then gives uniqueness in \(C^2(D)\cap C(\overline D)\).</p>`
    },
    {
      id:'ferace-poisson', topic:'laplace', title:'Poisson disk: a constant source', source:ferace('17',5), cards:['Q1','Q2','Q3'], rooms:['poisson-eq','radial','green'],
      connection:'Apply the source equation from Q1 and the Green representation from Q3, then use Q2 on the difference for uniqueness.',
      statement:R`<p><strong>Ferace, elliptic Exercise 5.</strong> Solve \(\Delta u=1\) in \(B_1(0)\subset\mathbb R^2\), with \(u=2\) on \(\partial B_1\).</p>`,
      hint:R`<p>Separate the constant boundary value from a zero-boundary particular solution. In two dimensions, \(\Delta(x^2+y^2)=4\).</p>`,
      answer:R`<p>Write \(u=2+v\), where \(\Delta v=1\) and \(v=0\) on the unit circle. Try \(v=A(x^2+y^2)+B\). The PDE gives \(4A=1\), and the boundary gives \(A+B=0\). Thus</p>\[\boxed{u(x,y)=\frac{x^2+y^2}{4}+\frac74.}\]<p><strong>Green-function interpretation:</strong> the cards use \(-\Delta u=f\), so here \(f=-1\), not \(+1\). Q3 gives \(u(x)=2-\int_{B_1}G(x,y)\,dy\). This agrees with the quadratic solution. For uniqueness, the difference of two Poisson solutions is harmonic with zero boundary data.</p>`
    },
    {
      id:'ferace-wave-polynomial', topic:'wave', title:'Infinite string: polynomial displacement', source:ferace('24',6), cards:['Q4','Q5'], rooms:['dalembert','domain-dependence'],
      connection:'Read c from the model, then apply d’Alembert with both initial data.',
      statement:R`<p><strong>Ferace, wave Exercise 1.</strong> Solve \(u_{tt}-4u_{xx}=0\) on \(\mathbb R\), for \(t>0\), with \(u(x,0)=3x^2+1\) and \(u_t(x,0)=2\).</p>`,
      hint:R`<p>Here \(c=2\). Average the displacement at \(x\pm2t\), then integrate the constant velocity over the characteristic interval.</p>`,
      answer:R`\[\begin{aligned}u(x,t)&=\tfrac12[3(x+2t)^2+1+3(x-2t)^2+1]+\tfrac14\int_{x-2t}^{x+2t}2\,dy\\&=\boxed{3x^2+12t^2+2t+1}.\end{aligned}\]<p>Check: \(u_{tt}=24\), \(4u_{xx}=24\), and both initial conditions hold. The \(+1\) in this source differs from the \(-1\) in the older January exam problem.</p>`
    },
    {
      id:'ferace-pulse', topic:'wave', title:'Square pulse: moving characteristic regions', source:ferace('24–26',6), cards:['Q5'], rooms:['regions','profile','domain-dependence'],
      connection:'Turn the formula in Q5 into a spacetime picture and fixed-time profiles.',
      statement:R`<p><strong>Ferace, wave Exercise 2.</strong> Solve \(u_{tt}-u_{xx}=0\) on the line with zero initial velocity and \(g(x)=1\) for \(|x|<1\), \(g(x)=0\) for \(|x|>1\). Describe the regions separated by the characteristics.</p><p>The sheet does not assign values at \(x=\pm1\); describe the solution away from the outgoing jump lines.</p>`,
      hint:R`<p>Write \(u=\tfrac12[g(x+t)+g(x-t)]\). Each translated pulse contributes either \(0\) or \(1/2\).</p>`,
      answer:R`\[u(x,t)=\tfrac12\mathbf1_{\{|x+t|<1\}}+\tfrac12\mathbf1_{\{|x-t|<1\}}.\]<p>There are four jump lines: \(x=-1-t,1-t,-1+t,1+t\). For \(0<t<1\), the value is \(1\) on the overlap \((-1+t,1-t)\), \(1/2\) on the two non-overlapping wings, and \(0\) elsewhere. At \(t=1\) the overlap disappears; for \(t>1\), two disjoint pulses of height \(1/2\) travel apart.</p><p>This is a distributional solution, classical away from those lines. Values assigned on the jump lines depend on an endpoint convention and do not change the distributional solution.</p>`
    },
    {
      id:'tutoring-modes', topic:'wave', title:'Fixed string: three explicit Fourier modes', source:tutoring(1), cards:['Q4','Q6'], rooms:['interval','energy-wave'],
      connection:'Use the string model and endpoint conditions to find a solution, then apply Q6 to prove it is unique.',
      statement:R`<p><strong>Tutoring, first exercise.</strong> By separation of variables, solve \(u_{tt}-9u_{xx}=0\) for \(0<x<\pi\), \(t>0\), with \(u(0,t)=u(\pi,t)=0\), \(u(x,0)=2\sin x-\sin3x\), and \(u_t(x,0)=\sin4x\).</p>`,
      hint:R`<p>The wave speed is \(3\). Dirichlet eigenfunctions are \(\sin nx\), with temporal frequency \(3n\). Divide each velocity coefficient by its temporal frequency.</p>`,
      answer:R`<p>Write \(u=\sum_{n\ge1}[A_n\cos(3nt)+B_n\sin(3nt)]\sin nx\). The displacement gives \(A_1=2,A_3=-1\), all others zero. Since \(u_t(x,0)=\sum3nB_n\sin nx\), the velocity gives \(B_4=1/12\). Hence</p>\[\boxed{u=2\cos3t\sin x-\cos9t\sin3x+\tfrac1{12}\sin12t\sin4x.}\]<p>Each mode satisfies the PDE and zero endpoint data. Checking \(t=0\) verifies both initial conditions; the energy proof in Q6 establishes uniqueness.</p>`
    },
    {
      id:'tutoring-series', topic:'wave', title:'Fixed string: a polynomial initial velocity', source:tutoring(1), cards:['Q6'], rooms:['interval','basis-choice','energy-wave'],
      connection:'Practise Fourier coefficients and use energy uniqueness to finish the existence calculation.',
      statement:R`<p><strong>Tutoring, second exercise.</strong> Solve the same fixed-end problem \(u_{tt}-9u_{xx}=0\) on \((0,\pi)\), with \(u(x,0)=2\sin x-\sin3x\) and \(u_t(x,0)=x(\pi-x)\), by separation of variables.</p>`,
      hint:R`<p>Compute \(b_n=(2/\pi)\int_0^\pi x(\pi-x)\sin nx\,dx\) by two integrations by parts. The solution uses \(b_n/(3n)\), not \(b_n\), as the sine-in-time coefficient.</p>`,
      answer:R`<p>Let \(I_n=\int_0^\pi x(\pi-x)\sin nx\,dx\). The boundary terms from the polynomial and from \(\sin nx\) vanish. Since the polynomial’s second derivative is \(-2\),</p>\[I_n=\frac2{n^2}\int_0^\pi\sin nx\,dx=\frac{2(1-(-1)^n)}{n^3},\quad b_n=\frac{4(1-(-1)^n)}{\pi n^3}.\]<p>Therefore</p>\[u=2\cos3t\sin x-\cos9t\sin3x+\sum_{n=1}^{\infty}\frac{4(1-(-1)^n)}{3\pi n^4}\sin3nt\sin nx.\]<p>Only odd velocity modes occur. The \(n^{-4}\) solution coefficients make all second derivative series absolutely and uniformly convergent; the velocity sine series recovers the polynomial. Q6 gives uniqueness.</p>`
    },
    {
      id:'tutoring-half-line', topic:'wave', title:'Moving endpoint: lift and reflect', source:tutoring(2), cards:['Q5','Q6'], rooms:['lift','reflection','quarter-plane'],
      connection:'Apply the reflection follow-up to Q5; distinguish a half-line, piecewise-classical solution from Q6’s finite-interval theorem.',
      statement:R`<p><strong>Tutoring, P1.</strong> Solve \(u_{tt}-9u_{xx}=0\) for \(x>0,t>0\), with \(u(x,0)=3x\), \(u_t(x,0)=0\), and \(u(0,t)=t\).</p>`,
      hint:R`<p>Set \(v=u-t\). Its boundary value is zero, initial displacement is \(3x\), and initial velocity is \(-1\). Extend those data oddly and separate \(x>3t\) from \(0<x<3t\).</p>`,
      answer:R`<p>The odd extensions are \(\phi_o(x)=3x\) and \(\psi_o(x)=-\operatorname{sgn}x\). Thus</p>\[u(x,t)=t+3x-\tfrac16\int_{x-3t}^{x+3t}\operatorname{sgn}y\,dy=\begin{cases}3x,&x\ge3t,\\t+\dfrac83x,&0<x<3t.\end{cases}\]<p>For \(x>3t\), the integral is \(6t\); for \(x<3t\), it is \(2x\). Both formulas agree on \(x=3t\), and \(u(0,t)=t\).</p><p><strong>Regularity check:</strong> the boundary derivative at the corner is \(1\), while the initial velocity tends to \(0\). There is no globally \(C^1\) solution up to the corner: the formula has a derivative jump along \(x=3t\) and is classical on each side.</p>`
    },
    {
      id:'tutoring-steps', topic:'wave', title:'Three-level displacement with nonzero velocity', source:tutoring(2), cards:['Q5'], rooms:['dalembert','regions','profile'],
      connection:'Keep both parts of d’Alembert: the translated step data and the velocity integral.',
      statement:R`<p><strong>Tutoring, P2.</strong> On the whole line, solve \(u_{tt}-4u_{xx}=0\), with \(u_t(x,0)=2x\) and</p>\[u(x,0)=g(x)=\begin{cases}3,&x\le-1,\\1,&-1<x\le1,\\-1,&x>1.\end{cases}\]`,
      hint:R`<p>Use \(c=2\). The discontinuities travel on \(x\pm2t=\pm1\). Evaluate the integral of \(2y\) before making a region table.</p>`,
      answer:R`\[\boxed{u(x,t)=\tfrac12[g(x+2t)+g(x-2t)]+2xt.}\]<p>Indeed, \((1/4)\int_{x-2t}^{x+2t}2y\,dy=2xt\). The four characteristic lines determine where each argument of \(g\) lies in its three-level definition. Use the printed endpoint conventions if assigning values exactly on a jump line.</p><p>The formula is distributional globally and classical off the characteristic jumps. Away from the initial discontinuities, \(u(x,0)=g(x)\) and \(u_t(x,0)=2x\).</p>`
    },
    {
      id:'tutoring-forced', topic:'wave', title:'A travelling source: Duhamel and resonance', source:tutoring(2), cards:['Q5'], rooms:['forced','dalembert'],
      connection:'Use the 4 December Duhamel follow-up and check that the forcing contribution has zero initial data.',
      statement:R`<p><strong>Tutoring, P3.</strong> Solve \(u_{tt}-4u_{xx}=\cos(x-2t)\) on \(\mathbb R\), for \(t>0\), with \(u(x,0)=e^{-x^2}\) and \(u_t(x,0)=\sin x\).</p>`,
      hint:R`<p>Compute the homogeneous solution with \(c=2\). For the forcing, either integrate the Duhamel triangle or try a multiple of \(t\sin(x-2t)\) and correct its initial velocity.</p>`,
      answer:R`<p>The homogeneous initial-data contribution is</p>\[u_h=\tfrac12\bigl[e^{-(x+2t)^2}+e^{-(x-2t)^2}\bigr]+\tfrac12\sin x\sin2t.\]<p>For \(L=\partial_t^2-4\partial_x^2\), \(L[t\sin(x-2t)]=-4\cos(x-2t)\). Therefore a particular solution is \(-t\sin(x-2t)/4\). It has initial velocity \(-\sin x/4\), so correct that with a homogeneous wave:</p>\[v=-\tfrac t4\sin(x-2t)+\tfrac18\sin x\sin2t.\]<p>Now \(v(0,x)=v_t(0,x)=0\) and \(Lv=\cos(x-2t)\). The answer is \(\boxed{u=u_h+v}\). The linearly growing factor comes from the source travelling at the characteristic speed.</p>`
    },
    {
      id:'tutoring-piecewise-half-line', topic:'wave', title:'Moving endpoint with piecewise initial velocity', source:tutoring(2), cards:['Q5','Q6'], rooms:['lift','reflection','regions'],
      connection:'Combine boundary lifting, odd reflection and a piecewise antiderivative; check corner compatibility.',
      statement:R`<p><strong>Tutoring, P4.</strong> Solve \(u_{tt}-u_{xx}=0\) for \(x>0,t>0\), with \(u(x,0)=0\), \(u(0,t)=2t\), and</p>\[u_t(x,0)=h(x)=\begin{cases}1,&0\le x<4,\\x-3,&x\ge4.\end{cases}\]`,
      hint:R`<p>Lift \(2t\), so the remaining velocity is \(q=h-2\). Oddly extend \(q\). An antiderivative of that odd extension is even.</p>`,
      answer:R`<p>Let \(v=u-2t\). It has zero displacement and boundary value, and initial velocity \(q(x)=-1\) for \(0<x<4\), \(q(x)=x-5\) for \(x\ge4\). Define, for \(r\ge0\),</p>\[J(r)=\int_0^r q(s)\,ds=-r+\tfrac12(r-4)_+^2,\qquad z_+=\max(z,0).\]<p>An antiderivative of the odd extension \(q_o\) is \(J(|y|)\). Hence reflection and d’Alembert give</p>\[\boxed{u(x,t)=2t+\tfrac12\bigl[J(x+t)-J(|x-t|)\bigr].}\]<p>At \(x=0\), the bracket vanishes; at \(t=0\), \(u=0\), while \(u_t=2+J'(x)=h(x)\). Splitting at \(x=t\) and \(x\pm t=4\) gives elementary polynomial pieces.</p><p><strong>Regularity check:</strong> the boundary velocity is \(2\), but \(h(0+)=1\). Thus a derivative jump propagates along \(x=t\); this is a piecewise-classical solution, not a classical solution on the whole closed quarter-plane.</p>`
    },
    {
      id:'session-finite-neumann', topic:'wave', session:1, title:'Finite string, free ends: match the modes', source:session(1), cards:['Q6'], rooms:['interval','neumann-wave'],
      connection:'Checklist: no source, finite string, Neumann at both ends → cosine series plus a drifting mean. The data are already modes, so only matching is needed.',
      statement:R`<p><strong>Problem session, Ex. 1.</strong> Solve \(u_{tt}-4u_{xx}=0\) with \(u(0,x)=\cos(2x)\), \(u_t(0,x)=3-\cos(4x)\).</p><p class="subtle">The board gives no interval; the cosines and the class note “homogeneous Neumann BC” mean \(x\in(0,\pi)\) with \(u_x=0\) at both ends.</p>`,
      hint:R`<p>\(c=2\), \(l=\pi\), so mode \(k\) is \(\cos(kx)\) with frequency \(\omega_k=2k\). Write \(u=A_0+B_0t+\sum_k[A_k\cos2kt+B_k\sin2kt]\cos kx\). At \(t=0\), differentiating \(\sin2kt\) brings out a factor \(2k\).</p>`,
      answer:R`<p>Displacement: \(A_0+\sum A_k\cos kx=\cos2x\) gives \(A_2=1\), all others 0.</p><p>Velocity: \(B_0+\sum 2kB_k\cos kx=3-\cos4x\) gives \(B_0=3\) and \(8B_4=-1\), so \(B_4=-\tfrac18\).</p>\[\boxed{u(t,x)=3t+\cos(4t)\cos(2x)-\tfrac18\sin(8t)\cos(4x)}\]<p><strong>Check (sympy):</strong> it solves the PDE, both initial conditions and \(u_x=0\) at \(0,\pi\). The board wrote \(-\sin(8t)\cos(4x)\), forgetting to divide by \(\omega_4=8\): that is the trap.</p>`
    },
    {
      id:'session-infinite-source', topic:'wave', session:2, title:'Infinite string with a source: d’Alembert + Duhamel', source:session(2), cards:['Q5'], rooms:['dalembert','forced'],
      connection:'Checklist: source, infinite string, no boundary → d’Alembert for the data plus the Duhamel double integral.',
      statement:R`<p><strong>Problem session, Ex. 2.</strong> Solve \(u_{tt}-c^2u_{xx}=x\) for \(t>0\), \(x\in\mathbb R\), with \(u(0,x)=\tfrac{x^2}{2}\) and \(u_t(0,x)=\sin x\).</p>`,
      hint:R`<p>Three terms: the average of \(g(x\pm ct)\), \(\frac1{2c}\int_{x-ct}^{x+ct}\sin y\,dy\), and \(\frac1{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}y\,dy\,ds\). In the inner integral, \(\int y\,dy\) over a symmetric interval around \(x\) is \(x\) times its length.</p>`,
      answer:R`<ol><li>\(\tfrac14[(x-ct)^2+(x+ct)^2]=\tfrac12(x^2+c^2t^2)\).</li><li>\(\frac1{2c}[\cos(x-ct)-\cos(x+ct)]=\frac1c\sin(ct)\sin x\).</li><li>The inner integral is \(x\cdot2c(t-s)\), so \(\frac1{2c}\int_0^t2cx(t-s)\,ds=\frac{xt^2}2\).</li></ol>\[\boxed{u(t,x)=\frac{x^2+c^2t^2}{2}+\frac1c\sin(ct)\sin x+\frac{xt^2}{2}}\]<p><strong>Check (sympy):</strong> \(u_{tt}-c^2u_{xx}=x\) and both initial conditions hold.</p>`
    },
    {
      id:'session-tent', topic:'wave', session:3, title:'Tent profile: regions and a sketch', source:session(3), cards:['Q5'], rooms:['regions','profile','domain-dependence'],
      connection:'Piecewise data, zero velocity: draw the characteristic lines through the corners of g, then sketch two half-height copies moving apart.',
      statement:R`<p><strong>Problem session, Ex. 3.</strong> Solve \(u_{tt}-u_{xx}=0\), \(t>0\), \(x\in\mathbb R\), with \(u_t(0,x)=0\) and</p>\[u(0,x)=\begin{cases}1-|x|,&|x|\le1\\0,&|x|>1.\end{cases}\]<p>Find the solution and sketch it at \(t=\tfrac12\) and \(t=1\).</p>`,
      hint:R`<p>\(u=\tfrac12[g(x-t)+g(x+t)]\). The corners of \(g\) are at \(-1,0,1\): draw \(x\pm t=-1,0,1\). Where both shifted copies are inside \([-1,1]\) you get both tents; where one is outside it contributes 0.</p>`,
      answer:R`<p>Inside the band where both \(|x-t|\le1\) and \(|x+t|\le1\): \(u=1-\tfrac12(|x+t|+|x-t|)\). Where only \(|x+t|\le1\): \(u=\tfrac12-\tfrac12|x+t|\). Where only \(|x-t|\le1\): \(u=\tfrac12-\tfrac12|x-t|\). Elsewhere \(u=0\).</p><p><strong>\(t=\tfrac12\):</strong> a trapezoid: flat at height \(\tfrac12\) on \([-\tfrac12,\tfrac12]\), straight down to 0 at \(\pm\tfrac32\).</p><p><strong>\(t=1\):</strong> two tents of height \(\tfrac12\), peaks at \(\pm1\), supported on \([-2,0]\) and \([0,2]\), touching 0 at \(x=0\). For \(t>1\) they separate.</p>`
    },
    {
      id:'session-half-line', topic:'wave', session:4, title:'Half-line: odd vs even extension', source:session(4), cards:['Q5'], rooms:['reflection','dalembert'],
      connection:'Checklist: no source, half-line → extend the data (odd for a fixed end, even for a free end) and apply d’Alembert. Homework, solved in class on Friday 11 Dec.',
      statement:R`<p><strong>Problem session, Ex. 4 (homework).</strong> Solve \(u_{tt}-c^2u_{xx}=0\) for \(t>0\), \(x>0\), with \(u(0,x)=xe^{-x}\), \(u_t(0,x)=0\). When extending to \(\mathbb R\), consider both Dirichlet and Neumann boundary conditions at \(x=0\).</p>`,
      hint:R`<p>The odd extension of \(xe^{-x}\) is \(xe^{-|x|}\); the even one is \(|x|e^{-|x|}\). With \(h=0\) only the \(g\)-part of d’Alembert is left.</p>`,
      answer:R`<p><strong>Dirichlet</strong> \(u(t,0)=0\), odd extension:</p>\[u(t,x)=\tfrac12\Big[(x-ct)e^{-|x-ct|}+(x+ct)e^{-(x+ct)}\Big].\]<p><strong>Neumann</strong> \(u_x(t,0)=0\), even extension:</p>\[u(t,x)=\tfrac12\Big[|x-ct|\,e^{-|x-ct|}+(x+ct)e^{-(x+ct)}\Big].\]<p>For \(x\ge ct\) both are plain d’Alembert; they differ only where \(x<ct\), after the echo has come back from the wall: flipped (Dirichlet) or upright (Neumann).</p><p><strong>Check (sympy):</strong> both solve the PDE in each region and meet their boundary condition. Remark: \(g(0)=0\) fits Dirichlet, but \(g'(0)=1\neq0\), so the Neumann solution has a corner along \(x=ct\) (a weak solution there).</p>`
    },
    {
      id:'session-neumann-series', topic:'wave', session:5, title:'Finite string, free ends: coefficients by integrals', source:session(5), cards:['Q6'], rooms:['interval','neumann-wave'],
      connection:'Same checklist answer as Ex. 1, but the data are not cosine modes, so the coefficients come from integrals.',
      statement:R`<p><strong>Problem session, Ex. 5 (homework).</strong> Solve \(u_{tt}-c^2u_{xx}=0\), \(t>0\), \(x\in(0,l)\), with \(u_x(t,0)=u_x(t,l)=0\), \(u(0,x)=\sin\frac{\pi x}{l}\), \(u_t(0,x)=x\).</p>`,
      hint:R`<p>Cosine series with \(\omega_n=\frac{n\pi c}{l}\). Means first: \(A_0=\frac1l\int_0^l\sin\frac{\pi x}{l}dx\), \(B_0=\frac1l\int_0^lx\,dx\). For \(A_n\), use \(2\sin a\cos b=\sin(a+b)+\sin(a-b)\); for \(B_n\), integrate by parts.</p>`,
      answer:R`<p>\(A_0=\frac2\pi\), \(B_0=\frac l2\). For \(n\ge1\): \(A_n=-\frac{4}{\pi(n^2-1)}\) for even \(n\), \(0\) for odd \(n\); \(\omega_nB_n=\frac{2l}{n^2\pi^2}((-1)^n-1)\), so \(B_n=-\frac{4l^2}{c\pi^3n^3}\) for odd \(n\), 0 for even \(n\).</p>\[\boxed{u=\frac2\pi+\frac l2t-\sum_{n\text{ even}}\frac{4}{\pi(n^2-1)}\cos\tfrac{n\pi ct}{l}\cos\tfrac{n\pi x}{l}-\sum_{n\text{ odd}}\frac{4l^2}{c\pi^3n^3}\sin\tfrac{n\pi ct}{l}\cos\tfrac{n\pi x}{l}}\]<p><strong>Check (sympy):</strong> coefficients \(n\le6\) computed by integration. The \(\frac l2t\) term is the free string drifting: its mean velocity is \(\frac l2\).</p>`
    }
  ];
  // HTML must not interpret a TeX inequality as a tag.
  for (const p of window.APDE_PRACTICE) for (const field of ['statement','hint','answer']) {
    p[field] = p[field].replace(/\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g, tex => tex.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'));
  }
})();
