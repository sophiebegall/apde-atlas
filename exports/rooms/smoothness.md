<!-- exported from the atlas: room "smoothness" (single room), 2026-12-18 -->

# Smoothness and Liouville

*`smoothness` · Theorem · §5.2 · §5.8 · Lecture notes (typed)*

> Two derivatives were assumed. Infinitely many come out. And on all of space, nothing but constants.

The equation only asks for two derivatives, but every [harmonic function](./harmonic.md) has infinitely many — and is real-analytic. Averaging is a smoothing operation, and a harmonic function equals its own averages, so it inherits as much smoothness as the averaging can give, which is all of it.

Push the same estimates to large balls and you get Liouville's theorem: a harmonic function on all of $\mathbb R^n$ that is bounded must be constant. There is no room for a non-trivial "global equilibrium" — any wiggle has to be paid for somewhere, either at a singularity or at infinity.

This rigidity is in sharp contrast with the wave equation, where a bump of any shape can sit happily and travel forever. Elliptic equations tie every point to every other; hyperbolic ones let information stay local.

**Precisely.** Harmonic $\Rightarrow C^\infty$ (indeed analytic), with interior estimates $|D^\alpha u(x)|\le\frac{C_k}{r^{n+k}}\|u\|_{L^1(B_r(x))}$ for $|\alpha|=k$. Liouville: $u$ harmonic and bounded on $\mathbb R^n$ $\Rightarrow$ $u$ constant.

**Example.** Via the complex picture, Liouville for harmonic functions is the twin of Liouville for entire functions.

**Came from:** [The mean-value property](./meanvalue.md)
