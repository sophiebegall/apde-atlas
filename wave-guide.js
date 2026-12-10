// The wave lecturer's exam exercise (problem session, 10 Dec 2026): always 1d. Decide three
// things, then write the matching formula. Each formula carries the one idea that rebuilds it.
(() => {
  const R = String.raw;
  window.APDE_WAVE_GUIDE = R`
<p><strong>Always 1d.</strong> Read off \(c\) first: in \(u_{tt}-c^2u_{xx}\) the number in front of \(u_{xx}\) is \(c^2\) (so \(4u_{xx}\) means \(c=2\)). Then answer three questions.</p>
<ol class="wave-checks">
  <li><strong>Where does \(x\) live?</strong> \(\mathbb R\) → infinite string · \(x>0\) → half-line · \((0,l)\) → finite string.</li>
  <li><strong>Is there a source?</strong> Something other than 0 on the right-hand side.</li>
  <li><strong>Boundary conditions?</strong> \(u=0\) at an end: <em>fixed end</em> (Dirichlet) · \(u_x=0\): <em>free end</em> (Neumann).</li>
</ol>
<p class="subtle">One formula and three changes to it. Each row's "why" is the line to rebuild the formula from if it slips.</p>
<div class="wave-table">
<section><h3>Infinite string, no source: d’Alembert</h3>
\[u=\tfrac12\big[g(x-ct)+g(x+ct)\big]+\frac1{2c}\int_{x-ct}^{x+ct}h(y)\,dy\]
<p><strong>Why:</strong> \(\partial_t^2-c^2\partial_x^2=(\partial_t-c\partial_x)(\partial_t+c\partial_x)\), so every solution is a wave moving left plus one moving right. The initial shape splits in half; the initial velocity gets integrated over the interval the two waves can reach by time \(t\).</p></section>
<section><h3>+ source \(f(t,x)\): add Duhamel</h3>
\[+\;\frac1{2c}\int_0^t\!\!\int_{x-c(t-s)}^{x+c(t-s)} f(s,y)\,dy\,ds\]
<p><strong>Why:</strong> at each instant \(s\) the source is a small kick in velocity. Each kick spreads by the \(h\)-term of d’Alembert for the remaining time \(t-s\). Add up the kicks.</p></section>
<section><h3>Half-line \(x>0\): extend, then d’Alembert</h3>
<p>\(u(t,0)=0\) → extend \(g,h\) <strong>odd</strong> · \(u_x(t,0)=0\) → extend <strong>even</strong>. Where \(x\ge ct\) nothing changes. Where \(x&lt;ct\), the left-moving wave has hit the wall: replace \(g(x-ct)\) by \(-g(ct-x)\) (odd) or \(+g(ct-x)\) (even), and split the \(h\)-integral the same way.</p>
<p><strong>Why:</strong> an odd function is 0 at 0 and an even one has zero slope there, and d’Alembert keeps that symmetry for all time. A fixed end flips the echo upside down; a free end sends it back the same way up.</p></section>
<section><h3>Finite string \((0,l)\): standing waves</h3>
<p>Dirichlet both ends: \(\displaystyle u=\sum_{n\ge1}\big[A_n\cos\omega_nt+B_n\sin\omega_nt\big]\sin\tfrac{n\pi x}{l}\)</p>
<p>Neumann both ends: \(\displaystyle u=A_0+B_0\,t+\sum_{n\ge1}\big[A_n\cos\omega_nt+B_n\sin\omega_nt\big]\cos\tfrac{n\pi x}{l}\)</p>
<p>with \(\omega_n=\frac{n\pi c}{l}\). Fit at \(t=0\): \(A_n\) = coefficients of \(g\); \(\omega_nB_n\) = coefficients of \(h\) (for \(n=0\): \(B_0\) = coefficient of \(h\)).</p>
<p><strong>Why:</strong> \(\sin\) vanishes at both ends, \(\cos\) has zero slope at both ends: the boundary conditions choose the shapes. Each shape \(n\) swings at its own frequency \(\omega_n\). For Neumann, the \(n=0\) shape is a constant with frequency 0, so it does not swing: it drifts, \(A_0+B_0t\) (a free string can fly away).</p>
<ul>
<li><strong>Data already a sum of these shapes</strong> (e.g. \(\cos 2x\)): match coefficients, no integrals.</li>
<li><strong>Otherwise:</strong> \(A_n=\frac2l\int_0^l g\,\cos\tfrac{n\pi x}{l}\) (or \(\sin\)), but \(A_0=\frac1l\int_0^l g\) (the mean).</li>
<li><strong>Trap:</strong> \(B_n\) is <em>coefficient \(\div\,\omega_n\)</em>, because differentiating \(\sin\omega_nt\) brings out \(\omega_n\).</li>
</ul></section>
<section><h3>Piecewise data + sketch</h3>
<p>Draw the characteristic lines \(x\pm ct=\) (each corner of \(g\)) in the \((x,t)\) plane; in each region write which piece of \(g\) each of \(g(x-ct)\), \(g(x+ct)\) uses. For the sketch at fixed \(t\): two half-height copies of \(g\), one shifted right by \(ct\) and one left by \(ct\). Add them.</p></section>
</div>
<p class="subtle">The theory part of the exam is the flashcards (Q4–Q6 for the wave equation).</p>`;
})();
