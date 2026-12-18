<!-- exported from the atlas: room "images" (single room), 2026-12-18 -->

# The method of images

*`images` · Theorem · §5.1 · §5.9, half-space · Lecture notes (typed)*

> For a flat wall you can guess the answer: put a mirror charge behind it.

For a flat wall the correction can be guessed: put an equal and opposite charge at the mirror point. Every point of the wall is equidistant from the real charge and its image, so the two fields cancel there exactly — the wall is automatically at potential zero — and because the image lives outside the domain, it adds no new singularity inside.

It is a genuinely physical picture: this is why a charge held above a grounded metal plate is attracted to it, with exactly the force of its mirror twin. The same trick works for a sphere (with a weighted image at the inverse point) and, with repeated reflections, for wedges and strips.

You will meet the identical idea in the wave chapter, where the mirror image is what makes an [echo](./reflection.md).

**Precisely.** For $\mathbb R^n_+=\{x_n>0\}$ with $\tilde x=(x_1,\dots,x_{n-1},-x_n)$: $G(x,y)=\Gamma(y-x)-\Gamma(y-\tilde x)$, and on the boundary $\partial_\nu G(x,y)=-\frac{2x_n}{n\alpha(n)|x-y|^n}$, giving the half-space [Poisson kernel](./poisson-formula.md).

**Example.** For the half-plane $\{x<0\}\subset\mathbb R^2$, reflect in the line $x=0$: $G=-\frac{1}{2\pi}\log\frac{|(x,y)-(x_0,y_0)|}{|(x,y)-(-x_0,y_0)|}$.

**Derivation.** *(asked: Mock 1 Q2(c) · 3 pts)*

*Idea.* You want a harmonic correction that equals Γ exactly on the boundary. Put a second, opposite source at the mirror point: every point of the mirror line is equidistant from the source and its image, so the two cancel there — and the image sits outside the domain, so it adds no singularity inside.

1. Reflect the source point across the boundary line.

   For $\mathbb R^n_+=\{x_n>0\}$: $\tilde x=(x_1,\dots,x_{n-1},-x_n)$. For $\Omega=\{x<0\}\subset\mathbb R^2$ with source $(x_0,y_0)$: the image is $(-x_0,y_0)$.

2. Take $\phi^x(y)=\Gamma(y-\tilde x)$ and check both requirements.

   On the boundary $|y-\tilde x|=|y-x|$, so $\phi^x=\Gamma(\cdot-x)$ there; and $\tilde x\notin\Omega$, so $\phi^x$ is [harmonic](./harmonic.md) in $\Omega$.

3. Hence $G(x,y)=\Gamma(y-x)-\Gamma(y-\tilde x)$.

   In two dimensions, $G=-\frac{1}{2\pi}\log\dfrac{|y-x|}{|y-\tilde x|}$, which vanishes precisely where the two distances agree. [Green's function and the representation formula](./green.md)

4. Differentiate for the boundary term.

   On $\partial\mathbb R^n_+$, $\partial_\nu G(x,y)=-\dfrac{2x_n}{n\alpha(n)|x-y|^n}$, giving the Poisson-kernel representation $u(x)=\frac{2x_n}{n\alpha(n)}\int_{\partial\mathbb R^n_+}\frac{g(y)}{|x-y|^n}\,dS(y)$.

**Came from:** [Green’s function: the boundary as a mirror](./green.md)

**Tunnels:** [Walls, echoes and images](./reflection.md) (The mirror that makes an echo.)
