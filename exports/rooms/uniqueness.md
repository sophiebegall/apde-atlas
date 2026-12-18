<!-- exported from the atlas: room "uniqueness" (single room), 2026-12-18 -->

# Why the boundary decides everything

*`uniqueness` · Theorem · §5.2 · §5.5 · Lecture notes (typed)*

> And why the edge of the room determines everything inside it.

Prescribe the values on the edge of a bounded domain, and there is exactly one [harmonic function](./harmonic.md) inside with those values. Nothing else is free: no initial condition, no hidden parameter. A steady state has forgotten its history.

The argument is three lines — subtract two solutions, and the difference is harmonic with zero boundary data, so by the [maximum principle](./maxprinciple.md) it is squeezed to zero — but the moral is bigger. It is what makes "boundary-value problem" the right phrase for the whole chapter, and it is why the solution operator can be written as an integral against the boundary data (the [Poisson kernel](./poisson-formula.md), [Green's function](./green.md)).

Boundedness is doing real work. On an unbounded domain the maximum need not be attained, and uniqueness fails without a condition at infinity: on a half-plane, $u=0$ and $u=y$ have the same boundary values.

**Precisely.** $D$ open, bounded, connected; $u_1,u_2\in C^2(D)\cap C(\overline D)$ harmonic with $u_1=u_2$ on $\partial D$. Then $u_1=u_2$: $w=u_1-u_2$ is harmonic with $w|_{\partial D}=0$, so $\max w=\min w=0$.

**Example.** With Neumann data $\partial_\nu u=g$ instead, uniqueness holds only up to an additive constant — and $g$ must have zero total flux, or no solution exists at all.

**Derivation.** *(asked: Jan-26 Q1(a) · 2 pts · Mock 0 Q1(a) · 2 pts)*

*Idea.* Subtract the two solutions. The difference is harmonic and vanishes on the boundary — and a harmonic function on a bounded domain takes its largest and smallest values on the boundary. Both are $0$, so the difference is squeezed to $0$.

1. Set $w=u_1-u_2$: harmonic, zero boundary data.

   Laplace's equation is linear, so $\Delta w=0$ in $D$ and $w=g-g=0$ on $\partial D$, with $w\in C^2(D)\cap C(\overline D)$.

2. Apply the weak maximum principle twice.

   $\max_{\overline D}w=\max_{\partial D}w=0$, and applying the same to $-w$ (also harmonic) gives $\min_{\overline D}w=0$. Hence $w\equiv0$. [Why the maximum sits on the boundary](./maxprinciple.md)

3. Where boundedness of $D$ was used.

   On an unbounded domain $\overline D$ is not compact and the maximum need not be attained — uniqueness then needs an extra condition at infinity. Say this sentence: it is often the difference between 1 and 2 marks.
   
   Alternative route with the same hypotheses: [the energy argument](./energy-laplace.md).

**Came from:** [The maximum principle](./maxprinciple.md)

**Doors from here:** [The energy argument](./energy-laplace.md)
