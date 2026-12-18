<!-- exported from the atlas: room "dalembert" (single room), 2026-12-18 -->

# d’Alembert’s formula

*`dalembert` · Theorem · §6.1 · §6.6 · Lecture notes (typed)*

> Half the shape runs left, half runs right. One of the few PDEs with a complete formula.

The formula says exactly what a plucked and struck string does: the initial shape splits in half, one half running each way, while the initial velocity is accumulated over everything that could have reached you — the interval $[x-ct,x+ct]$.

It is one of the very few PDEs with a complete, explicit, elementary solution formula, and you can read all the qualitative facts straight off it. [Uniqueness](./uniqueness.md): every solution has this form. Stability: small changes in the data give small changes in $u$. Reversibility: the formula works equally well for $t<0$. Regularity, and its limits: $u$ is exactly as smooth as the data, never smoother — unlike the [heat equation](./heat-vs-wave.md).

**Precisely.** $$u(x,t)=\frac{g(x-ct)+g(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}h(y)\,dy$$

 for $u_{tt}-c^2u_{xx}=0$, $u(\cdot,0)=g$, $u_t(\cdot,0)=h$. $g\in C^2,h\in C^1\Rightarrow u\in C^2$.

**Example.** Struck string ($g=0$, $h$ a bump): the displacement is the spreading integral of $h$ — a plateau that grows outwards, not a travelling copy.

**Derivation.** *(asked: Jan-26 Q2(a) · 3 pts · Mock 0 Q3 · 3 pts)*

*Idea.* Factorise $\partial_{tt}-c^2\partial_{xx}=(\partial_t-c\partial_x)(\partial_t+c\partial_x)$. So the wave equation is two transport equations in a row, and you already know how to solve those. Doing them one after the other, then matching the initial data, produces the formula.

1. Set $v=u_t+cu_x$; then $v_t-cv_x=0$, so $v=\psi(x+ct)$.

   The factorisation says $(\partial_t-c\partial_x)v=0$. A left-going transport equation has general solution $v(x,t)=\psi(x+ct)$ for an arbitrary differentiable ψ. [The factorisation](./factorisation.md)

2. Solve $u_t+cu_x=\psi(x+ct)$ by characteristics.

   With $w_t+cw_x=f$, $w(x,0)=\varphi$: $w=\varphi(x-ct)+\int_0^tf(x-c(t-s),s)\,ds$. Here
   
   $$u(x,t)=\varphi(x-ct)+\int_0^t\psi\big(x-c(t-s)+cs\big)ds.$$

3. Change variables in the integral.

   Put $y=x-ct+2cs$, so $dy=2c\,ds$ and $y$ runs from $x-ct$ to $x+ct$:
   
   $$u(x,t)=\varphi(x-ct)+\frac{1}{2c}\int_{x-ct}^{x+ct}\psi(y)\,dy.$$

4. Match the initial data: $\varphi=g$, $\psi=h+cg'$.

   $u(x,0)=\varphi(x)=g(x)$. Differentiating in $t$ at $t=0$: $u_t(x,0)=\psi(x)-c\varphi'(x)=h(x)$, so $\psi=h+cg'$. (The notes print $h-cg'$ here and then use $h+cg'$; the sign from $\psi-c\varphi'=h$ is the plus.)

5. Substitute and simplify.

   $$u=g(x-ct)+\frac{1}{2c}\int_{x-ct}^{x+ct}\!\big(h(y)+cg'(y)\big)dy=\frac{g(x-ct)+g(x+ct)}{2}+\frac{1}{2c}\int_{x-ct}^{x+ct}\!h(y)\,dy,$$
   
    using $\frac12\big(g(x+ct)-g(x-ct)\big)=\frac{1}{2}\int_{x-ct}^{x+ct}g'$. For the [parallelogram law](./parallelogram.md), write $u=F(x+ct)+G(x-ct)$: [the four-vertex identity](./parallelogram.md).

**Came from:** [Two signals, left and right](./factorisation.md)

**Doors from here:** [Finite speed: dependence and influence](./domain-dependence.md) · [The parallelogram law](./parallelogram.md) · [Driving the wave: Duhamel](./forced.md)

**Tunnels:** [The vibrating string argument](./string-story.md) (Travelling waves (d’Alembert).) · [Walls, echoes and images](./reflection.md) (Reflection reduces to d’Alembert.)
