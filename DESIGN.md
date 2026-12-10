# Design

Direction "Plate", built December 2026. It replaces the caladan.bio-derived look (tinted rounded panels, stain palette, blooms, ticker, registration marks). Copy, data, order, links, metadata and JSON-LD did not change; only the visual layer did.

## Governing rule

The site reads like a page from a precise, modern scientific atlas: one ink on a cool glass-white ground, real data set straight on the page, and one hand-tinted plate. **The stained H&E specimen in the hero is the only multi-coloured object on the site.** Everything else is ink, one grey and space. One signal colour, the brand accent Hematoxylin purple, marks the four things the argument is about and nothing else.

Test for any change: does this section still look like an atlas page (one ink, real data, one tinted specimen)? A pastel card, a glow, a second accent, a decoration that carries no reading, or an entrance animation fails it.

## Colour (`globals.css` `@theme`; the only colours allowed in `src/`)

| Token | Hex | Role | On paper |
| --- | --- | --- | --- |
| `paper` | `#f3f4f3` | Ground everywhere, nav and footer included. Also `themeColor`. A cool neutral, not cream. | |
| `white` | `#ffffff` | Inside the hero detail plate only (transmitted light). | |
| `ink` | `#141617` | Text, marks, data rules. Also the one dark ground (home `#approach`). | 16.46:1 |
| `ink-2` | `#55595c` | Second tone: captions, sources, secondary text, hatch, link underlines. | 6.41:1 |
| `rule` | `#c9cccc` | Hairlines between records only. Never data. | 1.47:1 |
| `accent` | `#4a2d7a` | Signal: Hematoxylin, the brand accent. Marks, fills and text. | 9.78:1 |

- On the dark ground the text is `paper`; no other colour is used there.
- **The accent is used in exactly four places**: the 2024 vacancy bar and its value; "Today" in "The slide got left behind" (marker and year); "Slide preparation" in the journey (name and selection underline); the 4 µm "Tissue section" bar on /about (bar, value, name, readout). Anything else in the accent is a bug, including focus, selection, hover, links and borders. Emphasis in charts is also carried by form (solid against hatched), so colour is never the only cue.
- Specimen colours (hematoxylin, eosin, red cells) live only in `scripts/art/specimen.mjs` and the generated SVGs.
- Hex values outside `globals.css` are allowed only in `opengraph-image.tsx` (it cannot read CSS): ground `#4a2d7a` (the accent; the share image is outside the pages, so it does not count against the four uses), all text `#f3f4f3` (9.78:1).
- No dark mode.

## Type

- Avenir, from the two files in `public/fonts/`: **Light 300** (Avenir LT Std 35) and **Demi 600** (Avenir Next LT Pro Demi). No other weights exist; nothing synthesises (`font-synthesis: none`).
- Light is used only at 20px and above (body, leads). Everything under 20px is Demi.
- Sizes are only the `--text-*` tokens: `small` 15, `label` 16, `body` 20, `lead-sm` 22, `lead` 26, `h3` 26, `h2-sm` 36, `h2` 48, `display-sm` 44, `display` 84, `figure-sm` 72, `figure` 112 (figure only for 2.1M and 4 µm). Each token carries its own line-height, tracking (display down to -0.022em, figure -0.035em) and weight.
- `.label` is the one label style: Demi 16px, real small caps from the font (`font-variant-caps: all-small-caps`), +0.06em, ink-2. Never `uppercase`. In a label, wrap `µm` in `[font-variant-caps:normal]` or the m reads as M (micromolar). Labels never sit above a heading as a kicker. Allowed uses: hero caption, slide label, stage header, comparison heads, vacancy year, 4 µm readout, affiliation roles, "Who we work with" labels, the /about facts line.
- The home H1 keeps Title Case (Majed approved it). Sentence case everywhere else.
- Two-tone headlines (ink, then ink-2 at an existing comma or phrase), exactly twice: the Why now H2 and the Team H2.
- `text-wrap: balance` on headings, `pretty` on paragraphs. No monospace, italic or `tabular-nums` (the figures are already tabular).

