<div align="center">

<img src="assets/logo.svg" alt="MadeByMyst logo" width="72" />

# MadeByMyst

### Websites, simple on purpose.

[![Live site](https://img.shields.io/badge/Live_site-madebymyst.github.io-e6588a?style=for-the-badge&logo=googlechrome&logoColor=white)](https://madebymyst.github.io)

</div>

![The MadeByMyst portfolio](assets/social-card.png)

The portfolio of **Myst**, a self-taught front-end developer in Oman who builds landing pages, business websites, online shops and dashboards for small businesses and new products, in plain HTML, CSS and JavaScript.

## Why simple?

Most people decide in a few seconds whether to stay on a website. So I keep things simple on purpose:

- **Clear.** Visitors understand what you do and what to click next, without hunting for it.
- **Fast.** No frameworks or heavy add-ons, so pages stay light even on a slow connection.
- **Easy to change.** Plain HTML, CSS and JavaScript that any developer can read and update.

## What I build

| | |
|---|---|
| **Landing pages** | One page with one job: explain your product or offer, then get people to sign up, book or get in touch. |
| **Business websites** | A few well-organised pages that show what you do and make it easy for people to reach you. |
| **Online shops** | A small shop people enjoy browsing: product pages, filters, a bag and a checkout that stay quick on any phone. |
| **Dashboards** | One page for the numbers you check every day, like sales, orders or stock, with charts that are easy to read at a glance. |

Every site works on phones, tablets and desktops, loads fast, comes with revisions, and is handed over as clean, commented code.

## Tech stack

| | |
|---|---|
| **Languages** | HTML, CSS, JavaScript, QML |
| **Tools** | Git, VS Code, Claude, Gemini |
| **System** | Arch Linux |

I use AI tools to work faster. The decisions stay with me: I choose the design, review the code and test the site before it reaches a client.

## Work

| Project | Type | Links |
|---|---|---|
| **Haven** (was SiliconVPN) | Landing page, concept brand | [Live](https://madebymyst.github.io/haven/) · [Code](https://github.com/MadeByMyst/haven) |
| **Crema** (was Logan'sCafe) | Business website, concept brand | [Live](https://madebymyst.github.io/crema/) · [Code](https://github.com/MadeByMyst/crema) |
| **Crema Dashboard** | Owner dashboard, concept brand | [Live](https://madebymyst.github.io/crema-dashboard/) · [Code](https://github.com/MadeByMyst/crema-dashboard) |
| **RECUR** | Online store, concept brand | [Live](https://madebymyst.github.io/recur/) · [Code](https://github.com/MadeByMyst/recur) |
| **MadeByMyst** | Portfolio, this repo | [Live](https://madebymyst.github.io/) |

Every project, and this site, is in English (at the root of each address) and Arabic (under `/ar/`).

## The look

Soft and flat, with a lot of life in it. No gradients, no glows and no blur.

- **One pink.** `#e6588a` fills the main buttons and the "Why simple?" band, with dark text on it. A deeper pink (light theme) or a paler one (dark theme) is used for links, so every piece of text stays easy to read.
- **A theme menu.** The palette button in the header opens Default (the pink one, light or dark, following your device until you pick) and four dark palettes developers know from their editors: Catppuccin Mocha, Gruvbox, Nord and Tokyo Night. Each one sets the same colour tokens in its own colours, with its own accent in place of the pink. The choices are kept as `mbm-theme` and `mbm-palette`, and put back before the first paint.
- **Type from Google Fonts:** Funnel Display for headings and Funnel Sans for everything else.
- **Icons from Google:** Material Symbols Rounded, loaded from Google Fonts with only the icons the site uses. They're used sparingly, only where they do a job (arrows, the menu, the theme switch, status), and their fill and weight change smoothly.

## Motion

The site moves, but every movement has a reason, and none of it happens if you've asked your device for less motion.

- The headline rises in word by word, then a pink line draws under "simple on purpose".
- Parts of each page come up into place as they scroll into view, one after another.
- A line slides under the menu to wherever you point, and under the tab you pick.
- Buttons, tabs and list rows leave a ripple where you press them.
- Work in the carousel grows into place as it slides in.
- The pink band opens out as it arrives, and its words light up in reading order as you scroll through it.
- The hourglass turns over: once in the header as a page opens, and every few seconds on the pink band.
- On the work page, the picture and words cross-fade when you pick another project. Moving between pages fades softly too, in browsers that support it.

## Pages

Each page has its own layout. The English pages are at the root; the same pages in Arabic are in `ar/` and read right to left, and EN / عربي in the header switches between them. In Arabic the type is Alexandria (headings) and Noto Sans Arabic (text), and the name MadeByMyst stays in Funnel Display.

| Page | What's on it |
|---|---|
| `index.html` | A big hello, recent work in a row you can swipe, a tab for each kind of site, why simple, and ways to get in touch |
| `work.html` | The projects in a list, with the one you pick shown in full beside it (one after another on phones) |
| `services.html` | The four kinds of site, each with its example, beside what every site comes with, then common questions |
| `about.html` | One column, read like a letter: how I work, how I use AI, the tech stack and credits |
| `contact.html` | The contact form beside the other ways to reach me and how it works |
| `404.html` | Shown by GitHub Pages for any address that doesn't exist, in English with a line in Arabic (it's the only page without an `ar/` copy) |

On wide screens the pages are in the header; on phones they sit in a bar at the bottom of the screen. Links to the old one-page site (like `/#contact`) still work: they open the page that part now lives on.

## How this site is built

| File | What it does |
|---|---|
| `styles.css` | Design tokens at the top (each colour written light first, dark second), then each part, written mobile-first. All the motion is together near the end. |
| `script.js` | The theme menu, the sliding lines, the ripple, the rise-in, the carousel buttons, the tabs, the project list, the copy button and the contact form. Every page works without it. |

The header (with the theme menu), the bar at the bottom and the footer are repeated in each page, so change them in all eleven files: six in English and five in `ar/`. The `404.html` uses addresses from the root (`/work.html`), because GitHub Pages shows it at any depth. Each project has four screenshots in `assets/`: `work-<name>.webp` (English), `work-<name>-ar.webp` (Arabic), and a dark version of each (`-dark.webp`). They sit in pairs in the pages (`class="for-light"` and `class="for-dark"`), and the page shows the one that matches its theme: dark for the dark mode, any palette, or a dark system. Both are `loading="lazy"`, so the hidden one is never downloaded.

**The offer.** A pink bar at the top of every page reads "20% discount for my first three clients", and the "How much does a website cost?" answer on `services.html` says the same. Once three clients have signed up, delete the `<div class="offer">` block from the nine pages that have it (all but the two home pages) and that sentence from the answer. To use a new icon, add its name to the `icon_names` list in the Material Symbols link in each page's `<head>` (the list stays in a-z order), then write `<span class="i" aria-hidden="true">icon_name</span>`.

No frameworks, no build step. The outside services are Google Fonts (type and icons) and [FormSubmit](https://formsubmit.co) for the contact form.

To run it locally, serve the folder and open `http://localhost:8000`:

```bash
python3 -m http.server
```

## Credits

| Asset | Source |
|---|---|
| Type | [Funnel Display and Funnel Sans](https://fonts.google.com/specimen/Funnel+Display) by NORD ID and Kristian Möller, SIL Open Font License, via Google Fonts |
| Arabic type | [Alexandria](https://fonts.google.com/specimen/Alexandria) by Mohamed Gaber and [Noto Sans Arabic](https://fonts.google.com/noto/specimen/Noto+Sans+Arabic) by Google, SIL Open Font License, via Google Fonts |
| Theme colours | [Catppuccin](https://catppuccin.com/), [Gruvbox](https://github.com/morhetz/gruvbox), [Nord](https://www.nordtheme.com/) and [Tokyo Night](https://github.com/enkia/tokyo-night-vscode-theme), all MIT License |
| Icons | [Material Symbols](https://fonts.google.com/icons) by Google, Apache License 2.0, via Google Fonts |
| Screenshots | My own concept projects |

## Work with me

<div align="center">

[![Upwork](https://img.shields.io/badge/Upwork-6FDA44?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01f1c8b9c3e2a7b9e5)
[![Freelancer](https://img.shields.io/badge/Freelancer-29B2FE?style=for-the-badge&logo=freelancer&logoColor=white)](https://www.freelancer.com/u/mystiqdev)
[![Instagram](https://img.shields.io/badge/Instagram-__mystiqdev72-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/_mystiqdev72/)

📧 mystique20084589@gmail.com

*© 2026 MadeByMyst (Shahab MD). Based in Oman.*

</div>
