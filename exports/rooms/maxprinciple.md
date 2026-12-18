<!-- exported from the atlas: room "maxprinciple" (single room), 2026-12-18 -->

# The maximum principle

*`maxprinciple` · Theorem · §5.2 · §5.6 · Lecture notes (typed)*

> Then nothing can stick out. Why a harmonic function has no peaks.

A [harmonic function](./harmonic.md) has no interior peaks or valleys: its largest and smallest values sit on the boundary. And in the strong form, if it ever attains its maximum at an interior point of a connected domain, it is constant — one interior peak forces the whole function flat.

Given the [mean-value property](./meanvalue.md) this is almost self-evident: a strict interior maximum would have to exceed the average of its own neighbours, which it equals. The rigidity is remarkable all the same. Compare a general surface, which can have as many bumps as it likes.

Consequences everywhere: temperatures in a steady state are extreme only at the walls, a soap film never bulges above its frame, and numerically, the solution can never leave the range of its boundary data — a free error check.

**Precisely.** $\Omega$ open and bounded, $u\in C^2(\Omega)\cap C(\overline\Omega)$ harmonic: $\max_{\overline\Omega}u=\max_{\partial\Omega}u$. If $\Omega$ is connected and the maximum is attained inside, $u$ is constant.

**Example.** If the boundary data lie in $[m,M]$, so does $u$ everywhere in the domain.

**Derivation.** *(not seen on a past paper)*

*Idea.* A harmonic function equals the average of its values on any ball around the point. An interior maximum would have to be strictly larger than its own average — impossible unless the function is constant on that ball. Chaining balls across a connected domain spreads the constant everywhere.

1. Mean-value property: $u(x)=\fint_{B_r(x)}u$.

   Proved from the divergence theorem: the spherical average $\phi(r)=\fint_{\partial B_r(x)}u$ has $\phi'(r)=\frac{r}{n}\fint_{B_r(x)}\Delta u=0$, so it is constant in $r$ and equals $u(x)$ as $r\to0$.

2. An interior max forces $u$ constant on a ball.

   If $u(p)=M=\max u$ and $u(y_0)<M$ for some $y_0\in B_r(p)$, continuity gives a small ball around $y_0$ where $u<M$; then the average over $B_r(p)$ is strictly below $M$, contradicting $u(p)=M$.

3. Chain balls to cover a connected domain (strong principle).

   Join $p$ to any $q\in D$ by overlapping balls inside $D$; the argument propagates $u=M$ along the chain, so $u\equiv M$.

4. Weak principle on $\overline D$.

   $u$ continuous on the compact $\overline D$ attains its max somewhere. Either it is on $\partial D$, or it is interior and $u$ is constant — in which case the boundary value is the same. Either way $\max_{\overline D}u=\max_{\partial D}u$.

**Came from:** [The mean-value property](./meanvalue.md)

**Doors from here:** [Why the boundary decides everything](./uniqueness.md)
