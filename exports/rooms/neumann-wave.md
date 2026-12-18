<!-- exported from the atlas: room "neumann-wave" (single room), 2026-12-18 -->

# Free ends and the drifting mean

*`neumann-wave` · Overview · §6.2 · Mock 1 Q3 · Past Part II papers*

> Let the ends go free and the whole string drifts. Where does that come from?

With both ends free to slide, the basis is cosines, and a new mode appears that was impossible before: the constant one, $m=0$. Its time factor solves $T''=0$, so it is $\alpha+\beta t$ — not an oscillation but a linear drift.

Physically obvious once stated: nothing is holding the string in place, so its average position travels at the average initial velocity, for ever. It is the wave-equation version of conservation of momentum, and the heat-equation version is the conserved mean temperature of an insulated bar.

**Precisely.** $$u=\bar g+\bar h\,t+\sum_{m\ge1}\Big(\hat g_m\cos(c\mu_mt)+\frac{\hat h_m}{c\mu_m}\sin(c\mu_mt)\Big)\cos(\mu_mx),\quad\mu_m=\frac{m\pi}{L}.$$

**Example.** Mock 1 Q3 ($L=1$, $c=\sqrt3$, $g=2$, $h=\sin\pi x$): $\bar g=2$, $\bar h=2/\pi$, and $\hat h_m=-\frac{4}{\pi(m^2-1)}$ for even $m$, zero for odd $m\ge1$. Coefficients verified. The paper prints $u_x(0,t)=u_x(0,1)=0$; read it as $u_x(1,t)=0$.

**Came from:** [A string with two ends: harmonics](./interval.md)
