# Online Unbounded Knapsack with Removal

A 43-slide English academic presentation built with Slidev. It follows Matthias Gehnen, Kübra Güven, and Moritz Stocker, _Stealing From the Dragon's Hoard: Online Unbounded Knapsack With Removal_. [arXiv:2509.19914v3](https://arxiv.org/abs/2509.19914v3)

## Requirements

- Node.js 22.12 or newer
- pnpm

## Install

```bash
pnpm install
```

## Develop

```bash
pnpm dev
```

Open `http://localhost:3030/` in a browser. Slidev may select a nearby port when 3030 is occupied.

Open `/presenter/1` on the same server for Chinese speaker notes, elapsed time, and the next slide. Use the arrow keys to advance or reverse each reveal. The timings below cover the talk itself. Questions follow the final slide.

| Slides | Topic | Elapsed time |
| --- | --- | --- |
| 1–5 | Problem, formal model, and competitive ratio | 0:00–4:20 |
| 6–8 | Prior variants, Table 1, and the proof outline | 4:20–7:05 |
| 9–12 | Proportional opening, Simple, and the deterministic lower bound | 7:05–12:20 |
| 13–20 | Yao’s principle, RandChoice, and Theorem 1 | 12:20–22:20 |
| 21–34 | Theorem 2 opening, Focus, and the general upper bound proof | 22:20–33:25 |
| 35–40 | The matching general lower bound | 33:25–38:30 |
| 41–43 | Summary and closing | 38:30–40:00 |

The speaker notes state Lemmas 1, 5, and 6 and Yao’s principle where needed. The talk develops the other proofs and spends the most time on the RandChoice case analysis and the two general-case theorems.

## Build

```bash
pnpm build
```

The static site is written to `dist/`.

## Export

```bash
pnpm export:pdf
pnpm export:pptx
```

The exporters use the bundled `@sparticuz/chromium` binary through `scripts/export-deck.mjs`. The PDF shows each slide in its final state, one page per slide. The PowerPoint exports every click step as a separate slide and includes the speaker notes, so advancing slides replays the reveals. It does not contain native PowerPoint animations; use Slidev for the interactive presenter view.

- [PDF](online-unbounded-knapsack.pdf)
- [PowerPoint](online-unbounded-knapsack.pptx)

## Releases

GitHub Actions exports both formats and publishes them to GitHub Releases. Push any tag from any branch:

```bash
git switch test
git tag test-demo
git push origin test-demo
```

The workflow attaches `online-unbounded-knapsack.pdf` and `online-unbounded-knapsack.pptx` to the release for that tag. You can also start it manually from the **Actions** tab: enter a tag to create or update a release, or leave the tag empty to build the files as workflow artifacts only.

The source of the deck is `slides.md`. Global typography and presentation layouts are in `styles/index.css`. Local SVG artwork and fonts are under `public/`.

