# Sejarah epidemiologi: John Snow — Wabah Broad Street 1854

Interactive educational deck built from five slide images (1–5) covering John Snow's investigation of the 1854 Broad Street cholera outbreak. Each slide preserves its original visual while adding one purposeful interaction that teaches the slide's core idea.

## Slides

| # | Slide | Job | Interaction |
|---|-------|-----|-------------|
| 1 | Orient — timeline | orient | Click each milestone (31 Agu → 8 Sep) to reveal a one-line note |
| 2 | Time pattern — epidemic curve | show evidence | Toggle `Reveal Snow's focus` to see why the 83 early deaths matter |
| 3 | Spatial pattern — case map | show evidence | Toggle case categories (pump users / probable / non-users) with an SVG overlay ring |
| 4 | St. James Workhouse comparison | compare | Predict expected deaths, then reveal the ≈100 vs 5 observed contrast |
| 5 | Action & legacy | summarize | Step through Snow's 5-stage method; `Show all` reveals the method legacy |

## Run locally

Open `index.html` in a browser. No build step, no server required.

## Keyboard navigation

- `←` / `→` (or `Page Up` / `Page Down`) — previous / next slide
- `Home` / `End` — first / last slide
- `Esc` — close source drawer or exit fullscreen
- `Enter` / `Space` — activate focused controls

When focus is inside an interactive control (toggle, milestone, stepper button, etc.), local control keyboard behavior takes priority over slide navigation.

## Publish with GitHub Pages

1. Commit the `interactive-deck/` folder to a repository (or place `index.html`, `styles.css`, `app.js`, `deck-data.js`, and `assets/` at the repo root).
2. In repository **Settings → Pages**, set source to the branch containing the files (usually `main`) and `/ (root)`.
3. The `.nojekyll` file prevents Jekyll from altering asset paths.

## Sources

- UCLA Fielding School of Public Health, *John Snow site — Investigation of Broad Street Pump Outbreak*: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_d.html
- UCLA Fielding School of Public Health, *John Snow site — Broad Street Pump Outbreak (overview)*: https://epi-snow.ph.ucla.edu/Stream2_BSPoutbreak_a.html
- Slide images: locally generated educational slides (1–5), arranged by file name.