## Layout

- `.wrap`: 1280px content, side padding 32px from 640px, 16px below. `.grid12`: 12 columns with 24px gaps from 1024px, 4 columns with 16px gaps below.
- `.section`: 80px block padding from lg, 48px on phones. Sections are separated by space or a change of ground, never by ornament.
- Measures: paragraphs `max-w-measure` (680px), leads `max-w-lead` (640px). Nothing is centred except bar values and axis labels inside charts.
- Hairlines only where structure needs them (DEC-2): FAQ disclosures, the Today/Kaskaraa comparison, one rule above the affiliation and "Who we work with" lists, the full-width rule above "The slide got left behind". Team rows, timeline rows and stage notes are separated by space alone. No cards, panels, radii or shadows.
- Nav: opaque paper bar, one row, sticky from 768px. On phones it holds only the wordmark and Contact (the four section anchors repeat the page order) and is not sticky. No link carries a permanent current-state mark: they are anchors on one page. Footer on paper, ending in the stippled wordmark.
- Home hero on lg: the slide (64% of the width) and the detail plate (420 units square) stand side by side, so the H1, slide, leader lines and plate fit the first 1440x900 screen; the caption sits bottom-left, level with the plate's foot. Below lg the plate sits under the slide.
- Home contact on lg: the news log stands beside the heading and email (cols 9-12) instead of under them.
- Dated lists (the slide timeline, news) share one marker, `.tick` (7px ink square), with `.tick-now` (9px accent) for Today.

## Drawings (`scripts/art/`, `npm run art`)

Made offline, deterministic (one seed, forked per asset), committed under `public/art/`; no drawing code ships to the browser and every drawing is complete without JavaScript. A second run must leave `git diff` empty; gzip budgets are asserted.

