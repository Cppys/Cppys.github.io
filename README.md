# Cppys.github.io

Personal academic homepage. Plain HTML, CSS and vanilla JavaScript — no Jekyll, no build
step, no npm, no CDN, no web fonts. Push the repo and GitHub Pages serves it as-is.

```
index.html               the whole page
404.html                 not-found page
publications.bib         BibTeX for the publication list
.nojekyll                tells GitHub Pages to skip Jekyll processing
assets/
  css/style.css          all styling; design tokens live at the top
  js/main.js             theme + language toggle, scroll-spy, BibTeX copy
  img/
    avatar.jpg           portrait (640×640)
    smade-ie.png         SMADE-IE pipeline figure, from pipeline-1.pdf
    scut-mark-light.png  SCUT emblem, dark ink — used in light theme
    scut-mark-dark.png   SCUT emblem, pale ink — used in dark theme
    favicon.svg
  files/cv.pdf           ← add your CV here to activate the sidebar link
```

## Before you publish

| What | Where | Current value |
|---|---|---|
| **Google Scholar** | `index.html` sidebar | `?user=YOUR_ID` — the link is dead until you fill this in |
| **CV** | `assets/files/cv.pdf` | not present — the sidebar CV link 404s until you add it |
| **Code link** | `index.html`, publication block | points at your GitHub profile, not the paper's repo |
| **Advisor** | `index.html` Introduction | says you are advised by Prof. Yi Cai — *inferred from the paper's author list; correct it if wrong* |
| **Chinese name** | `index.html` `.profile__name`, `main.js` `META.zh.title` | left as `Kenfeng Huang` |

Emails (`kenfenghuang@gmail.com`, `202330370891@mail.scut.edu.cn`) and the portrait are
already set.

## Deploying

```bash
git init && git add . && git commit -m "Add academic homepage"
git branch -M main
git remote add origin https://github.com/Cppys/Cppys.github.io.git
git push -u origin main
```

Then: **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**.
The site is live at `https://Cppys.github.io/` a minute or two later.

Local preview: `python -m http.server 8000` (the BibTeX clipboard copy only works over
`http://localhost` or HTTPS, not `file://`).

## Editing

**Add a publication.** Copy the whole `<article class="paper"> … </article>` block, change
the text, and give the new `<pre class="bibtex">` an `id` matching its button's
`data-bibtex` value (`data-bibtex="foo"` ↔ `id="bib-foo"`). The pipeline figure goes in the
`<figure class="paper__figure">` at the bottom of the block — full width, with a caption.

**Add an education / work row.** Copy the `<li>` in `.cv`. For another institution, save a
128×128 transparent emblem as `name-light.png` (dark ink) *and* `name-dark.png` (pale ink)
in `assets/img/` — `main.js` swaps between them when the theme changes.

**Add a section.** `index.html` has ready-made **Honors & Awards** and **Academic Service**
blocks commented out near the end of `<main>`. Delete the comment markers, fill them in,
and add a matching link to `.topbar__nav`.

**Bilingual text.** Every translatable string appears twice, tagged `data-lang="en"` and
`data-lang="zh"`; CSS keys off the `<html lang>` attribute to show one of the pair. When you
add content, add *both* versions — otherwise that line vanishes in the other language. The
choice is stored in `localStorage` and defaults to the browser's language.

**Restyle.** Every colour and font is a custom property in the `:root` blocks at the top of
`style.css`. Change `--accent` and the whole page follows.

## Notes

- Light/dark follows the OS by default; an explicit choice is remembered.
- `prefers-reduced-motion` disables the scroll animations, and a `<noscript>` rule makes the
  page fully visible with JavaScript turned off.
- There is a print stylesheet, so <kbd>Ctrl</kbd>+<kbd>P</kbd> gives a clean CV-style page.
- No web fonts are loaded, so the page renders instantly on networks where Google Fonts is
  slow or blocked.
- The SCUT emblem is recoloured from the university's official logo and is used here as a
  student affiliation mark.
