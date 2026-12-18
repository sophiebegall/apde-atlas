<!-- exported from the atlas: room "random-walk" (single room), 2026-12-18 -->

# Harmonic = a fair game

*`random-walk` · Overview · §5.0 · Kakutani 1944 · Background reading*

> A random walker, wandering until it hits a wall. Its expected payoff is harmonic.

Start a random walker at a point and let it wander until it hits the boundary; then collect the boundary value where it landed. The expected payoff, as a function of the starting point, is [[harmonic|harmonic]] — and conversely, the solution of the Dirichlet problem is exactly that expected value.

The [[meanvalue|mean-value property]] *is* the fairness condition: your expected winnings do not change by taking one more random step. In probability language a harmonic function is a martingale along Brownian motion, and the [[maxprinciple|maximum principle]] becomes obvious — you cannot expect to win more than the best prize on the wall.

This is not decoration. It explains why the Dirichlet problem is solvable on wildly irregular domains, why the [[poisson-formula|Poisson kernel]] is a probability density (the harmonic measure: where a walker started at $x$ is likely to exit), and why "potential theory" and probability became the same subject in the 20th century.

**Example.** On a disk, a walker started at the centre is equally likely to exit anywhere — so $u(0)$ is the plain average of the boundary data, which is the mean-value property again.

**Came from:** [[meanvalue|The mean-value property]]
