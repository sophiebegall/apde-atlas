<!-- exported from the atlas: room "sep-polar" (single room), 2026-12-18 -->

# Separation of variables: what it really is

*`sep-polar` · Theorem · §5.3 · §5.3–5.4 · Lecture notes (typed)*

> How do you actually find a solution? Let the shape of the domain choose the basis.

Separation of variables looks like a trick — "try $u=f(r)g(\theta)$" — but it is the shadow of something structural. A symmetric domain has natural vibration modes, the eigenfunctions of the Laplacian on it; the equation acts diagonally on them, so a problem becomes a list of independent one-variable problems. [Fourier](./string-story.md)'s insight was that the data can always be rewritten in that basis.

On a circle the modes are forced by geometry alone. An angular function must be $2\pi$-periodic, and that single requirement quantises the separation constant to $n^2$, giving $\cos n\theta$ and $\sin n\theta$ — no boundary condition needed. The [radial](./radial.md) part then solves a scale-invariant (Euler) equation, whose solutions are powers of $r$, with $\log r$ as the degenerate twin for $n=0$.

The familiar $r^n\cos n\theta$ are just $\mathrm{Re}(x+iy)^n$ in disguise — the complex picture again.

**Precisely.** With $\Delta v=v_{rr}+\frac1rv_r+\frac1{r^2}v_{\theta\theta}=0$ and $v=f(r)g(\theta)$:

$$\frac{r^2f''+rf'}{f}=-\frac{g''}{g}=\lambda.$$

 Periodicity gives $\lambda=n^2$, $g_n=A_n\cos n\theta+B_n\sin n\theta$; the Euler equation $r^2f''+rf'-n^2f=0$ gives $f_n=Ar^n+Br^{-n}$ and $f_0=A\log r+B$.

**Example.** The same scheme on a rectangle gives $\sin$ or $\cos$ in one variable and $\sinh,\cosh$ in the other — oscillation across, growth along.

**Watch.** [Solving the heat equation (DE3)](https://www.youtube.com/watch?v=ToIXSwZ1pJU) — 3Blue1Brown. Separation of variables built up from scratch, with the eigenfunction idea made visible: why you expand the data in modes and solve one ODE per mode.

**Derivation.** *(asked: Jan-26 Q1(b) · 6 pts ("giving a complete description of the method"))*

*Idea.* Try $v=f(r)g(\theta)$. The polar Laplacian splits into one ODE in $r$ and one in $\theta$. The angular one lives on a circle, so periodicity — not a boundary condition — forces $\lambda=n^2$. The radial one is scale-invariant, so its solutions are powers of $r$.

1. Separate: $\dfrac{r^2f''+rf'}{f}=-\dfrac{g''}{g}=\lambda$.

   Insert $v=fg$ into $v_{rr}+\frac1rv_r+\frac1{r^2}v_{\theta\theta}=0$ and multiply by $r^2/(fg)$. The two sides depend on different variables, so both equal a constant $\lambda$.

2. Periodicity quantises λ to $n^2$.

   $g''+\lambda g=0$ with $g(-\pi)=g(\pi)$, $g'(-\pi)=g'(\pi)$. Negative $\lambda$ gives exponentials, which cannot be periodic; $\lambda=\mu^2\ge0$ gives $g=A\cos\mu\theta+B\sin\mu\theta$, and matching at $\pm\pi$ forces $\sin(\mu\pi)=0$, i.e. $\mu=n\in\mathbb N$. So $g_n=A_n\cos n\theta+B_n\sin n\theta$, with $n=0$ the constants.

3. The radial Euler equation gives $r^{\pm n}$ and $\log r$.

   $r^2f''+rf'-n^2f=0$. Substituting $s=\log r$, $F(s)=f(e^s)$, gives $F''-n^2F=0$: for $n\ge1$, $F=Ae^{-ns}+Be^{ns}$, i.e. $f_n=Ar^{-n}+Br^n$; for $n=0$, $F=A_0s+B_0$, i.e. $f_0=A\log r+B$.

4. Discard what is singular inside the domain.

   On a disk, $f$ must be defined at $r=0$, killing $r^{-n}$ and $\log r$. On an [annulus](./annulus.md) nothing is killed. [Is the origin in the domain?](./origin-test.md)

5. Fit the boundary data mode by mode.

   Expand the boundary function(s) in Fourier series in $\theta$ and match coefficients: one equation per circle per mode. [The annulus system](./annulus.md)

**Came from:** [Laplace & Poisson](./laplace.md)

**Doors from here:** [Disk or annulus: what the singular modes mean](./origin-test.md) · [Rectangles](./sep-rect.md)

**Tunnels:** [In two dimensions: the real part of a holomorphic function](./complex.md) (The polar basis is Re(x+iy)^n.) · [Poisson’s equation: adding sources](./poisson-eq.md) (A source excites single modes.)
