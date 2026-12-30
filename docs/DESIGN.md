# Design notes

## The idea

KIAS prepares, files and takes responsibility for documents. The site borrows its look from a well-kept Korean document: white paper, ink, ruled lines, a photo in an ID-photo frame, and the red seal of the office.

It should read as a private professional office: calm, exact, accountable. It deliberately avoids anything that looks like a government site (no taegeuk, no emblem).

## Four rules

1. **People first.** The home page opens with the eight leaders, by name. The headline is about putting a name to every file, and the names sit right under it.
2. **Paper, ink, celadon, seal.** Four colours. Red is the seal: the mark, the stamp on a case result, the seal next to the signature. In the form it also marks required fields and errors. It is not used for decoration.
3. **Ruled like a form.** Every section opens with an ink rule. On wide screens the section title sits in a label column on the left and the content on the right, the way a form pairs a label cell with an answer cell. Lists are ruled rows, not cards.
4. **Two languages, one voice.** The Korean and English pages share one structure. Their heading typefaces are sibling designs, so the two versions look like one firm.

## Colour

Defined in `src/assets/css/00-tokens.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#ffffff` | Page |
| `--ink` | `#14213a` | Text, rules, buttons, the dark band |
| `--slate` | `#566070` | Secondary text |
| `--celadon` | `#eaf0ec` | Quiet surfaces: page heads, alternating bands, label cells |
| `--celadon-line` | `#a9bfb3` | Frames and lines on celadon |
| `--rule` | `#d5dcd8` | Hairlines on paper |
| `--seal` | `#c8321e` | The seal, outcome stamps, required marks and errors |

Text contrast meets WCAG AA (4.5 : 1 or more) on every surface: ink on paper 16.1 : 1, slate on paper 6.4 : 1, seal red on paper 5.3 : 1, slate on celadon 5.5 : 1.

## Type

| Role | Korean pages | English pages |
| --- | --- | --- |
| Headings | Noto Serif KR 600 | Source Serif 4 (variable, 500) |
| Text and interface | Pretendard | Pretendard |

- Korean text never breaks inside a word (`word-break: keep-all`). In the home headline, words joined by a middle dot (출입국·행정) also stay on one line.
- The home headline is written as lines in `content/home.js`. On tablets and desktops each line stays on one row and the type size adjusts to fit.

## Layout

- Content width 1240 px; side margins 20 to 56 px.
- Breakpoints: 600, 700, 760, 960 (label column appears), 1100 (full menu bar).
- Phones get a fixed bar with two actions: call, request a consultation.

## Pieces worth knowing

| Piece | Where | Notes |
| --- | --- | --- |
| Photo frame | `partials/photo.ejs` | 35 × 45 ratio. Empty until the image file exists |
| Seal | `partials/sprite.ejs` | Sample mark. `#seal` is the clean version, `#seal-pressed` has small ink gaps for stamped uses. Replaced in the header and footer when a logo file is set |
| Leadership sheet | `pages/index.ejs` (`.roster`) | Eight frames in a row, 4 × 2 on phones. Photos are greyscale until hovered |
| Partner diagram | `pages/people.ejs` (`.hub`) | KIAS in the centre, partners on a ring, one line each. Arranges itself for any number; above ten it uses two rings |
| Form sheet | `pages/contact.ejs` (`.form`) | Label cells and answer cells, like an application form |
| Outcome stamp | `.stamp` | The result of a case in one or two words |
| Full menu | `partials/header.ejs` (`.site-menu`) | A panel on desktop (also opens on hover), a full-screen sheet on phones and tablets |

## Motion

Only in answer to an action: opening the menu, a dialog, a filter. The one exception is the seal on the home page, which is stamped once when the page loads. All motion is switched off for visitors who ask their device to reduce it.
