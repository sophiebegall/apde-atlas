<!-- exported from the atlas: room "complex" (single room), 2026-12-18 -->

# In two dimensions: the real part of a holomorphic function

*`complex` · Proposition · §5.0 · Cauchy–Riemann · Background reading*

> In the plane, this is complex analysis wearing a different hat.

In the plane, [harmonic functions](./harmonic.md) and complex analysis are the same subject. If $f=u+iv$ is holomorphic then the Cauchy–Riemann equations $u_x=v_y$, $u_y=-v_x$ immediately give $\Delta u=0$: differentiate the first in $x$, the second in $y$, and add. Locally, every harmonic function in 2D arises this way.

So the catalogue of harmonic functions in the plane is the catalogue of holomorphic functions: $z^n$ gives $r^n\cos n\theta$ and $r^n\sin n\theta$, $\log z$ gives $\log r$ and $\theta$, $e^z$ gives $e^x\cos y$. Every basis function you will meet in polar separation is secretly a power of $z$.

It also explains the two-dimensional oddities: the $\log$ in the [fundamental solution](./fundamental.md) is $\mathrm{Re}\log z$, and the [method of images](./images.md) is the [reflection](./reflection.md) $z\mapsto\bar z$.

**Precisely.** If $f$ is holomorphic on $\Omega\subseteq\mathbb C\cong\mathbb R^2$, both $\mathrm{Re}f$ and $\mathrm{Im}f$ are harmonic. Conversely, on a simply connected $\Omega$ every harmonic $u$ has a harmonic conjugate $v$ with $u+iv$ holomorphic.

**Example.** $z^2=(x+iy)^2=x^2-y^2+2ixy$: both $x^2-y^2$ and $2xy$ are harmonic — and in polar form they are $r^2\cos2\theta$, $r^2\sin2\theta$.

**Watch.** [But what is the Riemann hypothesis? Visualizing the zeta function](https://www.youtube.com/watch?v=sD0NjbwqlYw) — 3Blue1Brown. Not about Laplace at all, but the best animation of what a holomorphic map does to the plane — the grid stays orthogonal, which is exactly the Cauchy–Riemann condition behind every harmonic function here.

**Came from:** [Harmonic functions](./harmonic.md)

**Tunnels:** [Separation of variables: what it really is](./sep-polar.md) (The polar basis is Re(x+iy)^n.) · [Back to x and y](./back-to-cartesian.md) (Powers of z, written out.)
