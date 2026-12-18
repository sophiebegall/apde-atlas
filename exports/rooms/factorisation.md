<!-- exported from the atlas: room "factorisation" (single room), 2026-12-18 -->

# Two signals, left and right

*`factorisation` · Proposition · §6.1 · §6.6 · Lecture notes (typed)*

> The whole chapter is one line of algebra: the operator factors.

The whole chapter rests on one line of algebra: $\partial_{tt}-c^2\partial_{xx}=(\partial_t-c\partial_x)(\partial_t+c\partial_x)$. The wave operator is a product of two transport operators, one carrying signals right at speed $c$, the other carrying them left.

So a solution is a right-mover plus a left-mover, $u=F(x+ct)+G(x-ct)$, and everything else — [characteristics](./domain-dependence.md), domains of dependence, [reflection](./reflection.md), the parallelogram identity — is bookkeeping about those two families of lines. It also tells you where the solution can fail to be smooth: only along the characteristics, which carry the kinks.

**Precisely.** With $v=u_t+cu_x$, the factorisation gives $v_t-cv_x=0$, so $v=\psi(x+ct)$; then $u_t+cu_x=\psi(x+ct)$ is a transport equation solved by characteristics.

**Example.** The lines $x\pm ct=\mathrm{const}$ are the characteristics; data travel along them unchanged.

**Came from:** [The wave equation](./wave.md)

**Doors from here:** [d’Alembert’s formula](./dalembert.md)