| Asset | What it is |
| --- | --- |
| `specimen-{1280,720,390}.svg` | The hero: a glass slide with an H&E section from a modelled colon tissue. A continuous stain field (eosin, hematoxylin and red cells laid by transmitted light, `wash.mjs`, an embedded WebP) sits under weighted Voronoi stippling; mucosal nuclei are short strokes down the crypts, stromal and inner-muscle nuclei spindles along the fibres. The only multi-coloured object on the site. |
| `detail.svg` | The detail plate: a square at higher power, joined to a small source square on the slide by two hairline leader lines (`art.json` holds the source position). Crypts as test tubes (round bases, oblique ones with round tops) with a slit lumen, lined by oriented nuclei and clear goblet cells with pink rims; lamina propria with lymphocytes, plasma cells and capillaries; muscularis mucosae at the foot. The same stain field under the stipple; the surface sits at the top edge (a sliver of glass at most). Static. |
| `unstained.svg` | The same section in one ink, paper dots, behind the home dark beat at 11% opacity: the slide before the stain. Static. |
| `wordmark-{1280,390}.svg` | The footer "kaskaraa", set in Avenir Next Demi and stippled in ink, denser at the outline. |
| `sword.svg`, `sword-sm.svg` | /about: the kaskara (viewBox `0 0 1200 150`) redrawn as an engraving, light from above: hatch along the blade swelling from 0.5 to 1.4 towards the shadow edge, the fuller as a groove (dense lines on its shadowed wall), a straight cross-guard with langets, a leather-wrapped grip in shaded diagonal bands, a flat disc pommel seen edge-on and stippled. Heavy (1.5) contour on the shadow side only. The phone file multiplies every pitch by 2.8 and every weight by 2. Static. |
| `public/images/team/mono/*`, `team-lab-wide.jpg` | Portraits and the lab photo, one crop rule (4:5, head about 45% of the height, eyes at about 33%: Domenico's source cannot give 38%) and one grade (black point L*8, white L*96, gentle S-curve, light unsharp mask, one shared fine grain) so they read as a set (the crop removes the water bath, stealth rule S2). Originals stay untouched. Nathan's only source is a 293px side-on podium shot: soft, microphone in frame (open item). |

Rules: no AI-generated images, no product renders, no 3D objects in the hero, no instrument named or shown.

## Charts

- Bars are square-topped, sit on a 1px ink baseline, and carry their values at the caps; no y-axis, no gridlines, no tooltips.
- Context bars are `.hatch` (135°, 6px pitch, ink-2 outline); the picked or scrubbed bar gets `.hatch-on` (3px pitch); the focus bar is solid accent. These two hatch patterns are the only gradients allowed. Outside charts `.hatch` appears once, as the 8px band that opens the footer (2026-12-10, on team feedback): same angle, pitch and outline, never carrying data.
- **Vacancy** (home): scrubbable by hover, drag (pointer capture, `touch-pan-y`) or arrows/Home/End; a 1px ink hairline runs from the baseline to the active bar's cap with a 5px square at the cap, so it never crosses a value label; it moves by transform only and stays visible on 2024, where it runs up through the solid bar. The readout above is `aria-live`. Pointer leave returns to 2024. No screen-reader table (its column heads would be new copy); the slider's `aria-valuetext` carries each value.
- **2.1M**: plain type, figure, sentence, source.
- **The slide got left behind**: a dated log on a 1px ink-2 rule with square markers; Today is the accent one.
- **Thickness** (/about): four buttons, to scale at 2px per µm; hover, focus or click picks one; a 1px ink line with a 2px paper outline is laid across the picked bar at 4 µm; the readout above is `aria-live` in `.label`.
- Every chart keeps its source line next to it.

## Motion

The complete inventory. Nothing else moves, nothing waits for scroll to appear, there are no IntersectionObservers, and nothing animates after the page has settled.

| What | Timing |
| --- | --- |
| Specimen develops (opacity 0.35 to 1) on load, once; never blank on the first frame | 480ms after 80ms (`animate-develop`) |
| Journey selection underline and rail | 220ms (`--dur-state`) |
| Vacancy hairline, 4 µm line | 120ms (`--dur-scrub`) |
| Hover: colour or underline only | 160ms (`--dur-hover`) |
| Press on real buttons (`.press`) | scale 0.96, 120ms (`--dur-press`) |
| FAQ indicator (vertical bar turns 90°) | 160ms |

- Easing is `--ease-out` `cubic-bezier(0.2, 0, 0, 1)`.
- The journey pins from lg (1024px) on screens at least 700px tall when motion is allowed (`.js .pin-box` sticky, `.js .pin-tail` 90vh, set in CSS before paint so nothing jumps); the sticky box is content height and lets go at the last stop. Scroll steps through stages `[0,1,2,3,3,4]` over the tail (about 15vh each), so slide preparation holds for two shares. It is the only scroll listener. Otherwise (below lg, short screens, reduced motion) it is a click and keyboard stepper with the same buttons and `#stage-detail` panel; only without JS does the plain stacked list show.
- Journey layout on lg: H2, lead and the stage detail in the left half; the numbered stage list (01-05 in `.label`, aria-hidden, as the old decorative numeral was) on the right, both ending together. Every stage's detail is also laid invisibly (aria-hidden) in the detail's grid cell, so it is always as tall as the tallest and nothing moves on a stage change.
- The separate aria-hidden "From patient to diagnosis" label CONTENT.md 2.2 lists for the pinned state is intentionally replaced: the real H2 and lead sit inside the sticky box, so the same words stay on screen while pinned.
- `prefers-reduced-motion: reduce` turns off every animation and transition.
- Without JavaScript every page is complete: journey shows Slide preparation and the comparison, vacancy shows 2024, the scale shows Sheet of paper, the FAQ is native `<details>`.

## Interaction and accessibility

- Links: `.link` (1px ink-2 underline at 0.18em, 2px currentColor on hover). Footer and FAQ questions underline on hover only. The contact email is the one call to action: `EmailLink`, Demi at display size with a 2px ink-2 underline, used on home, /about and /contact. No pill buttons.
- Focus: 2px ink outline at 3px (paper on the dark ground). Selection: ink on paper, inverted on dark.
- Touch targets at least 44px on coarse pointers; no sideways scroll at 375px; the email wraps anywhere.
- Skip link, `lang="en-CA"`, one H1 per page.

## Forbidden (grep before shipping)

`rounded-*`, `shadow-*`, `blur`, `backdrop-*`, `bg-gradient-*`/`bg-linear-*`, `uppercase`, `italic`, `font-mono`, `tabular-nums`, `font-light` under 20px, `!` important modifiers; any hex or `rgb()` in `src/` outside `globals.css` and `opengraph-image.tsx`; `data-reveal`, `data-parallax`, `data-progress`, `data-count`, `data-tone`; icons, emoji, arrows, registration marks, frame lines, coloured stripes (the grey footer hatch band excepted, see Charts), tinted panels, a second dark section, a scrim on a photo, any infinite animation, new micro-copy.

## Owner decisions (history)

Kept from the earlier DESIGN.md; superseded items are marked.

- **Reference** (2026-12-02): caladan.bio layout and pacing, Kaskaraa's own colours, type and words. *Superseded by Plate (2026-12-08): Domenico wanted about 80% of the visual layer replaced.*
- **Colour** (2026-12-04): Domenico found three colours flat and asked for colour that flows like Apple's sites, which added the stain palette, page-colour flow and blooms. *Superseded (2026-12-08): he named the purple plus four stains as too many colours and the blooms as a gimmick. The first Plate build used an ochre signal instead of purple. Decided 2026-12-08 after team feedback: the signal is the brand accent, Hematoxylin purple `#4a2d7a`, in four places only; the stain palette and blooms stay gone.*
- **Monospace** (2026-12-07, after the Unslop audit): no monospace outside code; small labels in Avenir Demi small capitals. Still in force.
- **Hero headline** (2026-12-07): Title Case, as Majed approved. Still in force.
- **Section labels** (2026-12-07): numbered labels such as "01 Journey" removed as a generated-site tell; do not bring back. The ruled section lines with registration crosses that he kept that day were removed in Plate (named as a gimmick in the redesign brief; conflict noted).
- **3D hero** (2026-12-04): a 3D wax block with a section ribbon was rejected as corny. No 3D objects in the hero.
- **Journey selection** (2026-12-04): the selected stage is marked by colour and an underline; a sprung box around it was rejected. Plate keeps the underline, in the accent.
- **Chart interaction** (2026-12-04): scrubbing and readouts came from his brief; no hover tooltips. Still in force.
- **Footer wordmark** (2026-12-02): Domenico liked the large closing wordmark. Kept, now stippled in ink.
- **News** (2026-12-04 Majed meeting): the ticker was "the only moving strip". *Superseded: the ticker was named a gimmick; the three items are now a static dated log.*
- **Order** (Majed): hero, the problem, what we are building, our story, team, contact last. Short Q&A on /about.
- **Pitch structure** (study of AI and deep-tech startup sites, Dec 2026): six-word headline on the problem or outcome, one line on what we do, a real visual, proof right after the hero, the problem shown with data, the solution in one statement, the team as credibility, one call to action.
- **Copy**: first person, concrete, short sentences, every stat next to its source. No promotional language, abstractions without a number, name or date, rhythmic three-part lists, "it's not X, it's Y", em-dash tics, closing lines that restate the section, slogan headings or sentimental filler.
- **Images**: real photographs only; no AI-generated images or video, no product renders. Do not CSS-uppercase text containing µ.

### Decided (2026-12-10)

- Paper `#f3f4f3` and ink `#141617` stay; they are the site's values even though the brand document has `#F7F6F2` and `#17161A`. The brand document should follow the site.
- Share image ground is the accent purple.
- Hero caption keeps the figure line only; the coordinates are cut.
- Portraits and lab photo stay monochrome.
- Body text stays Avenir Light 300; no Regular or Medium files will be added for now.
- The screen-reader data table stays removed. The thickness chart has no table: its buttons already read "{name}, {um} micrometres".

### Open

1. Phase 2 swaps with no layout change: Majed's cleared scan for the specimen and detail; a still-life shoot for one full-width team image.
2. Tissue type is colon by default; Majed may name another.
