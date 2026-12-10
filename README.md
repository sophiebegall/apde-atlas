# aPDE Atlas · Part II

Static, offline study app for the second aPDE midterm (Laplace/Poisson + wave equation).
Same engine as `Control Theory/ct-atlas`: plain HTML/JS, local KaTeX, no build step.

Open it with:

```bash
cd "/Users/sophie/Library/Mobile Documents/com~apple~CloudDocs/Uni/InterMaths/L'Aquila/aPDE/apde-atlas" && python3 -m http.server 8781 --bind 127.0.0.1
```

then go to http://127.0.0.1:8781 . (Serving it beats opening `index.html` directly: browsers
block `localStorage` on `file://`, and that is where your progress is kept.)

## Views
- **Flashcards** (home) — six Exam 2 questions selected with labelled navigation bubbles, with precise statements, numbered exam proofs, key checks, and dated class-note references. Underlined phrases in the statements and proofs open rabbit-hole rooms; separate links connect related proofs and applications; Back restores the open answer. The format follows the CT Atlas. Reflection and forcing from the December notes appear as labelled follow-ups. See [the source map](FLASHCARD-SOURCES.md).
- **Practice** — opens with the wave exercise guide from the problem session (10 Dec 2026): read off c, decide string type, source and boundary conditions, then the matching formula with its one-line why. Then sixteen problems: Ferace, tutoring and the five problem-session exercises (filter *Problem session 10 Dec*; that PDF stays in `aPDE/` and is not published), with separate hints and worked answers, source-page links, and links back to the relevant proofs. See [problem sources and editorial notes](PRACTICE-SOURCES.md).
- **Rabbit hole** — 41 rooms, written as a deep dive rather than a revision list: what
  harmonic functions are, where the equations come from, the mean-value property and everything it
  forces, the complex-analysis and random-walk readings, Dirichlet's principle and Riemann's gap,
  the vibrating-string argument that produced Fourier series, finite speed and Huygens' principle,
  reflection and echoes, harmonics and music. Ten rooms carry a derivation revealed in layers
  (idea → step claims → details). Keyboard: `1`–`9` dive, `↑` climb.
- **Method Arena** — 12 encounters, one per *type* of question the papers ask. Each shows a real
  subquestion and asks only for the first move, then gives the first step, why it works and the
  worked answer.
- **Exam map** — every Part II subquestion from the four papers with its printed points, the method
  it tests, a link to the matching room, and two marks: *Method ✓* and *Solved ✓* (closed-notes).

## Live site

**https://sophiebegall.github.io/apde-atlas/** — served from `main` of
`github.com/sophiebegall/apde-atlas`, same setup as ct-atlas. Works offline-ish once loaded;
progress (rooms discovered, derivation steps, exam-map marks) is per-browser `localStorage`, so the
hosted copy and a local copy keep separate progress.

To update it: edit here, then commit and push. One caveat — Claude's sandbox refuses to write
`.git/config` inside this folder, so the repo it pushed from lives in a temporary directory that
gets cleaned up. To get a permanent local repo, run once in your own terminal from this folder:

```bash
git init -b main && git remote add origin https://github.com/sophiebegall/apde-atlas.git && git fetch origin && git reset --soft origin/main
```

After that, the usual `git add -A && git commit -m "..." && git push` works from here.

## Files
| File | What it holds |
|---|---|
| `data.js` | the 38 cards: narrative first, precise statement folded underneath, plus `video:` links on six of them (all checked against YouTube's oembed API — titles and channels are real) |
| `hole-data.js` | the tree: parent, hook per room, plus in-text link terms |
| `proof-data.js` | the layered derivations; each has an `exam:` field naming where it was asked |
| `battle-data.js` | Method Arena encounters |
| `exam-data.js` | the exam map rows |
| `exam-card-data.js` | six source-grounded exam answers: statement, proof, remarks and note dates |
| `exam-cards.js` | flashcard bubbles, reveal/hide and navigation |
| `study-links.js` | connections between the six cards and rabbit-hole rooms |
| `practice-data.js`, `practice.js` | sixteen sourced problems and the practice view |
| `wave-guide.js` | the wave exercise guide shown at the top of Practice |
| `sources/` | selected Ferace pages and the supplied two-page tutoring sheet |
| `app.js` | shell: five views, return-state navigation, exam map rendering, about dialog |
| `rabbit-hole.js`, `battle-arena.js`, `*.css`, `vendor/` | copied from ct-atlas, lightly patched |

## When the new material arrives
- **Official theory list** → add one entry per item. If a room already covers it, give that room's
  proof an `exam:` string; if not, add a card in `data.js` + a line in `hole-data.js`.
- **New exercise sheets** → they attach to existing methods: add rows to `exam-data.js` (same
  shape, with `node` pointing at a room) and, for a genuinely new *type*, one encounter in
  `battle-data.js`. Nothing else has to change.

## Content notes baked into the content
- Half-line **reflection** is covered in the 1 December 2026 class-note transcription; Q5 links it to d’Alembert as a labelled follow-up.
- Mock 1 Q3 prints `u_x(0,t) = u_x(0,1) = 0`; read as `u_x(1,t) = 0`.
- Computed answers in the cards and arena solutions (Dec-25 Q2, Jan-26 Q1/Q2, Mock 1 Q3
  coefficients) were verified with sympy.

## Verify flashcards

There is no build step. Check JavaScript syntax with `node --check exam-card-data.js`
and `node --check exam-cards.js`, then serve the repository at
`http://127.0.0.1:8781`. With Playwright CLI installed, run:

```bash
playwright-cli --session apde-exam open http://127.0.0.1:8781
playwright-cli --session apde-exam run-code "$(cat tests/browser/exam-cards.js)"
playwright-cli --session apde-exam run-code "$(cat tests/browser/study-navigation.js)"
```

The browser check covers all six proofs at desktop/mobile widths, formula
rendering (including unparsed delimiters), source labels, bubbles, navigation, and the general atlas-card fallback.
The study-navigation check covers all eleven problems, practice filters, keyboard
access, formula rendering, and nested return paths that preserve open answers
at desktop and mobile widths.
