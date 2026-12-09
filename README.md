# Karan Ray — Portfolio

Static site (HTML + CSS + JS, no build step). Deploy by pushing to GitHub Pages.

- `index.html` — all content (about, experience, projects, skills, education, contact)
- `styles.css` — theme (dark by default, light toggle). Colours live in `:root`.
- `script.js` — the `PROFILES` list at the top controls every social link (hero, profiles section, footer). Leave a `url` empty to hide it.
- `assets/` — `profile.jpg` (hero), `profile-2.png` (about card), `Karan_Ray_Resume.pdf`.

To swap photos, replace the files in `assets/` keeping the same names.

Run locally: `python3 -m http.server 8090 --directory portfolio`
