# Tanuj Darokar — TD/OS v1.0.26 Developer Portfolio

A developer operating system / build console portfolio website built with pure vanilla HTML5, CSS3, and JavaScript.

![TD/OS Portfolio Preview](assets/professional_photo.jpeg)

## ⚡ Overview

**TD/OS v1.0.26** is a dark, terminal-inspired developer build console highlighting Tanuj Darokar's software engineering background, full-stack & mobile production applications, technical skills, competitive problem-solving track record, and achievements.

- **Theme:** Dark hacker-OS aesthetic (`#07080A` background, `#0D0F13` surface panels, electric cyan `#22D3EE`, neon green `#39FF88`, secondary amber `#FBBF24`).
- **Typography:** `JetBrains Mono` for code/tags/labels, `Space Grotesk` & `Inter` for headings and body.
- **Performance:** Lightweight static files with zero external JS framework dependencies.

---

## 🚀 Key Features

1. **Terminal Boot Preloader:** Terminal boot sequence (`"Initializing TD/OS v1.0.26..."`, module checks, progress bar, skip on keypress, `sessionStorage` single-run per session).
2. **Interactive Hero HUD:** Live IST clock, status chip (`STATUS: ACTIVE · Pandhurna, IN`), dynamic particle canvas node network, typewriter tagline loop, and quick action CTAs.
3. **01 Dossier (About):** ID card frame with corner brackets, key-value system specifications table, bio, and animated stats counters (`350+ DSA problems`, `5 flagship products`, `3 AI apps`, `1 Google Office hackathon finalist`).
4. **02 Capability Matrix (Skills):** ATT&CK-style matrix grid displaying skill pills with custom tooltips (`"USED IN: <projects>"`), plus an infinite marquee track.
5. **03 Case Files (Projects):** Dynamic project cards with category filters (`All`, `Mobile`, `AI`, `Full-stack`), stack tags, links, and accessible "View Report" modal popups. Includes live app links (`Hostinng APK Hub`, `Smart Management Web`) and GitHub repository chips.
6. **04 Incident Timeline:** Chronological timeline log with glowing nodes, date tags, log file paths (`/var/log/...`), and achievement badges.
7. **05 Scoreboard:** Leaderboard table detailing hackathon rankings and certifications.
8. **06 Credentials:** Verified certification cards with issuer info and verification links.
9. **07 Secure Channel (Contact):** Terminal window UI with interactive JSON copy button, direct message form with fallback `mailto:` handler, and status indicators.
10. **Interactive Terminal Shell (`~` Key):** Full CLI terminal overlay accessible via the backtick/tilde key `~` or button triggers. Supports commands: `help`, `whoami`, `skills`, `projects`, `timeline`, `certs`, `contact`, `flags`, `matrix`, `clear`, `exit`, `sudo`.
11. **Easter-Egg Flags Counter (0/6):** Hidden achievement collectibles tracked in real time (e.g., clicking logo 5x, using CLI shell, entering Konami code `↑ ↑ ↓ ↓ ← → ← → b a`, visiting all sections, copying email, filtering projects).

---

## 🛠️ How to Edit Portfolio Content

All site content is stored in clean, structured JavaScript data arrays at the top of `script.js`. You can easily update your projects, skills, certifications, and timeline without modifying HTML markup:

- **Skills:** Edit `SKILLS_DATA` in `script.js`.
- **Projects:** Edit `PROJECTS_DATA` in `script.js`.
- **Repos:** Edit `GITHUB_REPOS` in `script.js`.
- **Timeline:** Edit `TIMELINE_DATA` in `script.js`.
- **Scoreboard:** Edit `SCOREBOARD_DATA` in `script.js`.
- **Certifications:** Edit `CERTS_DATA` in `script.js`.

---

## 💻 Running Locally

No build step, Node package installation, or compiler is required.

1. Clone or download the repository:
   ```bash
   git clone https://github.com/tanujdarokar/tanujdarokar.github.io.git
   cd tanujdarokar.github.io
   ```
2. Open `index.html` directly in any web browser, or serve using VS Code Live Server / Python HTTP server:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000` in your browser.

---

## 🌐 Deploying to GitHub Pages

1. Push the code to your GitHub repository.
2. In your repository on GitHub, navigate to **Settings → Pages**.
3. Under **Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** (or `master`), Folder: **`/ (root)`**
4. Click **Save**.

> Note: The `.nojekyll` file is included in the repository root to bypass Jekyll build processing on GitHub Pages.

---

## 📫 Contact & Links

- **Email:** [tanujdarokar777@gmail.com](mailto:tanujdarokar777@gmail.com)
- **GitHub:** [https://github.com/tanujdarokar](https://github.com/tanujdarokar)
- **LinkedIn:** [https://linkedin.com/in/tanuj-darokar-626292288](https://linkedin.com/in/tanuj-darokar-626292288)
- **Location:** Pandhurna, Madhya Pradesh, India (Open to relocation)
