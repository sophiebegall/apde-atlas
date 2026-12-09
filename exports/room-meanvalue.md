<!-- exported from the atlas: room "meanvalue" (single room), 2026-12-02 -->

# The mean-value property

*`meanvalue` · Theorem · §5.2 · §5.6 · Lecture notes (typed)*

> One property turns out to be the whole story: every value is the average of its neighbours.

Here is the fact that makes [harmonic functions](./harmonic.md) behave: **the value at a point equals the average of the values on any sphere around it** (and on any ball). Not approximately — exactly, for every radius that fits inside the domain.

Read it as a local balance law. If a point were hotter than its surroundings, heat would flow away and the state would not be steady. Harmonicity is precisely the statement that no point is out of step with its neighbourhood.

Almost every structural theorem in the chapter is a corollary: no interior maximum, smoothness, [Liouville](./smoothness.md), [uniqueness](./uniqueness.md), [Poisson's formula](./poisson-formula.md). It is even an equivalent definition — a continuous function with the mean-value property is automatically $C^\infty$ and harmonic.

**Precisely.** If $\Delta u=0$ in $\Omega$ and $\overline{B_r(x)}\subset\Omega$, then

$$u(x)=\fint_{\partial B_r(x)}u\,dS=\fint_{B_r(x)}u\,dy.$$

 Proof: $\phi(r)=\fint_{\partial B_r(x)}u\,dS$ has $\phi'(r)=\frac{r}{n}\fint_{B_r(x)}\Delta u=0$, and $\phi(r)\to u(x)$ as $r\to0$.

**Example.** Discretised, this is the statement that $u$ at a grid point is the average of its four neighbours — which is how Laplace's equation is actually solved on a computer, and why the result looks like a stretched membrane.

**Derivation.** *(not seen on a past paper)*

*Idea.* Average $u$ over a sphere of radius $r$ around a fixed point and watch what happens as $r$ grows. The derivative of that average is, by the divergence theorem, the total flux of $\nabla u$ through the sphere — which is the integral of $\Delta u$ inside, and therefore zero. So the average never changes with $r$; shrink $r$ to nothing and it must have been $u(x)$ all along.

1. Write the spherical average as a function of the radius.

   Let $\phi(r)=\fint_{\partial B_r(x)}u\,dS$. Rescaling $y=x+rz$ with $|z|=1$ gives $\phi(r)=\fint_{\partial B_1(0)}u(x+rz)\,dS(z)$, which is differentiable in $r$ and tends to $u(x)$ as $r\to0$ by continuity.

2. Differentiate: $\phi'(r)=\frac{r}{n}\fint_{B_r(x)}\Delta u\,dy$.

   Differentiating under the integral, $\phi'(r)=\fint_{\partial B_1}\nabla u(x+rz)\cdot z\,dS(z)=\fint_{\partial B_r(x)}\partial_\nu u\,dS$. The divergence theorem turns the flux into $\fint_{\partial B_r}\partial_\nu u=\frac{r}{n}\fint_{B_r}\Delta u$.

3. Harmonic $\Rightarrow\phi'\equiv0\Rightarrow\phi\equiv u(x)$.

   With $\Delta u=0$ the derivative vanishes for every admissible $r$, so $\phi$ is constant; its limit at $r\to0$ is $u(x)$. Hence $u(x)=\fint_{\partial B_r(x)}u\,dS$.

4. The solid-ball version follows by integrating over radii.

   $\int_{B_r(x)}u\,dy=\int_0^r\Big(\int_{\partial B_s(x)}u\,dS\Big)ds=u(x)\int_0^r|\partial B_s|\,ds=u(x)|B_r|$, so $u(x)=\fint_{B_r(x)}u\,dy$ too.

5. The converse holds as well.

   A continuous $u$ with the mean-value property for all small balls is $C^\infty$ and harmonic: if $\Delta u(x)>0$ somewhere, then $\phi'(r)>0$ for small $r$ and the averages could not be constant. So this property can replace the equation as the definition. [What it forces](./maxprinciple.md)

**Came from:** [Harmonic functions](./harmonic.md)

**Doors from here:** [The maximum principle](./maxprinciple.md) · [Harmonic = a fair game](./random-walk.md) · [Smoothness and Liouville](./smoothness.md)

**Tunnels:** [Poisson’s formula, and harmonic measure](./poisson-formula.md) (At the centre of a disk.)
