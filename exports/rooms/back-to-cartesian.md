<!-- exported from the atlas: room "back-to-cartesian" (single room), 2026-12-18 -->

# Back to x and y

*`back-to-cartesian` · Overview · §5.3 · Jan-26 Q1(b) · Mock 0 Q1(c) · Past Part II papers*

> Translate the answer back to x and y — and see what the basis really was.

[Polar coordinates](./sep-polar.md) are a device for solving; the object itself lives in the plane. Converting back is mechanical — and it reveals that the basis functions were complex powers all along: $r^n\cos n\theta=\mathrm{Re}(x+iy)^n$, which is *why* they are [harmonic](./harmonic.md).

**Precisely.** $r\cos\theta=x$, $r\sin\theta=y$, $\frac{\cos\theta}{r}=\frac{x}{x^2+y^2}$, $\frac{\sin\theta}{r}=\frac{y}{x^2+y^2}$, $\log r=\tfrac12\log(x^2+y^2)$.

**Example.** Jan-26: $u=\frac{3}{2\log2}\log(x^2+y^2)-\frac23x+\frac83\frac{x}{x^2+y^2}+\frac13y-\frac43\frac{y}{x^2+y^2}$.

**Came from:** [The annulus](./annulus.md)

**Tunnels:** [In two dimensions: the real part of a holomorphic function](./complex.md) (Powers of z, written out.)
