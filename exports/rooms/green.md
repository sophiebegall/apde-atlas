<!-- exported from the atlas: room "green" (single room), 2026-12-18 -->

# Green’s function: the boundary as a mirror

*`green` · Definition · §5.1 · §5.9 · Lecture notes (typed)*

> A point source in a room with walls. Green worked this out in a mill in Nottingham.

$\Gamma$ solves the point-source problem but knows nothing about walls. Green's idea: keep the [point source](./fundamental.md), then add a [harmonic](./harmonic.md) correction chosen so that the sum vanishes on the boundary. The corrected object $G$ is the field of a unit source in a *grounded* container — and with it you can write the solution of the whole boundary-value problem as an integral.

Two things are worth pausing on. First, $G$ depends only on the domain, not on the data: compute it once, and every source and every boundary condition on that domain becomes an integral. Second, $G$ is symmetric, $G(x,y)=G(y,x)$ — the field at $y$ due to a source at $x$ equals the field at $x$ due to a source at $y$. That reciprocity is a genuine physical law (Green's reciprocity), and the proof is a clean application of the divergence theorem.

The catch is that building $G$ requires solving a Dirichlet problem — which is what you wanted in the first place. Hence the special geometries where a trick does it for you.

**Precisely.** $G(x,y)=\Gamma(y-x)-\phi^x(y)$, where $\Delta\phi^x=0$ in $\Omega$ and $\phi^x=\Gamma(\cdot-x)$ on $\partial\Omega$. Then for $-\Delta u=f$, $u=g$ on $\partial\Omega$:

$$u(x)=\int_\Omega G(x,y)f(y)\,dy-\int_{\partial\Omega}g(y)\,\partial_\nu G(x,y)\,dS(y).$$

**Example.** George Green published this in 1828, privately, in Nottingham; it was rediscovered by Kelvin five years after Green's death and has been in every physics course since.

**Came from:** [The fundamental solution Γ](./fundamental.md)

**Doors from here:** [The method of images](./images.md)
