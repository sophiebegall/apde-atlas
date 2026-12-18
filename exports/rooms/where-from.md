<!-- exported from the atlas: room "where-from" (single room), 2026-12-18 -->

# Where the equation comes from

*`where-from` · Overview · §5.0 · Laplace 1780s · Poisson 1813 · Green 1828 · Background reading*

> Who first wrote it down, and why it keeps reappearing.

Laplace met the operator in celestial mechanics: the gravitational potential of a mass distribution satisfies $\Delta u=0$ wherever there is no mass. Poisson added the sources — $-\Delta u=f$ — so that the equation could describe the field *inside* matter as well. Green, a miller's son in Nottingham with about one year of formal schooling, wrote the 1828 essay that introduced both the word "potential" and the function now named after him.

The same equation keeps reappearing because it is the steady state of almost everything: let the [heat equation](./heat-vs-wave.md) $u_t=\Delta u$ run until nothing changes, and what remains is $\Delta u=0$. Equilibrium in diffusion, in electrostatics, in elasticity, in ideal fluid flow, in probability — one equation.

This is also why the boundary matters so much. In a steady state there is no "initial condition" left to remember; everything the solution knows, it knows from its edges.

**Example.** Gauss's law $\nabla\cdot E=\rho/\varepsilon_0$ with $E=-\nabla u$ is exactly $-\Delta u=\rho/\varepsilon_0$.

**Came from:** [Harmonic functions](./harmonic.md)

**Tunnels:** [Why waves remember and heat forgets](./heat-vs-wave.md) (Equilibrium vs propagation.)
