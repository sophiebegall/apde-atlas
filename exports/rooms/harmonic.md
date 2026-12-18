<!-- exported from the atlas: room "harmonic" (single room), 2026-12-18 -->

# Harmonic functions

*`harmonic` · Definition · §5.0 · §5.1 · Lecture notes (typed)*

> Soap films, steady temperatures, electric potentials — all the same equation. What are these functions?

A function is **harmonic** if $\Delta u=u_{xx}+u_{yy}+\dots=0$. The second derivative measures how much a function curves away from its own tangent; setting the *sum* of the pure second derivatives to zero says the curvatures in different directions must cancel. A harmonic function can bend — but whatever it does downwards in one direction, it must do upwards in another.

That is why a soap film stretched on a bent wire loop is (nearly) a graph of a harmonic function: the film pulls equally in all directions, so no point can be a dimple or a bump. It is also the shape of a steady temperature field, of an electrostatic potential in empty space, and of the velocity potential of a smooth incompressible flow. Laplace's equation is what "nothing is happening any more, and nothing is being added" looks like.

The surprise of the chapter is how rigid these functions are. From the single equation $\Delta u=0$ follow: no interior peaks, infinite smoothness, values determined completely by the boundary, and a [mean-value](./meanvalue.md) identity so strong that it can be taken as the definition.

**Precisely.** $u\in C^2(\Omega)$ is harmonic on an open $\Omega\subseteq\mathbb R^n$ if $\Delta u=\sum_{i=1}^n\partial^2_{x_i}u=0$ in $\Omega$. With a source term one writes the *[Poisson equation](./poisson-eq.md)* $-\Delta u=f$.

**Example.** In two dimensions: $x$, $xy$, $x^2-y^2$, $e^x\cos y$, $\log\sqrt{x^2+y^2}$ (away from the origin) — but never $x^2+y^2$, which curves upwards in every direction at once.

**Watch.** [Divergence and curl: the language of Maxwell's equations](https://www.youtube.com/watch?v=rB83DpBJQsE) — 3Blue1Brown. The Laplacian is the divergence of the gradient. This is the clearest picture of what divergence measures — and so of what $\Delta u=0$ is asking for.

**Came from:** [Laplace & Poisson](./laplace.md)

**Doors from here:** [The mean-value property](./meanvalue.md) · [In two dimensions: the real part of a holomorphic function](./complex.md) · [Where the equation comes from](./where-from.md)
