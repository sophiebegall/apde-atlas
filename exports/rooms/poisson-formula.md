<!-- exported from the atlas: room "poisson-formula" (single room), 2026-12-18 -->

# Poisson’s formula, and harmonic measure

*`poisson-formula` · Theorem · §5.3 · §5.4 · Lecture notes (typed)*

> On a disk the infinite series collapses into one integral.

On a disk the series can be summed, and the result is a single integral: the value inside is a weighted average of the boundary data, with an explicit weight — the Poisson kernel.

The weight is a probability density: it is where a Brownian traveller starting at $x$ is likely to hit the circle. At the centre the weight is uniform and you recover the [mean-value property](./meanvalue.md); near the edge it concentrates, so the solution follows its nearest boundary data closely.

In the series form the same fact appears as the damping factor $(\rho/R)^n$: the further in you go, the more the high-frequency detail of the boundary data is suppressed. [Harmonic functions](./harmonic.md) smooth whatever is written on the wall, and at the centre only the average survives.

**Precisely.** $$U(\rho,\theta)=\frac{a_0}{2}+\sum_{n\ge1}\Big(\frac{\rho}{R}\Big)^n\big(a_n\cos n\theta+b_n\sin n\theta\big)=\frac{R^2-\rho^2}{2\pi R}\int_{\partial B_R}\frac{g(y)}{|x-y|^2}\,dS(y).$$

**Example.** Fast sanity check on any disk problem: $u$ at the centre must equal the average of the boundary data.

**Came from:** [Disk or annulus: what the singular modes mean](./origin-test.md)

**Tunnels:** [The mean-value property](./meanvalue.md) (At the centre of a disk.)
