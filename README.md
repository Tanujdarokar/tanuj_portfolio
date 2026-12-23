# Tanuj Darokar — Developer Portfolio

Static developer portfolio built with vanilla HTML, CSS, and JavaScript (no frameworks, no build step), ready for GitHub Pages.

## Project Structure

- `index.html` — Semantic page structure, metadata, JSON-LD `Person` schema, and accessible dialogs.
- `styles.css` — Design tokens (`:root`), layout grid, responsive breakpoints (`<= 860px`), and `prefers-reduced-motion` support.
- `script.js` — Data arrays (`ROLES_DATA`, `SKILLS_DATA`, `PROJECTS_DATA`, `CERTS_DATA`), DOM rendering, role switcher, filters, modal focus trap, hidden shell (`~`), and flag tracker.
- `.nojekyll` — Disables Jekyll processing on GitHub Pages.

## Editing Content

All dynamic sections are driven by data arrays at the top of `script.js`:

1. **Roles & Resumes (`ROLES_DATA`)**
   Update `tagline`, `resumeUrl`, and `priorityTags` for `flutter`, `web`, and `sde`.
2. **Skills (`SKILLS_DATA`)**
   Edit the 6 skill groups (`LNG · 8`, `UI · 6`, `STATE · 5`, `API · 6`, `DB + AI · 7`, `TOOLS · 8`) and each skill's `projects` tooltip string.
3. **Projects (`PROJECTS_DATA`)**
   Edit project titles, descriptions, `tags` (`mobile`, `ai`, `full-stack`, `web`), `stack`, modal fields (`problem`, `solution`, `outcome`), and replace the placeholder `githubUrl` and `demoUrl` values.
4. **Certifications & Scoreboard (`CERTS_DATA`)**
   Update rows under `certifications` and `scoreboard`.
5. **Contact Links (`index.html`)**
   Search for `TODO` comments in `index.html` and `script.js` to replace placeholder GitHub, LinkedIn, and live demo URLs.

## Adding Resume PDFs & Portrait Image

- **Resume PDFs**: Place your PDF files at the following relative paths:
  - `assets/resumes/Tanuj_Darokar_Flutter.pdf`
  - `assets/resumes/Tanuj_Darokar_Web.pdf`
  - `assets/resumes/Tanuj_Darokar_SDE.pdf`
- **Portrait Image**: In `index.html`, inside `#about .portrait-card`, replace the `<div class="portrait-placeholder">...</div>` block with:
  ```html
  <img src="assets/professional_photo.jpeg" alt="Tanuj Darokar" width="320" height="380">
  ```
  and add `.portrait-card img { width: 100%; height: 100%; object-fit: cover; border-radius: 6px; }` in `styles.css`.

## Deploying to GitHub Pages

1. Commit `index.html`, `styles.css`, `script.js`, `README.md`, `.nojekyll`, and `assets/` to your GitHub repository.
2. Push to the `main` branch.
3. Open **Settings -> Pages** on GitHub.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Because all asset paths are relative, the site works cleanly both at `https://<username>.github.io/` and under a subpath like `https://<username>.github.io/<repo-name>/`.
