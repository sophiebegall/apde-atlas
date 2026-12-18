<!-- exported from the atlas: room "sep-rect" (single room), 2026-12-18 -->

# Rectangles

*`sep-rect` · Theorem · §5.3 · §5.3 · Lecture notes (typed)*

> In a box: oscillation across, growth along. Why detail on the wall fades so fast.

In a box the modes are sines or cosines across one direction, and hyperbolic functions along the other. The asymmetry is worth noticing: there is no time in this equation, so neither direction is "forward" — but the data sit on two opposite sides, and between them the solution grows and decays rather than oscillating.

Look at what that means: a high-frequency wiggle written on one edge decays like $e^{-n\pi y/a}$ as you move away from it. Fine detail on the boundary is forgotten within a distance of order one wavelength. This is the box version of the smoothing you saw in [Poisson's formula](./poisson-formula.md), and it is why distant boundaries barely matter.

**Precisely.** On $(0,a)\times(0,b)$ with $u=XY$: $X''/X=-Y''/Y=-\lambda$. The pair of sides with homogeneous data gives the eigenvalue problem — Dirichlet $\Rightarrow X_n=\sin(n\pi x/a)$, $n\ge1$; Neumann $\Rightarrow X_n=\cos(n\pi x/a)$, $n\ge0$ — and $Y''=\lambda_nY$ gives $\sinh,\cosh$ (and $A+By$ for $n=0$).

**Example.** Dec-25 Q2, Neumann in $x$ with $\cos2\pi x$ and $\cos6\pi x$ on the horizontal sides:

$$u=\frac{\sinh(2\pi(2-y))}{\sinh4\pi}\cos2\pi x+\frac{\sinh6\pi y}{\sinh12\pi}\cos6\pi x.$$

 Verified.

**Came from:** [Separation of variables: what it really is](./sep-polar.md)

**Doors from here:** [Which sides choose the basis](./basis-choice.md)

**Tunnels:** [A string with two ends: harmonics](./interval.md) (Same separation, oscillating in time.)
