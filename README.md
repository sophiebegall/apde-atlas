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
- **Rabbit hole** (home) — 41 rooms, written as a deep dive rather than a revision list: what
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

## Publishing to GitHub Pages

Same setup as `ct-atlas` (own repo, Pages from `main`, served at
`https://sophiebegall.github.io/<repo>/`). Claude could not do this from inside its sandbox:
writing `.git/config` in the project folder is blocked, and the push to a new public repo needs
your go-ahead. Run these in your own terminal, from this folder:

```bash
git init -b main && git add -A && git commit -m "aPDE Atlas: Part II"
```

```bash
gh repo create sophiebegall/apde-atlas --public --source=. --remote=origin --push
```

```bash
gh api -X POST repos/sophiebegall/apde-atlas/pages -f "source[branch]=main" -f "source[path]=/"
```

Then it is live at https://sophiebegall.github.io/apde-atlas/ (first build takes a minute).
Later updates: `git add -A && git commit -m "..." && git push`.

Note: the repo is public, like ct-atlas. It contains the statements of the past Part II papers and
material from the lecture notes. A private repo needs GitHub Pro for Pages.

## Files
| File | What it holds |
|---|---|
| `data.js` | the 38 cards: narrative first, precise statement folded underneath, plus `video:` links on six of them (all checked against YouTube's oembed API — titles and channels are real) |
| `hole-data.js` | the tree: parent, hook per room, plus in-text link terms |
| `proof-data.js` | the layered derivations; each has an `exam:` field naming where it was asked |
| `battle-data.js` | Method Arena encounters |
| `exam-data.js` | the exam map rows |
| `app.js` | shell: three views, exam map rendering, about dialog |
| `rabbit-hole.js`, `battle-arena.js`, `*.css`, `vendor/` | copied from ct-atlas, lightly patched |

## When the new material arrives
- **Official theory list** → add one entry per item. If a room already covers it, give that room's
  proof an `exam:` string; if not, add a card in `data.js` + a line in `hole-data.js`.
- **New exercise sheets** → they attach to existing methods: add rows to `exam-data.js` (same
  shape, with `node` pointing at a room) and, for a genuinely new *type*, one encounter in
  `battle-data.js`. Nothing else has to change.

## Two caveats baked into the content
- Half-line **reflection** (Dec-25 Q3, 8 of 16 points) is **not** in the typed lecture notes; the
  derivation here follows the standard argument and the exam's own sub-steps.
- Mock 1 Q3 prints `u_x(0,t) = u_x(0,1) = 0`; read as `u_x(1,t) = 0`.
- Computed answers in the cards and arena solutions (Dec-25 Q2, Jan-26 Q1/Q2, Mock 1 Q3
  coefficients) were verified with sympy.
