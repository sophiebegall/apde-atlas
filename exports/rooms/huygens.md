<!-- exported from the atlas: room "huygens" (single room), 2026-12-18 -->

# Huygens’ principle: 3D is special

*`huygens` · Overview · §6.1 · §6.8–6.10 · Lecture notes (typed)*

> Why sound stops when it stops — and ripples on a pond don’t.

In three dimensions a sharp sound arrives and then stops: the solution at $(x,t)$ depends only on the data on the *sphere* $|y-x|=ct$, not inside it. In two dimensions it depends on the whole disk, so after the first arrival there is a tail that decays but never quite ends — which is what you see when a stone dropped in a pond leaves ripples long after the front has passed.

Odd dimensions $\ge3$ have this sharp "Huygens" property; even dimensions do not. The standard derivation makes the asymmetry vivid: the 2D solution is obtained by treating a plane problem as a 3D one that does not depend on the third coordinate, so you are listening to an infinite line of sources — and the far ones keep arriving late.

It is hard to overstate how convenient our three dimensions are. Speech, music and echolocation all rely on a signal that stops when it stops.

**Precisely.** Kirchhoff ($n=3$): $u(x,t)=\partial_t\big(t\fint_{\partial B_{ct}(x)}g\big)+t\fint_{\partial B_{ct}(x)}h$ — spherical means only. Poisson ($n=2$): the method of descent gives an integral over the solid disk $B_{ct}(x)$.

**Example.** In one dimension the $h$-term is an integral over the whole interval, so 1D has a tail too: a struck string keeps a residual displacement.

**Came from:** [Finite speed: dependence and influence](./domain-dependence.md)
