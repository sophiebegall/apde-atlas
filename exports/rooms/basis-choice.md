<!-- exported from the atlas: room "basis-choice" (single room), 2026-12-18 -->

# Which sides choose the basis

*`basis-choice` · Overview · §5.3 · Tutoring pp. 12–15 vs Dec-25 Q2 · Tutoring 26 Nov 2026*

> Sines or cosines? The boundary decides, not the equation.

The [eigenfunctions](./sep-polar.md) are not a property of the equation; they are a property of the *boundary conditions*. The sides carrying zero data define the eigenvalue problem, and the remaining sides merely supply coefficients.

Zero values at both ends admits $\sin$: a mode must vanish where the string is pinned. Zero slopes admits $\cos$, and crucially also the constant mode $n=0$ — a uniform state is compatible with insulated walls but not with cold ones. Mixed conditions give half-integer modes.

One geometry, two bases, depending on one line of the problem statement. It is the quickest thing to get backwards and the quickest thing to check.

**Precisely.** Homogeneous Dirichlet $\Rightarrow\sin(n\pi x/a)$, $n\ge1$; homogeneous Neumann $\Rightarrow\cos(n\pi x/a)$, $n\ge0$; mixed $\Rightarrow\sin\big((n+\tfrac12)\pi x/a\big)$.

**Example.** The tutoring square (zeros on the vertical sides → sines) and Dec-25 Q2 (zero normal derivative there → cosines, plus a constant mode) are the same picture with different edges.

**Came from:** [Rectangles](./sep-rect.md)
