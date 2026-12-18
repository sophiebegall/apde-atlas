<!-- exported from the atlas: room "poisson-eq" (single room), 2026-12-18 -->

# Poisson’s equation: adding sources

*`poisson-eq` · Overview · §5.1 · §5.2; tutoring 26 Nov pp. 15–16 · Tutoring 26 Nov 2026*

> Now add sources everywhere: Δu = f.

$-\Delta u=f$ says: the field is in equilibrium *except* where $f$ puts something in. Since the equation is linear, the answer is a superposition of point-source fields — one copy of $\Gamma$ for every bit of source, weighted by $f$. That is literally what the convolution $\Gamma*f$ does.

On a bounded domain with symmetry there is a cheaper route. Expand the source in the natural basis of the domain, and solve one ordinary differential equation per mode: a source can only excite the modes it actually contains. This is the same logic as a source term in the [heat equation](./heat-vs-wave.md) in Part I — the eigenbasis turns a PDE into a family of ODEs.

**Precisely.** On a disk, write $f$ in the angular basis. For $f=4x=4r\cos\theta$ only the $n=1$ cosine mode is forced: with $u=\phi(r)\cos\theta$,

$$\phi''+\tfrac1r\phi'-\tfrac1{r^2}\phi=4r,$$

 with particular solution $\phi_p=\tfrac12r^3$ (check: $3r+\tfrac32r-\tfrac12r=4r$); add the homogeneous $n=1$ part $Ar+B/r$, drop $B/r$ for boundedness, and fit the data.

**Example.** The tutoring session set this exercise up and stopped before finishing it (pp. 15–16).

**Came from:** [The fundamental solution Γ](./fundamental.md)

**Tunnels:** [Separation of variables: what it really is](./sep-polar.md) (A source excites single modes.)
