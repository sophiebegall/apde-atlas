<!-- exported from the atlas: room "interval" (single room), 2026-12-18 -->

# A string with two ends: harmonics

*`interval` · Theorem · §6.2 · §6.5 · Lecture notes (typed)*

> Two walls: only certain wavelengths fit. This is where music comes from.

Fix both ends and only certain wavelengths fit: those with a whole number of half-waves in the length $L$. Each one vibrates at its own frequency $mc/2L$, and the general motion is a superposition — Bernoulli's answer to [[dalembert|d'Alembert]].

This is music. The lowest mode is the pitch you hear; the higher ones are the overtones, and their relative amplitudes — set by where and how you pluck — are the timbre that distinguishes a guitar from a harpsichord. Pluck at the midpoint and the even modes, which have a node there, are missing entirely.

Note what the frequencies depend on: $c=\sqrt{T/\rho}$ and $L$. Tighter, shorter, lighter string, higher note — the whole physics of a string instrument in one formula.

**Precisely.** Dirichlet ends:

$$u=\sum_{m\ge1}\big(c_m\cos(c\mu_mt)+d_m\sin(c\mu_mt)\big)\sin(\mu_mx),\quad\mu_m=\frac{m\pi}{L},$$

 with $c_m=\hat g_m$, $d_m=\hat h_m/(c\mu_m)$ from the sine coefficients of the data.

**Example.** Unlike the [[heat-vs-wave|heat equation]], no mode decays: the amplitudes are constant for ever. A real string fades only because of damping, which this model omits.

**Watch.** [Singing plates — standing waves on Chladni plates](https://www.youtube.com/watch?v=wYoxOJDrZzw) — Physics Girl. Modes you can see: sand collecting on the nodal lines of a vibrating plate. The 2D version of the standing waves on a string.

**Came from:** [[wave|The wave equation]]

**Doors from here:** [[neumann-wave|Free ends and the drifting mean]] · [[energy-wave|Conserved energy]]

**Tunnels:** [[sep-rect|Rectangles]] (Same separation, oscillating in time.) · [[string-story|The vibrating string argument]] (Standing waves (Bernoulli).) · [[reflection|Walls, echoes and images]] (Two walls: images repeat, Fourier appears.)
