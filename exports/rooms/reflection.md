<!-- exported from the atlas: room "reflection" (single room), 2026-12-18 -->

# Walls, echoes and images

*`reflection` · Theorem · §6.2 · Dec-25 Q3 — not in the typed notes · Past Part II papers*

> Put a wall in the way. Why a pulse comes back upside down.

Put a wall at $x=0$ and the half-line problem has too little data for [d'Alembert](./dalembert.md), which wants the whole line. The trick is to invent the missing half so that the wall condition becomes automatic: extend the data to $x<0$ as a mirror image.

For a fixed end ($u(0,t)=0$) the mirror image is *inverted* — extend oddly — because an odd function vanishes at the origin, and oddness is preserved in time. The physical content is the phase flip you can see in a rope tied to a wall: the pulse comes back upside down. For a free end ($u_x(0,t)=0$) the image is an upright copy — extend evenly — and the pulse returns the right way up.

This is the same mirror used for Green's functions in the Laplace chapter, and the same reason an echo exists at all. Reflection also explains the [standing waves](./interval.md) on an interval: with two walls, the images repeat forever, and the periodic pattern of images is exactly the [Fourier series](./string-story.md).

**Precisely.** Dirichlet: $\tilde g(-x)=-g(x)$, $\tilde h(-x)=-h(x)$, solve on $\mathbb R$ by d'Alembert, restrict to $x>0$. The solution is odd in $x$, hence vanishes at $x=0$. Neumann: extend evenly. Compatibility $g(0)=h(0)=0$ is needed for a classical solution.

**Example.** Dec-25 Q3 is a worked instance, with an added twist: the wall is not at zero.

**Derivation.** *(asked: Dec-25 Q3(a) · 3 pts — describe the method)*

*Idea.* d'Alembert needs data on the whole line, but you only have $x>0$. Invent the missing half so that the solution is *automatically* zero at $x=0$: extend the data oddly. An odd function vanishes at the origin, and oddness is preserved by the wave equation, so the wall condition holds for free.

1. Extend the data oddly to all of $\mathbb R$.

   $\tilde g(x)=g(x)$ for $x>0$, $\tilde g(x)=-g(-x)$ for $x<0$, $\tilde g(0)=0$; same for $h$. For this to give a genuine $C^2$ solution one needs compatibility at the corner, $g(0)=h(0)=0$.

2. Solve the whole-line problem by d'Alembert.

   $\tilde u=\frac12\big(\tilde g(x-ct)+\tilde g(x+ct)\big)+\frac{1}{2c}\int_{x-ct}^{x+ct}\tilde h$. [d'Alembert's formula](./dalembert.md)

3. Check that $\tilde u$ is odd in $x$, hence $\tilde u(0,t)=0$.

   Replace $x$ by $-x$: the two $\tilde g$ terms swap and change sign, and the integral of an odd $\tilde h$ over the reflected interval changes sign. So $\tilde u(-x,t)=-\tilde u(x,t)$, and at $x=0$ this forces $\tilde u(0,t)=0$.

4. Restrict to $x>0$: that is the solution.

   $u:=\tilde u|_{x>0}$ solves the equation, has the right data, and satisfies the boundary condition. [Uniqueness](./uniqueness.md) for the half-line problem means this is *the* solution.
   
   Neumann version: extend **evenly**; then $\tilde u_x$ is odd, so $u_x(0,t)=0$.

5. If $u(0,t)\ne0$, lift it away first.

   Reflection only produces a zero wall, so subtract a function of $t$ alone. [Lifting the boundary data](./lift.md)

**Came from:** [The wave equation](./wave.md)

**Doors from here:** [A wall that moves](./lift.md) · [The quarter plane, region by region](./quarter-plane.md)

**Tunnels:** [The method of images](./images.md) (The mirror that makes an echo.) · [d’Alembert’s formula](./dalembert.md) (Reflection reduces to d’Alembert.) · [A string with two ends: harmonics](./interval.md) (Two walls: images repeat, Fourier appears.)
