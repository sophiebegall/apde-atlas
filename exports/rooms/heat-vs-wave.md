<!-- exported from the atlas: room "heat-vs-wave" (single room), 2026-12-18 -->

# Why waves remember and heat forgets

*`heat-vs-wave` · Overview · §6.0 · ch. 4 vs ch. 6 · Lecture notes (typed)*

> One extra time derivative. Why waves remember and heat forgets.

Put the two equations side by side. Heat: $u_t=\Delta u$, one time derivative. Wave: $u_{tt}=c^2\Delta u$, two. That one extra derivative changes everything.

[[sep-polar|Separation of variables]] shows it immediately: the same spatial mode gets a time factor $e^{-\lambda t}$ for heat and $\cos(\sqrt\lambda\,ct)$ for waves. Decay versus oscillation. Heat destroys high frequencies fastest, which is why it smooths instantly, cannot be run backwards, and forgets its initial data. Waves keep every mode at constant amplitude forever: they are reversible, they conserve energy, and a corner in the initial shape stays a corner, travelling at speed $c$.

And the speed: heat spreads instantly (the [[fundamental|fundamental solution]] is positive everywhere at every $t>0$), while waves have a strict [[domain-dependence|finite speed]] of propagation. That distinction — parabolic smoothing versus hyperbolic propagation — is the real content of the classification you did in Part I.

**Example.** Laplace is the third case: no time at all, so infinite smoothing and total dependence on the boundary.

**Watch.** [But what is a partial differential equation? (DE2)](https://www.youtube.com/watch?v=ly4S0oi3Yz8) — 3Blue1Brown. The heat equation as a rule about curvature: a point warms when its neighbours are warmer on average. Hold that picture next to $u_{tt}=c^2u_{xx}$ and the difference between the two chapters is obvious.

**Came from:** [[string-story|The vibrating string argument]]

**Tunnels:** [[energy-wave|Conserved energy]] (Conserved, not decaying.) · [[where-from|Where the equation comes from]] (Equilibrium vs propagation.)
