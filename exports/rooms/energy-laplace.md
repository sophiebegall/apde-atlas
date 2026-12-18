<!-- exported from the atlas: room "energy-laplace" (single room), 2026-12-18 -->

# The energy argument

*`energy-laplace` · Proposition · §5.2 · §5.5 · Lecture notes (typed)*

> A completely different proof of the same thing — by energy.

A second, entirely different route to the same [uniqueness](./uniqueness.md): multiply by the solution itself and integrate by parts. The boundary term dies on the data, and what remains is $\int|\nabla w|^2=0$ — a sum of squares that can only vanish if the gradient does.

This is the same move as the energy method for the [heat equation](./heat-vs-wave.md) in Part I, minus the time integral. Its advantage is that it never needs the [maximum principle](./maxprinciple.md), so it survives in settings where no maximum principle exists (systems, higher-order equations), and it generalises to the variational theory that modern PDE is built on.

**Precisely.** $w$ [harmonic](./harmonic.md), $w|_{\partial D}=0$:

$$0=-\int_Dw\,\Delta w=\int_D|\nabla w|^2-\int_{\partial D}w\,\partial_\nu w=\int_D|\nabla w|^2,$$

 so $\nabla w\equiv0$ and $w$ is constant, hence $0$. For Neumann data the boundary term vanishes for the other reason.

**Example.** $\int_D|\nabla u|^2$ is the [Dirichlet energy](./dirichlet-principle.md) — the stretching energy of the soap film.

**Came from:** [Why the boundary decides everything](./uniqueness.md)

**Doors from here:** [Dirichlet’s principle, and Riemann’s gap](./dirichlet-principle.md)

**Tunnels:** [Conserved energy](./energy-wave.md) (The same integration by parts.)
