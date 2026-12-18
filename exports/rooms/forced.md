<!-- exported from the atlas: room "forced" (single room), 2026-12-18 -->

# Driving the wave: Duhamel

*`forced` · Theorem · §6.1 · §6.11 · Lecture notes (typed)*

> Keep pushing: a source term, handled as a stream of tiny kicks.

With a source term, think of the forcing as a continuous sequence of tiny kicks. Each instant of forcing starts a fresh wave with zero displacement and velocity $b\,ds$; superpose them all and you have the solution. The region that contributes is exactly the backward characteristic triangle, by [finite speed](./domain-dependence.md).

This is Duhamel's principle, the same device you used for the [heat equation](./heat-vs-wave.md) in Part I: inhomogeneity in the equation becomes initial data in a family of homogeneous problems. It works because the equation is linear and time-translation invariant.

**Precisely.** $u_{tt}-c^2u_{xx}=b$ adds

$$u_p(x,t)=\frac{1}{2c}\int_0^t\int_{x-c(t-s)}^{x+c(t-s)}b(y,s)\,dy\,ds$$

 to the [d'Alembert](./dalembert.md) part.

**Example.** Jan-26 Q2(c), $b=x^2+t$, $c=2$: $u_p=\frac{t^2x^2}{2}+\frac{t^4}{3}+\frac{t^3}{6}$. Verified against the PDE and the data.

**Came from:** [d’Alembert’s formula](./dalembert.md)
