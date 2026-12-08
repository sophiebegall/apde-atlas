# Exam 2 flashcard sources

Updated 8 December 2026. These are AI-adapted study answers based on the user's
transcribed APDE class notes, not verbatim lecture transcripts or an official
marking scheme. The six existing question IDs are retained; labelled bubbles replace the dropdown.

The answer format follows the local Control Theory Atlas (`study-data.js` and
`study-views.js`): a precise statement, a numbered exam proof, and key remarks.
Only that presentation is borrowed; the mathematics comes from APDE sources.

## Source map

All note filenames below are under `notes/APDE - Applied PDEs/` in the
InterMaths2026 vault. They are private local references, not shipped site assets.
The dates and section names are also displayed on each flashcard.

| Card | Note files and relevant sections |
| --- | --- |
| Q1 Fundamental solution | `APDE - 2026-10-30 - Class Notes.md`: Radial solutions; Poisson equation and convolution; Differentiation and the small ball; Two integrations by parts outside the ball. |
| Q2 Mean value properties | `APDE - 2026-11-10 - Class Notes.md`: Harmonic functions and the mean value property; Weak and strong maximum principles; Consequences and remarks. |
| Q3 Green function on a ball | `APDE - 2026-11-17 - Class Notes.md`: Green's representation formula via an excised ball; Corrector function and Green's function. `APDE - 2026-11-19 - Class Notes.md`: Green's function on the unit ball; Poisson formula and Poisson kernel on the ball. |
| Q4 Vibrating string | `APDE - 2026-11-20 - Class Notes.md`: Example 1: Vibrating string (1D); Force balance and derivation of the 1D wave equation; Initial and boundary conditions. |
| Q5 Infinite string | `APDE - 2026-11-20 - Class Notes.md`: Proof II: Characteristic coordinates; Initial value problem and d'Alembert's formula. `APDE - 2026-11-27 - Class Notes.md`: Finite-time L-infinity stability; Infinite string again: regularity, weak solutions, and causality. |
| Q6 Interval uniqueness | `APDE - 2026-11-24 - Class Notes.md`: Uniqueness by the energy method. `APDE - 2026-11-27 - Class Notes.md`: Well-posedness and L2 stability for the Dirichlet problem. |

## Recent material and editorial choices

- `APDE - 2026-12-01 - Class Notes.md` supplies the reflection follow-ups on Q5
  (half-line) and Q6 (finite interval). `APDE - 2026-12-04 - Class Notes.md`
  supplies Q5's forced-wave formula and Duhamel proof. These are labelled
  later-note follow-ups, separate from the six core answers. The December 4
  higher-dimensional spherical-mean material does not match these six questions
  and is not added as a new exam requirement.
- Q1 uses the notes' `d`, `alpha(d)` and `Phi_d` notation and the sign convention
  `-Delta u = f`. Its `C_c^3` hypothesis deliberately matches the course statement.
  The distribution identity is made explicit using the same excised-ball proof.
- Q2 preserves the corrected surface normalization, the connectedness argument,
  and the distinction between uniqueness and existence.
- Q3 keeps `x` as the fixed pole and differentiates in `y`, as in the notes. The
  centered pole, dimension-two formula, and radius-R Green function are explicit
  completions of the unit-ball construction. The correct radius factor in the
  Poisson kernel and sign of the volume term follow the transcriptions' corrections.
- Q4 distinguishes horizontal tension being constant in space (force balance)
  from constant in time (the modelling assumption).
- Q5 uses a finite integration base point, explicitly permitted by the notes,
  so that no unnecessary decay assumption is introduced. The reflected-data
  compatibility conditions are editorial clarifications needed for the stated
  classical regularity. Duhamel's calculation includes a sufficient `C^1`
  forcing assumption, following the December 4 correction.
- Q6 includes the missing initial velocity and corrected energy weights from
  November 24. Equal nonzero boundary data, equal forcing, and mixed endpoints
  are immediate extensions of the same difference/energy proof. A `C^2` closed
  cylinder hypothesis makes every integration and boundary differentiation
  explicit; existence and minimal weak-solution assumptions are not claimed.
  The Neumann zero-mode caution is an editorial qualification of the November
  27 remark that the stability argument is similar for Neumann conditions.

The class-note files and their handwritten questions are unchanged. The source
dates identify the mathematical basis; they do not independently certify the
wording or proof requirements of the original exam theory sheet.
