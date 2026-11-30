// Discoverable derivations for the rabbit hole, revealed in layers:
//   idea → step claims, one at a time → each step's detail on demand.
// `exam` names where this derivation was actually asked on a Part II paper ('' = not yet seen).
(function () {
  const R = String.raw;
  const dive = (id, text) => `<a href="#" class="rh-link rh-dive" data-link="${id}">${text} ↓</a>`;

  const proofs = {
    radial: {
      exam: 'Dec-25 Q1(a) · 3 pts · Mock 1 Q1(a) · 3 pts',
      idea: R`<p>A radial function has only one variable left, so \(\Delta u=0\) becomes an ODE. And \(v\) itself never appears in it — only \(v'\) and \(v''\) — so it is really a <em>first-order</em> equation for \(v'\). Solve it, integrate once, done. The \(\log\) in two dimensions is nothing deeper than \(\int r^{-1}\,dr\).</p>`,
      steps: [
        { claim: R`Compute \(\Delta u\) for \(u(x)=v(|x|)\).`,
          detail: R`<p>With \(r=|x|\), \(\partial r/\partial x_i=x_i/r\), so \(u_{x_i}=v'(r)x_i/r\) and \[u_{x_ix_i}=\Big(\frac1r-\frac{x_i^2}{r^3}\Big)v'(r)+\frac{x_i^2}{r^2}v''(r).\] Summing over \(i\) and using \(\sum x_i^2=r^2\): \[\Delta u=\frac nr v'-\frac1rv'+v''=v''+\frac{n-1}{r}v'.\]</p>` },
        { claim: R`Solve \(v''+\frac{n-1}{r}v'=0\) as a first-order equation in \(v'\).`,
          detail: R`<p>For \(v'\ne0\), \(\frac{v''}{v'}=-\frac{n-1}{r}\), i.e. \(\big(\log|v'|\big)'=(1-n)(\log r)'\). Hence \(\log|v'|=(1-n)\log r+\text{const}\) and \[v'(r)=\frac{a}{r^{n-1}},\qquad r>0.\]</p>` },
        { claim: R`Integrate once; the case \(n=2\) is the special one.`,
          detail: R`<p>\[v(r)=\begin{cases}b\log r+c,& n=2\ (\text{exponent }-1),\\[1mm] \dfrac{b}{r^{n-2}}+c,& n\ge3.\end{cases}\] Constants \(v\equiv c\) are the trivial radial solutions (\(a=0\)).</p>` },
        { claim: R`Normalise to get Γ.`,
          detail: R`<p>Choosing \(b\) so that the outward flux through every sphere is \(1\) gives \(\Gamma=-\frac{1}{2\pi}\log|x|\) for \(n=2\) and \(\Gamma=\frac{1}{n(n-2)\alpha(n)}|x|^{2-n}\) for \(n\ge3\), i.e. \(\frac{1}{4\pi|x|}\) when \(n=3\). Then \(-\Delta\Gamma=\delta_0\). ${dive('fundamental', 'The fundamental solution')}</p>` },
      ],
    },
    uniqueness: {
      exam: 'Jan-26 Q1(a) · 2 pts · Mock 0 Q1(a) · 2 pts',
      idea: R`<p>Subtract the two solutions. The difference is harmonic and vanishes on the boundary — and a harmonic function on a bounded domain takes its largest and smallest values on the boundary. Both are \(0\), so the difference is squeezed to \(0\).</p>`,
      steps: [
        { claim: R`Set \(w=u_1-u_2\): harmonic, zero boundary data.`,
          detail: R`<p>Laplace's equation is linear, so \(\Delta w=0\) in \(D\) and \(w=g-g=0\) on \(\partial D\), with \(w\in C^2(D)\cap C(\overline D)\).</p>` },
        { claim: R`Apply the weak maximum principle twice.`,
          detail: R`<p>\(\max_{\overline D}w=\max_{\partial D}w=0\), and applying the same to \(-w\) (also harmonic) gives \(\min_{\overline D}w=0\). Hence \(w\equiv0\). ${dive('maxprinciple', 'Why the maximum sits on the boundary')}</p>` },
        { claim: R`Where boundedness of \(D\) was used.`,
          detail: R`<p>On an unbounded domain \(\overline D\) is not compact and the maximum need not be attained — uniqueness then needs an extra condition at infinity. Say this sentence: it is often the difference between 1 and 2 marks.</p><p>Alternative route with the same hypotheses: ${dive('energy-laplace', 'the energy argument')}.</p>` },
      ],
    },
    'sep-polar': {
      exam: 'Jan-26 Q1(b) · 6 pts ("giving a complete description of the method")',
      idea: R`<p>Try \(v=f(r)g(\theta)\). The polar Laplacian splits into one ODE in \(r\) and one in \(\theta\). The angular one lives on a circle, so periodicity — not a boundary condition — forces \(\lambda=n^2\). The radial one is scale-invariant, so its solutions are powers of \(r\).</p>`,
      steps: [
        { claim: R`Separate: \(\dfrac{r^2f''+rf'}{f}=-\dfrac{g''}{g}=\lambda\).`,
          detail: R`<p>Insert \(v=fg\) into \(v_{rr}+\frac1rv_r+\frac1{r^2}v_{\theta\theta}=0\) and multiply by \(r^2/(fg)\). The two sides depend on different variables, so both equal a constant \(\lambda\).</p>` },
        { claim: R`Periodicity quantises λ to \(n^2\).`,
          detail: R`<p>\(g''+\lambda g=0\) with \(g(-\pi)=g(\pi)\), \(g'(-\pi)=g'(\pi)\). Negative \(\lambda\) gives exponentials, which cannot be periodic; \(\lambda=\mu^2\ge0\) gives \(g=A\cos\mu\theta+B\sin\mu\theta\), and matching at \(\pm\pi\) forces \(\sin(\mu\pi)=0\), i.e. \(\mu=n\in\mathbb N\). So \(g_n=A_n\cos n\theta+B_n\sin n\theta\), with \(n=0\) the constants.</p>` },
        { claim: R`The radial Euler equation gives \(r^{\pm n}\) and \(\log r\).`,
          detail: R`<p>\(r^2f''+rf'-n^2f=0\). Substituting \(s=\log r\), \(F(s)=f(e^s)\), gives \(F''-n^2F=0\): for \(n\ge1\), \(F=Ae^{-ns}+Be^{ns}\), i.e. \(f_n=Ar^{-n}+Br^n\); for \(n=0\), \(F=A_0s+B_0\), i.e. \(f_0=A\log r+B\).</p>` },
        { claim: R`Discard what is singular inside the domain.`,
          detail: R`<p>On a disk, \(f\) must be defined at \(r=0\), killing \(r^{-n}\) and \(\log r\). On an annulus nothing is killed. ${dive('origin-test', 'Is the origin in the domain?')}</p>` },
        { claim: R`Fit the boundary data mode by mode.`,
          detail: R`<p>Expand the boundary function(s) in Fourier series in \(\theta\) and match coefficients: one equation per circle per mode. ${dive('annulus', 'The annulus system')}</p>` },
      ],
    },
    dalembert: {
      exam: 'Jan-26 Q2(a) · 3 pts · Mock 0 Q3 · 3 pts',
      idea: R`<p>Factorise \(\partial_{tt}-c^2\partial_{xx}=(\partial_t-c\partial_x)(\partial_t+c\partial_x)\). So the wave equation is two transport equations in a row, and you already know how to solve those. Doing them one after the other, then matching the initial data, produces the formula.</p>`,
      steps: [
        { claim: R`Set \(v=u_t+cu_x\); then \(v_t-cv_x=0\), so \(v=\psi(x+ct)\).`,
          detail: R`<p>The factorisation says \((\partial_t-c\partial_x)v=0\). A left-going transport equation has general solution \(v(x,t)=\psi(x+ct)\) for an arbitrary differentiable ψ. ${dive('factorisation', 'The factorisation')}</p>` },
        { claim: R`Solve \(u_t+cu_x=\psi(x+ct)\) by characteristics.`,
          detail: R`<p>With \(w_t+cw_x=f\), \(w(x,0)=\varphi\): \(w=\varphi(x-ct)+\int_0^tf(x-c(t-s),s)\,ds\). Here \[u(x,t)=\varphi(x-ct)+\int_0^t\psi\big(x-c(t-s)+cs\big)ds.\]</p>` },
        { claim: R`Change variables in the integral.`,
          detail: R`<p>Put \(y=x-ct+2cs\), so \(dy=2c\,ds\) and \(y\) runs from \(x-ct\) to \(x+ct\): \[u(x,t)=\varphi(x-ct)+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy.\]</p>` },
        { claim: R`Match the initial data: \(\varphi=g\), \(\psi=h+cg'\).`,
          detail: R`<p>\(u(x,0)=\varphi(x)=g(x)\). Differentiating in \(t\) at \(t=0\): \(u_t(x,0)=\psi(x)-c\varphi'(x)=h(x)\), so \(\psi=h+cg'\). (The notes print \(h-cg'\) here and then use \(h+cg'\); the sign from \(\psi-c\varphi'=h\) is the plus.)</p>` },
        { claim: R`Substitute and simplify.`,
          detail: R`<p>\[u=g(x-ct)+\frac{1}{2c}\int_{x-ct}^{x+ct}\!\big(h(y)+cg'(y)\big)dy=\frac{g(x-ct)+g(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}\!h(y)\,dy,\] using \(\frac12\big(g(x+ct)-g(x-ct)\big)=\frac{1}{2}\int_{x-ct}^{x+ct}g'\). For the parallelogram law, write \(u=F(x+ct)+G(x-ct)\): ${dive('parallelogram', 'the four-vertex identity')}.</p>` },
      ],
    },
    reflection: {
      exam: 'Dec-25 Q3(a) · 3 pts — describe the method',
      idea: R`<p>d'Alembert needs data on the whole line, but you only have \(x>0\). Invent the missing half so that the solution is <em>automatically</em> zero at \(x=0\): extend the data oddly. An odd function vanishes at the origin, and oddness is preserved by the wave equation, so the wall condition holds for free.</p>`,
      steps: [
        { claim: R`Extend the data oddly to all of \(\mathbb R\).`,
          detail: R`<p>\(\tilde g(x)=g(x)\) for \(x>0\), \(\tilde g(x)=-g(-x)\) for \(x<0\), \(\tilde g(0)=0\); same for \(h\). For this to give a genuine \(C^2\) solution one needs compatibility at the corner, \(g(0)=h(0)=0\).</p>` },
        { claim: R`Solve the whole-line problem by d'Alembert.`,
          detail: R`<p>\(\tilde u=\frac12\big(\tilde g(x-ct)+\tilde g(x+ct)\big)+\frac{1}{2c}\int_{x-ct}^{x+ct}\tilde h\). ${dive('dalembert', "d'Alembert's formula")}</p>` },
        { claim: R`Check that \(\tilde u\) is odd in \(x\), hence \(\tilde u(0,t)=0\).`,
          detail: R`<p>Replace \(x\) by \(-x\): the two \(\tilde g\) terms swap and change sign, and the integral of an odd \(\tilde h\) over the reflected interval changes sign. So \(\tilde u(-x,t)=-\tilde u(x,t)\), and at \(x=0\) this forces \(\tilde u(0,t)=0\).</p>` },
        { claim: R`Restrict to \(x>0\): that is the solution.`,
          detail: R`<p>\(u:=\tilde u|_{x>0}\) solves the equation, has the right data, and satisfies the boundary condition. Uniqueness for the half-line problem means this is <em>the</em> solution.</p><p>Neumann version: extend <strong>evenly</strong>; then \(\tilde u_x\) is odd, so \(u_x(0,t)=0\).</p>` },
        { claim: R`If \(u(0,t)\ne0\), lift it away first.`,
          detail: R`<p>Reflection only produces a zero wall, so subtract a function of \(t\) alone. ${dive('lift', 'Lifting the boundary data')}</p>` },
      ],
    },
    images: {
      exam: 'Mock 1 Q2(c) · 3 pts',
      idea: R`<p>You want a harmonic correction that equals Γ exactly on the boundary. Put a second, opposite source at the mirror point: every point of the mirror line is equidistant from the source and its image, so the two cancel there — and the image sits outside the domain, so it adds no singularity inside.</p>`,
      steps: [
        { claim: R`Reflect the source point across the boundary line.`,
          detail: R`<p>For \(\mathbb R^n_+=\{x_n>0\}\): \(\tilde x=(x_1,\dots,x_{n-1},-x_n)\). For \(\Omega=\{x<0\}\subset\mathbb R^2\) with source \((x_0,y_0)\): the image is \((-x_0,y_0)\).</p>` },
        { claim: R`Take \(\phi^x(y)=\Gamma(y-\tilde x)\) and check both requirements.`,
          detail: R`<p>On the boundary \(|y-\tilde x|=|y-x|\), so \(\phi^x=\Gamma(\cdot-x)\) there; and \(\tilde x\notin\Omega\), so \(\phi^x\) is harmonic in \(\Omega\).</p>` },
        { claim: R`Hence \(G(x,y)=\Gamma(y-x)-\Gamma(y-\tilde x)\).`,
          detail: R`<p>In two dimensions, \(G=-\frac{1}{2\pi}\log\dfrac{|y-x|}{|y-\tilde x|}\), which vanishes precisely where the two distances agree. ${dive('green', "Green's function and the representation formula")}</p>` },
        { claim: R`Differentiate for the boundary term.`,
          detail: R`<p>On \(\partial\mathbb R^n_+\), \(\partial_\nu G(x,y)=-\dfrac{2x_n}{n\alpha(n)|x-y|^n}\), giving the Poisson-kernel representation \(u(x)=\frac{2x_n}{n\alpha(n)}\int_{\partial\mathbb R^n_+}\frac{g(y)}{|x-y|^n}\,dS(y)\).</p>` },
      ],
    },
    meanvalue: {
      exam: '',
      idea: R`<p>Average \(u\) over a sphere of radius \(r\) around a fixed point and watch what happens as \(r\) grows. The derivative of that average is, by the divergence theorem, the total flux of \(\nabla u\) through the sphere — which is the integral of \(\Delta u\) inside, and therefore zero. So the average never changes with \(r\); shrink \(r\) to nothing and it must have been \(u(x)\) all along.</p>`,
      steps: [
        { claim: R`Write the spherical average as a function of the radius.`,
          detail: R`<p>Let \(\phi(r)=\fint_{\partial B_r(x)}u\,dS\). Rescaling \(y=x+rz\) with \(|z|=1\) gives \(\phi(r)=\fint_{\partial B_1(0)}u(x+rz)\,dS(z)\), which is differentiable in \(r\) and tends to \(u(x)\) as \(r\to0\) by continuity.</p>` },
        { claim: R`Differentiate: \(\phi'(r)=\frac{r}{n}\fint_{B_r(x)}\Delta u\,dy\).`,
          detail: R`<p>Differentiating under the integral, \(\phi'(r)=\fint_{\partial B_1}\nabla u(x+rz)\cdot z\,dS(z)=\fint_{\partial B_r(x)}\partial_\nu u\,dS\). The divergence theorem turns the flux into \(\fint_{\partial B_r}\partial_\nu u=\frac{r}{n}\fint_{B_r}\Delta u\).</p>` },
        { claim: R`Harmonic \(\Rightarrow\phi'\equiv0\Rightarrow\phi\equiv u(x)\).`,
          detail: R`<p>With \(\Delta u=0\) the derivative vanishes for every admissible \(r\), so \(\phi\) is constant; its limit at \(r\to0\) is \(u(x)\). Hence \(u(x)=\fint_{\partial B_r(x)}u\,dS\).</p>` },
        { claim: R`The solid-ball version follows by integrating over radii.`,
          detail: R`<p>\(\int_{B_r(x)}u\,dy=\int_0^r\Big(\int_{\partial B_s(x)}u\,dS\Big)ds=u(x)\int_0^r|\partial B_s|\,ds=u(x)|B_r|\), so \(u(x)=\fint_{B_r(x)}u\,dy\) too.</p>` },
        { claim: R`The converse holds as well.`,
          detail: R`<p>A continuous \(u\) with the mean-value property for all small balls is \(C^\infty\) and harmonic: if \(\Delta u(x)>0\) somewhere, then \(\phi'(r)>0\) for small \(r\) and the averages could not be constant. So this property can replace the equation as the definition. ${dive('maxprinciple', 'What it forces')}</p>` },
      ],
    },
    maxprinciple: {
      exam: '',
      idea: R`<p>A harmonic function equals the average of its values on any ball around the point. An interior maximum would have to be strictly larger than its own average — impossible unless the function is constant on that ball. Chaining balls across a connected domain spreads the constant everywhere.</p>`,
      steps: [
        { claim: R`Mean-value property: \(u(x)=\fint_{B_r(x)}u\).`,
          detail: R`<p>Proved from the divergence theorem: the spherical average \(\phi(r)=\fint_{\partial B_r(x)}u\) has \(\phi'(r)=\frac{r}{n}\fint_{B_r(x)}\Delta u=0\), so it is constant in \(r\) and equals \(u(x)\) as \(r\to0\).</p>` },
        { claim: R`An interior max forces \(u\) constant on a ball.`,
          detail: R`<p>If \(u(p)=M=\max u\) and \(u(y_0)<M\) for some \(y_0\in B_r(p)\), continuity gives a small ball around \(y_0\) where \(u<M\); then the average over \(B_r(p)\) is strictly below \(M\), contradicting \(u(p)=M\).</p>` },
        { claim: R`Chain balls to cover a connected domain (strong principle).`,
          detail: R`<p>Join \(p\) to any \(q\in D\) by overlapping balls inside \(D\); the argument propagates \(u=M\) along the chain, so \(u\equiv M\).</p>` },
        { claim: R`Weak principle on \(\overline D\).`,
          detail: R`<p>\(u\) continuous on the compact \(\overline D\) attains its max somewhere. Either it is on \(\partial D\), or it is interior and \(u\) is constant — in which case the boundary value is the same. Either way \(\max_{\overline D}u=\max_{\partial D}u\).</p>` },
      ],
    },
    parallelogram: {
      exam: 'Jan-26 Q2(a) · part of 3 pts',
      idea: R`<p>Every solution is \(u=F(x+ct)+G(x-ct)\). On a characteristic parallelogram, the two pairs of opposite vertices use exactly the same four characteristic coordinates, so the two sums of values agree.</p>`,
      steps: [
        { claim: R`Write \(u=F(x+ct)+G(x-ct)\).`,
          detail: R`<p>Immediate from d'Alembert: \(F(\xi)=\frac{g(\xi)}{2}+\frac{1}{2c}\int_0^\xi h\), \(G(\eta)=\frac{g(\eta)}{2}-\frac{1}{2c}\int_0^\eta h\).</p>` },
        { claim: R`Label the vertices by their characteristic coordinates.`,
          detail: R`<p>Let the sides lie on \(x-ct=\xi_1,\xi_2\) and \(x+ct=\xi_3,\xi_4\). Then \(A=(\xi_1,\xi_3)\), \(B=(\xi_2,\xi_3)\), \(C=(\xi_2,\xi_4)\), \(D=(\xi_1,\xi_4)\) in coordinates \((x-ct,\,x+ct)\).</p>` },
        { claim: R`Add opposite vertices.`,
          detail: R`<p>\(u(A)+u(C)=G(\xi_1)+F(\xi_3)+G(\xi_2)+F(\xi_4)\) and \(u(B)+u(D)=G(\xi_2)+F(\xi_3)+G(\xi_1)+F(\xi_4)\). The same four terms, so \(u(A)+u(C)=u(B)+u(D)\).</p>` },
      ],
    },
    'energy-wave': {
      exam: '',
      idea: R`<p>Multiply the equation by \(u_t\) and integrate: the result is the time derivative of kinetic plus tension energy, and what is left over is a boundary term that vanishes for fixed or free ends. No energy can leave, so the difference of two solutions with identical data carries zero energy forever.</p>`,
      steps: [
        { claim: R`Multiply by \(u_t\) and integrate over \((0,L)\).`,
          detail: R`<p>\(\int_0^L u_t(u_{tt}-c^2u_{xx})dx=0\). The first term is \(\frac{d}{dt}\int\frac{u_t^2}{2}\).</p>` },
        { claim: R`Integrate the second term by parts.`,
          detail: R`<p>\(-c^2\int_0^Lu_tu_{xx}=c^2\int_0^Lu_{tx}u_x-c^2\big[u_tu_x\big]_0^L=\frac{d}{dt}\int_0^L\frac{c^2u_x^2}{2}-c^2\big[u_tu_x\big]_0^L.\)</p>` },
        { claim: R`The boundary term vanishes for Dirichlet or Neumann ends.`,
          detail: R`<p>Fixed ends: \(u(0,t)=u(L,t)=0\Rightarrow u_t=0\) there. Free ends: \(u_x=0\) there. Either way \(E'(t)=0\).</p>` },
        { claim: R`Conclude uniqueness.`,
          detail: R`<p>For the difference of two solutions, \(E(0)=0\) and \(E\equiv0\), so \(u_t\equiv0\) and \(u_x\equiv0\); with zero initial data, \(u\equiv0\).</p>` },
      ],
    },
  };

  window.CT_PROOFS = proofs;
})();
