<!-- exported from the atlas: room "lift" (single room), 2026-12-18 -->

# A wall that moves

*`lift` · Overview · §6.2 · Dec-25 Q3(b) · Past Part II papers*

> And if the wall itself is moving?

[Reflection](./reflection.md) only enforces a *zero* boundary value. If the end of the string is being driven, $u(0,t)=\beta(t)$, first subtract a function of time alone so that the new unknown has a still wall; solve that, then add the motion back.

The subtraction is not free: it introduces a source $-\beta''(t)$ and shifts the initial data. But if the wall moves at constant speed, $\beta''=0$ and it costs nothing — which is why a driven boundary of the form $u(0,t)=t$ is a favourite exam choice.

**Precisely.** $v=u-U(t)$ with $U=\beta$: $v_{tt}-c^2v_{xx}=-U''$, $v(x,0)=g-U(0)$, $v_t(x,0)=h-U'(0)$, $v(0,t)=0$.

**Example.** Dec-25 Q3: $\beta(t)=t$ and $u_t(x,0)=1$ are chosen so that both the source and the initial velocity of $v$ vanish.

**Came from:** [Walls, echoes and images](./reflection.md)
