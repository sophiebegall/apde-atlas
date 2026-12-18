<!-- exported from the atlas: room "radial" (single room), 2026-12-18 -->

# Radially symmetric harmonic functions

*`radial` · Theorem · §5.1 · §5.2 · Lecture notes (typed)*

> Start with the simplest case: what if it only depends on the distance?

Ask the simplest possible question: what does a [harmonic function](./harmonic.md) look like if it depends only on the distance $r$ from a point? Symmetry kills all but one variable, and Laplace's equation collapses to an ODE in which the unknown $v$ never appears — only $v'$ and $v''$. So it is really a first-order equation, and solving it takes one line.

The answer is $v'(r)=a\,r^{1-n}$, which integrates to a power of $r$ — except in two dimensions, where the exponent is exactly $-1$ and you get a logarithm instead. That single accident is behind most of what makes the plane different from space: in 2D the potential of a [point source](./fundamental.md) grows without bound at infinity rather than decaying, which is why there is no two-dimensional Newtonian gravity worth the name, and why electrostatics of a line charge looks so unlike that of a point charge.

Physically this is the field of a point mass or point charge: the flux through every sphere is the same, and the surface area $\propto r^{n-1}$ is what dictates the $r^{1-n}$ in the derivative.

**Precisely.** For $u(x)=v(r)$, $r=|x|$: $\Delta u=v''+\frac{n-1}{r}v'$. Setting this to zero, $\frac{v''}{v'}=-\frac{n-1}{r}$, so $v'=a\,r^{1-n}$ and

$$v(r)=\begin{cases}b\log r+c,& n=2,\\ b\,r^{2-n}+c,& n\ge3.\end{cases}$$

**Example.** $n=3$: $v=b/r+c$, Newton's inverse-square law in potential form. $n=2$: $v=b\log r+c$, the potential of an infinite charged wire.

**Derivation.** *(asked: Dec-25 Q1(a) · 3 pts · Mock 1 Q1(a) · 3 pts)*

*Idea.* A radial function has only one variable left, so $\Delta u=0$ becomes an ODE. And $v$ itself never appears in it — only $v'$ and $v''$ — so it is really a *first-order* equation for $v'$. Solve it, integrate once, done. The $\log$ in two dimensions is nothing deeper than $\int r^{-1}\,dr$.

1. Compute $\Delta u$ for $u(x)=v(|x|)$.

   With $r=|x|$, $\partial r/\partial x_i=x_i/r$, so $u_{x_i}=v'(r)x_i/r$ and
   
   $$u_{x_ix_i}=\Big(\frac1r-\frac{x_i^2}{r^3}\Big)v'(r)+\frac{x_i^2}{r^2}v''(r).$$
   
    Summing over $i$ and using $\sum x_i^2=r^2$:
   
   $$\Delta u=\frac nr v'-\frac1rv'+v''=v''+\frac{n-1}{r}v'.$$

2. Solve $v''+\frac{n-1}{r}v'=0$ as a first-order equation in $v'$.

   For $v'\ne0$, $\frac{v''}{v'}=-\frac{n-1}{r}$, i.e. $\big(\log|v'|\big)'=(1-n)(\log r)'$. Hence $\log|v'|=(1-n)\log r+\text{const}$ and
   
   $$v'(r)=\frac{a}{r^{n-1}},\qquad r>0.$$

3. Integrate once; the case $n=2$ is the special one.

   $$v(r)=\begin{cases}b\log r+c,& n=2\ (\text{exponent }-1),\\[1mm] \dfrac{b}{r^{n-2}}+c,& n\ge3.\end{cases}$$
   
    Constants $v\equiv c$ are the trivial radial solutions ($a=0$).

4. Normalise to get Γ.

   Choosing $b$ so that the outward flux through every sphere is $1$ gives $\Gamma=-\frac{1}{2\pi}\log|x|$ for $n=2$ and $\Gamma=\frac{1}{n(n-2)\alpha(n)}|x|^{2-n}$ for $n\ge3$, i.e. $\frac{1}{4\pi|x|}$ when $n=3$. Then $-\Delta\Gamma=\delta_0$. [The fundamental solution](./fundamental.md)

**Came from:** [Laplace & Poisson](./laplace.md)

**Doors from here:** [The fundamental solution Γ](./fundamental.md)
