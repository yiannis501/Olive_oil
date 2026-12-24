# Diapontia design system (version 4)

Direction from Yiannis, 24 December 2026: use the design feel of Ionian Gold (ioniangold.com) with the Diapontia branding. This replaces version 3, which kept the bottle small.

## What comes from Ionian Gold, and what does not

Checked against the live site on 24 December 2026.

Taken: the way the shop is built. A near-white page with a lot of air, quiet serif headings, capitals only on the opening line, navigation and buttons, and products on a lit shelf. A moving line at the top, a full-screen opening on the place, one feature on the bottle, product cards, how the oil is made, the refill club, the family, four promises, then questions.

Not taken: their words, pictures, names, colours or claims. Everything that carries the brand comes from the Diapontia label.

## Rules

- **The place opens the page, the bottle follows.** The coast fills the first screen. The bottle is the first thing below it.
- **Edge-to-edge halves.** Photo or product on one side, words on the other, with no gap, frame or rounded corner.
- **One order.** Only the 750 ml bottle has a price. Planned products carry a "Coming next" tag and no price. `showComingNext` in `src/config.ts` hides them all.
- **Nothing pretends to be finished.** Family photos show a dashed box until they exist, and facts only the family knows are yellow. Stock photos show only the coast, the fruit and a press.
- **No claims without proof.** Do not print acidity, polyphenol or health claims until the laboratory result and the wording rules allow them.

## Colour, from the label

| Token | Hex | Use |
| --- | --- | --- |
| `--ivory` | `#FDFBF5` | page, and text on green |
| `--greige` | `#E6DECF` | the promises band |
| `--studio` | gradient | the lit wall and shelf behind every product |
| `--green` | `#1E2B1B` | bottle green: buttons, top line, club, footer |
| `--ink` | `#16140F` | text |
| `--muted` | `#635D50` | secondary text |

The sea in the photos is the only bright colour.

## Type, from the label

| Role | Face |
| --- | --- |
| Wordmark, opening line, navigation, buttons, prices | Cinzel 500, capitals |
| Headings and product names | Cormorant Garamond 500 |
| One line under a heading | Cormorant Garamond 500 italic |
| Text, buttons, forms | Hanken Grotesk 400 and 600 |

The fonts are served from this site, so no visitor data goes to Google.

## Layout

- Halves and cards become one column under 760 px. Home page cards become a row that swipes.
- The navigation becomes a menu under 1000 px.
- The label's tree and islands stand on the footer of every page.
- The top line pauses on hover, on focus and with its button, and does not move when the visitor asks for less motion.
