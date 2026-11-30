/* Every Part II subquestion from the four available papers, with its points, the method it tests
   and the rabbit-hole room that covers it. Points are exactly as printed on the paper. */
window.APDE_EXAMS = (() => {
  const papers = [
    { id: 'dec25', title: '2nd Midterm · 12 Dec 2025', weight: 'Closest match to this midterm', file: '2025_12_12 - Part II Midterm.pdf',
      rows: [
        { q: '1(a)', pts: 3, topic: 'laplace', what: 'All radially symmetric solutions of Δu = 0 in ℝⁿ, n ≥ 2', method: 'Radial ODE in r', node: 'radial' },
        { q: '1(b)', pts: 1, topic: 'laplace', what: 'Γ for n = 2 and the PDE it solves in Cartesian coordinates', method: 'Normalise the radial solution', node: 'fundamental' },
        { q: '2', pts: 4, topic: 'laplace', what: 'Rectangle (0,1)×(0,2), Neumann in x, cos data on both horizontal sides', method: 'Separation, Cartesian', node: 'sep-rect' },
        { q: '3(a)', pts: 3, topic: 'wave', what: 'Describe the reflection method for the half-line with u(0,t) = 0', method: 'Odd extension', node: 'reflection' },
        { q: '3(b)', pts: 1, topic: 'wave', what: 'Find U(t) with v = u − U(t), v(0,t) = 0, and state the problem for v', method: 'Lift the boundary data', node: 'lift' },
        { q: '3(c)', pts: 3, topic: 'wave', what: 'Solve for v by reflection', method: 'Odd extension + d’Alembert', node: 'reflection' },
        { q: '3(d)', pts: 1, topic: 'wave', what: 'Values of u in the quarter plane', method: 'Region table', node: 'quarter-plane' },
      ] },
    { id: 'jan26', title: 'Part II exam · 19 Jan 2026', weight: 'Same two topics, longer parts', file: '2026_01_19 - Part II.pdf',
      rows: [
        { q: '1(a)', pts: 2, topic: 'laplace', what: 'Uniqueness on the annulus 1 < ‖(x,y)‖ < 2', method: 'Difference + maximum principle', node: 'uniqueness' },
        { q: '1(b)', pts: 6, topic: 'laplace', what: 'Annulus, u = 2x − y inside, u = 3 outside; full method, answer in x and y', method: 'Separation, polar', node: 'annulus' },
        { q: '2(a)', pts: 3, topic: 'wave', what: 'Derive d’Alembert and show the parallelogram law', method: 'Factorise the operator', node: 'dalembert' },
        { q: '2(b)', pts: 3, topic: 'wave', what: 'Whole line, c = 2, g = 3x² − 1, h = 2; even or odd?', method: 'd’Alembert', node: 'dalembert' },
        { q: '2(c)', pts: 2, topic: 'wave', what: 'Same problem with b(x,t) = x² + t', method: 'Duhamel triangle', node: 'forced' },
      ] },
    { id: 'mock0', title: 'Mock 0 (undated)', weight: 'Variant practice', file: '2025_00_00 - Part II Mock.pdf',
      rows: [
        { q: '1(a)', pts: 2, topic: 'laplace', what: 'Uniqueness on the annulus 1 < x² + y² < 9', method: 'Difference + maximum principle', node: 'uniqueness' },
        { q: '1(b)', pts: 4, topic: 'laplace', what: 'Annulus, u = 4 − y inside, u = 3x outside', method: 'Separation, polar', node: 'annulus' },
        { q: '1(c)', pts: 2, topic: 'laplace', what: 'Write the solution as u(x, y)', method: 'Back to Cartesian', node: 'back-to-cartesian' },
        { q: '2(a)', pts: 3, topic: 'wave', what: 'Characteristic lines for a 3-step g, h = cos x; u in each region', method: 'Region picture', node: 'regions' },
        { q: '2(b)', pts: 2, topic: 'wave', what: 'u as a function of x at fixed t', method: 'Fixed-time profile', node: 'profile' },
        { q: '3', pts: 3, topic: 'wave', what: 'Deduce d’Alembert for the global Cauchy problem', method: 'Factorise the operator', node: 'dalembert' },
      ] },
    { id: 'mock1', title: 'Mock 1 (undated)', weight: 'The only paper with Green’s functions', file: '2025_00_01 - Part II Mock.pdf',
      rows: [
        { q: '1(a)', pts: 3, topic: 'laplace', what: 'Radial solutions in ℝⁿ; Γ for n = 2 and n = 3', method: 'Radial ODE in r', node: 'radial' },
        { q: '2(a)', pts: 2, topic: 'laplace', what: 'Definition of the Green’s function on a bounded Ω ⊂ ℝ²', method: 'Definition', node: 'green' },
        { q: '2(b)', pts: 1, topic: 'laplace', what: 'Representation formula for −Δu = f, u = 0 on ∂Ω', method: 'Representation formula', node: 'green' },
        { q: '2(c)', pts: 3, topic: 'laplace', what: 'Green’s function for Ω = {x < 0}', method: 'Image method', node: 'images' },
        { q: '3(a)', pts: 4, topic: 'wave', what: 'Discuss the Fourier method on (0,1), c² = 3, Neumann ends', method: 'Separation, interval', node: 'interval' },
        { q: '3(b)', pts: 2, topic: 'wave', what: 'Solution for g = 2, h = sin(πx)', method: 'Cosine modes + drifting mean', node: 'neumann-wave' },
      ] },
  ];
  return { papers };
})();
