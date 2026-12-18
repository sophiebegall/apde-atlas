<!-- exported from the atlas: room "fundamental" (single room), 2026-12-18 -->

# The fundamental solution Γ

*`fundamental` · Definition · §5.1 · §5.2, Def. · Lecture notes (typed)*

> The field of a single point source. Everything else is built from copies of it.

Take the [radial](./radial.md) solution and fix its constants so that it carries exactly one unit of source at the origin. The result, $\Gamma$, is the field of a single point charge — the atom from which all other solutions are built by superposition.

"Carries one unit of source" is the honest content of the slogan $-\Delta\Gamma=\delta_0$: $\Gamma$ is [harmonic](./harmonic.md) everywhere except at the origin, but the flux of $-\nabla\Gamma$ through any sphere around the origin equals 1, no matter how small the sphere. The normalising constant $n(n-2)\alpha(n)$ is nothing but the surface area of the unit sphere doing that bookkeeping.

Why it matters: convolving $\Gamma$ with a source distribution solves $-\Delta u=f$ on all of space. Every [representation formula](./green.md) in the chapter is this idea plus a correction for the boundary.

**Precisely.** $$\Gamma(x)=\begin{cases}-\frac{1}{2\pi}\log|x|,& n=2,\\[1mm] \frac{1}{n(n-2)\alpha(n)}|x|^{2-n},& n\ge3,\end{cases}\qquad n=3:\ \Gamma=\frac{1}{4\pi|x|},$$

 with $\alpha(n)=|B_1|$. Then $\Delta\Gamma=0$ for $x\ne0$, and for $f\in C^2_c$, $u=\Gamma*f$ satisfies $-\Delta u=f$ on $\mathbb R^n$.

**Example.** In Cartesian coordinates for $n=2$: $\Gamma=-\frac{1}{4\pi}\log(x^2+y^2)$, with $\Gamma_{xx}+\Gamma_{yy}=0$ away from the origin.

**Came from:** [Radially symmetric harmonic functions](./radial.md)

**Doors from here:** [Poisson’s equation: adding sources](./poisson-eq.md) · [Green’s function: the boundary as a mirror](./green.md)
