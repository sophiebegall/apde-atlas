<!-- exported from the atlas: room "string-story" (single room), 2026-12-18 -->

# The vibrating string argument

*`string-story` · Topic · §6.0 · d’Alembert 1747 · Euler · D. Bernoulli 1753 · Fourier 1807 · Background reading*

> An argument about a plucked string that ran for a century and built modern analysis.

The wave equation is the first PDE anyone wrote down, and the fight about it created modern analysis. In 1747 [d'Alembert](./dalembert.md) derived $u_{tt}=c^2u_{xx}$ for a plucked string and solved it: an arbitrary shape running right plus an arbitrary shape running left. Euler agreed, but insisted the shapes could be any curve you can draw — a plucked string has a corner, after all.

Daniel Bernoulli said something different in 1753: a string vibrates in [harmonics](./interval.md), so the general motion must be a sum of sines. The others thought this absurd — how could a sum of smooth sines reproduce a corner? The question "which functions can be written as a trigonometric series?" was left open, and Fourier's 1807 heat memoir answered it so boldly that the referees (Lagrange among them) refused to publish it.

Settling that question took a century and produced, along the way, a workable definition of "function", the notion of convergence, Riemann's and then Lebesgue's integrals, and Cantor's set theory, which began as a study of where Fourier series misbehave. Part II contains both answers: d'Alembert's travelling waves, and Bernoulli's standing waves.

**Precisely.** For small transversal vibrations of a string with tension $T$ and density $\rho$: $u_{tt}=c^2u_{xx}$ with $c=\sqrt{T/\rho}$, the propagation speed.

**Example.** Both answers are correct and equivalent on a bounded interval: a standing wave $\sin(n\pi x)\cos(n\pi ct)$ is the sum of two travelling waves, by the product formula.

**Watch.** [But what is a Fourier series? From heat flow to drawing with circles (DE4)](https://www.youtube.com/watch?v=r6sGWTCMz2k) — 3Blue1Brown. The other half of the 18th-century argument, animated: how an arbitrary shape becomes a sum of oscillations.

**Came from:** [The wave equation](./wave.md)

**Doors from here:** [Why waves remember and heat forgets](./heat-vs-wave.md)

**Tunnels:** [d’Alembert’s formula](./dalembert.md) (Travelling waves (d’Alembert).) · [A string with two ends: harmonics](./interval.md) (Standing waves (Bernoulli).)
