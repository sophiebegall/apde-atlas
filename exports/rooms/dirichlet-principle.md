<!-- exported from the atlas: room "dirichlet-principle" (single room), 2026-12-18 -->

# Dirichlet’s principle, and Riemann’s gap

*`dirichlet-principle` · Overview · §5.2 · Riemann 1851 · Weierstrass 1870 · Hilbert 1900 · Background reading*

> Minimise that energy and you get the solution. Riemann thought this was obvious. It wasn’t.

There is a variational way to see the whole chapter: among all functions with the given boundary values, the [harmonic](./harmonic.md) one is the unique minimiser of the Dirichlet energy $\int_D|\nabla u|^2$. The soap film is not merely harmonic by accident — it is harmonic *because* it minimises stretching.

Riemann built much of his [complex analysis](./complex.md) on this, arguing that a minimum must exist because the energy is non-negative. Weierstrass objected in 1870: being bounded below is not the same as attaining a minimum, and he produced a variational problem where no minimiser exists. A central piece of 19th-century analysis was suddenly unsupported.

Hilbert repaired the principle around 1900, and the repair — find a minimising sequence, prove it converges in the right function space, show the limit is a genuine solution — grew into Sobolev spaces, weak solutions, and the direct method of the calculus of variations. One of the places where "is this intuitive argument actually valid?" reshaped a whole field.

**Precisely.** If $u$ is harmonic in $D$ with $u=g$ on $\partial D$, and $w=g$ on $\partial D$, then $\int_D|\nabla u|^2\le\int_D|\nabla w|^2$, with equality only for $w=u$. Write $w=u+\varphi$ with $\varphi|_{\partial D}=0$: the cross term $\int\nabla u\cdot\nabla\varphi=-\int\varphi\Delta u=0$, so $\int|\nabla w|^2=\int|\nabla u|^2+\int|\nabla\varphi|^2$.

**Example.** The same principle is why finite-element methods work: minimise the energy over a finite-dimensional space of candidates and you get an approximate harmonic function.

**Came from:** [The energy argument](./energy-laplace.md)
