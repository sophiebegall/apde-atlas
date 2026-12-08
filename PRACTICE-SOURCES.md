# Practice problem sources

Added 8 December 2026. Statements were read visually from the two user-supplied
PDFs. The hints, calculations and worked answers are AI-derived study solutions,
not an official marking scheme. The filenames are reproduced as supplied;
their date order is not used to infer a teaching date.

## Included exercises

| Problem ID | Source and original PDF page | Method |
| --- | --- | --- |
| ferace-disk | 2026_06_12 Exercises PDEs Ferace.pdf, elliptic Ex. 1, pp. 2–6 | Harmonic polynomial / Poisson formula |
| ferace-rectangle | Same, elliptic Ex. 3, pp. 11–13 | Separation of variables |
| ferace-poisson | Same, elliptic Ex. 5, p. 17 | Radial Poisson equation |
| ferace-wave-polynomial | Same, wave Ex. 1, p. 24 | d’Alembert with polynomial data |
| ferace-pulse | Same, wave Ex. 2, pp. 24–26 | Translated pulses and characteristics |
| tutoring-modes | Tutoring 12-10-2026.pdf, p. 1, first problem | Finite sine modes |
| tutoring-series | Same, p. 1, second problem | Fourier sine coefficients |
| tutoring-half-line | Same, p. 2, Problem 1 | Boundary lift and odd reflection |
| tutoring-steps | Same, p. 2, Problem 2 | d’Alembert with step data |
| tutoring-forced | Same, p. 2, Problem 3 | Duhamel and resonant forcing |
| tutoring-piecewise-half-line | Same, p. 2, Problem 4 | Boundary lift and piecewise integration |

Five Ferace problems were selected to connect the six proof cards to contrasting
applications. All six tutoring problems are included. The remaining Ferace
problems have not been transcribed into the app.

## Source assets and page links

[sources/ferace-selected-exercises.pdf](sources/ferace-selected-exercises.pdf)
retains original pages **2, 6, 11, 13, 17, 24, 25, 26**, in that order, from the
26-page Ferace PDF. These include the selected statements and answer endpoints;
they are an excerpt, not the complete original derivations. App links use the
excerpt page numbers: disk 1, rectangle 3, Poisson 5, both wave statements 6.

[sources/tutoring-12-10-2026.pdf](sources/tutoring-12-10-2026.pdf) is the supplied
two-page sheet unchanged. Its app links use original page numbers.

Original-file SHA-256 values:

- Ferace: `f6414ecc192fcc63b7fa04885eb10378e65fe2a31b3d88a5d110767a87f8f9a1`
- Tutoring: `86e7e7ae3a92bff1ac3e2cc2548dba868a7d51b292fccae52edcf9986fc4f9bc`

## Mathematical qualifications

- Ferace’s Poisson problem uses `Delta u = 1`, so the core flashcards’ convention
  `-Delta u = f` gives `f = -1`. This sign conversion is explicit in the answer.
- The pulse and step-data problems are interpreted piecewise or weakly. Values
  not assigned at pulse endpoints in the source are not silently invented.
- Tutoring p. 2 Problems 1 and 4 have incompatible first-order corner data.
  Their formulas satisfy the prescribed data away from the corner and solve the
  equation piecewise, but do not define globally smooth classical solutions.
- Links from the half-line exercises to Q6 explain the energy-method connection;
  the finite-interval theorem is not asserted unchanged on the half-line.
- The forced-wave answer includes a homogeneous correction so that the forcing
  contribution has both zero initial displacement and zero initial velocity.

## Verification

The worked formulas were checked against their initial and boundary data. Direct
finite-difference PDE residuals checked the smooth wave formulas away from
characteristics, and independent numerical integration checked the first eight
Fourier coefficients for the polynomial initial velocity. These numerical checks
support the explicit symbolic calculations shown in the answers.

Browser checks render all eleven statements, hints and answers at 1440px and
390px, check for broken TeX or page overflow, and exercise the card / problem /
rabbit-hole return path. They do not constitute an independent proof review.
