<!-- exported from the atlas: room "parallelogram" (single room), 2026-12-18 -->

# The parallelogram law

*`parallelogram` · Proposition · §6.1 · §6.6 · Lecture notes (typed)*

> Four points on characteristics, one identity, no computation.

Draw a parallelogram whose four sides lie on [characteristics](./domain-dependence.md). Then the sums of the values at opposite corners agree: $u(A)+u(C)=u(B)+u(D)$. No integration, no data — a purely geometric identity that any solution must satisfy.

It follows instantly from $u=F(x+ct)+G(x-ct)$: opposite corners use the same four characteristic coordinates. It is useful as a tool (it propagates values into corners of a domain, which is how one solves problems in a wedge or on a half-line by hand) and as a check on an answer.

**Precisely.** Sides on $x-ct=\xi_1,\xi_2$ and $x+ct=\xi_3,\xi_4$, vertices $A,B,C,D$ in cyclic order: $u(A)+u(C)=u(B)+u(D)$.

**Example.** Knowing $u$ at three corners gives the fourth for free — the discrete version is an exact numerical scheme for the wave equation.

**Derivation.** *(asked: Jan-26 Q2(a) · part of 3 pts)*

*Idea.* Every solution is $u=F(x+ct)+G(x-ct)$. On a characteristic parallelogram, the two pairs of opposite vertices use exactly the same four characteristic coordinates, so the two sums of values agree.

1. Write $u=F(x+ct)+G(x-ct)$.

   Immediate from [d'Alembert](./dalembert.md): $F(\xi)=\frac{g(\xi)}{2}+\frac{1}{2c}\int_0^\xi h$, $G(\eta)=\frac{g(\eta)}{2}-\frac{1}{2c}\int_0^\eta h$.

2. Label the vertices by their characteristic coordinates.

   Let the sides lie on $x-ct=\xi_1,\xi_2$ and $x+ct=\xi_3,\xi_4$. Then $A=(\xi_1,\xi_3)$, $B=(\xi_2,\xi_3)$, $C=(\xi_2,\xi_4)$, $D=(\xi_1,\xi_4)$ in coordinates $(x-ct,\,x+ct)$.

3. Add opposite vertices.

   $u(A)+u(C)=G(\xi_1)+F(\xi_3)+G(\xi_2)+F(\xi_4)$ and $u(B)+u(D)=G(\xi_2)+F(\xi_3)+G(\xi_1)+F(\xi_4)$. The same four terms, so $u(A)+u(C)=u(B)+u(D)$.

**Came from:** [d’Alembert’s formula](./dalembert.md)
