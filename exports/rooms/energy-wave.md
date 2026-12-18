<!-- exported from the atlas: room "energy-wave" (single room), 2026-12-18 -->

# Conserved energy

*`energy-wave` · Proposition · §6.2 · §6.4 · Lecture notes (typed)*

> Nothing decays. The energy just sloshes.

Kinetic energy plus stretching energy is constant in time, provided the ends are fixed or free so that no work is done at the boundary. Multiply the equation by $u_t$, integrate, and the whole thing assembles itself into $\frac{d}{dt}E=0$.

Conservation is the sharpest contrast with the [heat equation](./heat-vs-wave.md), where the same computation gives a *decaying* energy. It also delivers [uniqueness](./uniqueness.md) in one line, and it is the reason good numerical schemes for waves are built to conserve a discrete energy — otherwise a simulated string slowly dies or explodes.

**Precisely.** $E(t)=\frac12\int_0^L(u_t^2+c^2u_x^2)\,dx$, $E'(t)=c^2[u_tu_x]_0^L=0$ under Dirichlet or Neumann ends. Uniqueness: the difference of two solutions has $E\equiv0$.

**Example.** In a [standing wave](./interval.md) the energy sloshes between kinetic and potential twice per period, while the sum stays put.

**Derivation.** *(not seen on a past paper)*

*Idea.* Multiply the equation by $u_t$ and integrate: the result is the time derivative of kinetic plus tension energy, and what is left over is a boundary term that vanishes for fixed or free ends. No energy can leave, so the difference of two solutions with identical data carries zero energy forever.

1. Multiply by $u_t$ and integrate over $(0,L)$.

   $\int_0^L u_t(u_{tt}-c^2u_{xx})dx=0$. The first term is $\frac{d}{dt}\int\frac{u_t^2}{2}$.

2. Integrate the second term by parts.

   $-c^2\int_0^Lu_tu_{xx}=c^2\int_0^Lu_{tx}u_x-c^2\big[u_tu_x\big]_0^L=\frac{d}{dt}\int_0^L\frac{c^2u_x^2}{2}-c^2\big[u_tu_x\big]_0^L.$

3. The boundary term vanishes for Dirichlet or Neumann ends.

   Fixed ends: $u(0,t)=u(L,t)=0\Rightarrow u_t=0$ there. Free ends: $u_x=0$ there. Either way $E'(t)=0$.

4. Conclude uniqueness.

   For the difference of two solutions, $E(0)=0$ and $E\equiv0$, so $u_t\equiv0$ and $u_x\equiv0$; with zero initial data, $u\equiv0$.

**Came from:** [A string with two ends: harmonics](./interval.md)

**Tunnels:** [The energy argument](./energy-laplace.md) (The same integration by parts.) · [Why waves remember and heat forgets](./heat-vs-wave.md) (Conserved, not decaying.)
