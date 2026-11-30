# Sujan Kurumbang — Personal Portfolio

A premium, fully responsive personal portfolio for **Sujan Kurumbang** — Web Developer, Python Developer & Technology Enthusiast from Nepal.

Built with **HTML5, CSS3 and Vanilla JavaScript only**: no frameworks, no build step, no dependencies.

---

## ✨ Features

| Area | Details |
|------|---------|
| **Design** | Dark navy theme, emerald→cyan gradients, glassmorphism cards, animated gradient orbs, morphing profile frame |
| **Theme** | Dark / light mode toggle, remembers your choice, follows the OS setting by default, no flash on load |
| **Navigation** | Sticky glass header, mobile hamburger menu (Esc to close), smooth scrolling, active-link scroll spy, scroll progress bar, back-to-top |
| **Hero** | Profile photo, typing role animation, *Explore My Work* + *Contact Me* buttons, phone / WhatsApp / Gmail / Facebook links |
| **About** | Biography, quick facts, mission, vision, core values |
| **Skills** | HTML, CSS, JavaScript, Python, FastAPI, PostgreSQL, SQLAlchemy, Git, Tkinter |
| **Services** | Website Development, Python Software, Backend/API, Database Management, IT Solutions |
| **Portfolio** | SK Note Book, SK SMS, Python Desktop Applications, QR Code Generator, with filters, tech tags, status badges and screenshot slots |
| **Philosophy** | 4-step working process + personal quote |
| **Gallery** | Six-photo grid (`1.jpeg`–`6.jpeg`) with a full-screen viewer: arrow keys, swipe, Esc to close. To add a photo, copy one `<li class="gallery__item">` in `index.html` |
| **FAQ** | Accessible accordion (ARIA, arrow-key navigation, smooth height animation) |
| **Contact** | Validated form that sends via **WhatsApp** or **email** (no server needed), copy-email button, direct channels |
| **SEO** | Meta description, Open Graph, canonical URL, JSON-LD `Person` schema, semantic HTML |
| **Accessibility** | Skip link, landmarks, ARIA labels, visible focus, live regions, `prefers-reduced-motion` support, works without JS |

---

## 📁 Project structure

```
Personal Website/
├── index.html     # Page markup, SEO meta, SVG icon sprite
├── style.css      # Design tokens, themes, layout, components, responsive rules
├── script.js      # All interactions (modular, commented)
├── Photo.jpeg     # Profile photo used in the hero
└── README.md
```

Optional: add project screenshots at these paths and they appear automatically (until then, a styled preview illustration is shown):

```
assets/images/projects/sk-notebook.png
assets/images/projects/sk-sms.png
assets/images/projects/desktop-apps.png
assets/images/projects/qr-generator.png
```

Recommended size: **1600 × 1000 px** (16:10).

---

## ✏️ Customising

Before publishing, check these items:

1. **Facebook URL:** search `index.html` for `facebook.com/` (4 places, marked `TODO`) and replace with your exact profile link. Also update `sameAs` in the JSON-LD block.
2. **Canonical / OG URL:** replace `https://sujankurumbang.netlify.app/` with your real domain after deploying.
3. **Project details:** each project card has a description, tech tags and a status badge. Make sure they match reality. Status classes:
   - `status--progress`: In Development (amber)
   - `status--active`: Ongoing (cyan)
   - `status--done`: Completed (green). Use only when a project is truly finished.
4. **Testimonials:** a ready-made section is commented out in `index.html`. Uncomment it **only with real client testimonials**.
5. **Colours / fonts:** edit the variables at the top of `style.css` (`:root` and `[data-theme="light"]`).
6. **Typing roles / contact numbers:** edit `CONFIG` at the top of `script.js`.

---

## 🖥️ Run locally

No installation is needed. Choose one of these options:

**Option A: open the file**
Double-click `index.html`.

**Option B: local server (recommended, matches the live site)**

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

**Option C: VS Code**
Install the *Live Server* extension, right-click `index.html`, then choose **Open with Live Server**.

---

## 🚀 Publish

### GitHub Pages

1. Create a new public repository on GitHub (for example `portfolio`).
2. Upload the files, or push them from this folder:

```powershell
git init
```
```powershell
git add .
```
```powershell
git commit -m "Initial portfolio"
```
```powershell
git branch -M main
```
```powershell
git remote add origin https://github.com/<your-username>/portfolio.git
```
```powershell
git push -u origin main
```

3. On GitHub, go to **Settings → Pages → Build and deployment**. Set Source to **Deploy from a branch**, Branch to `main` and the folder to `/ (root)`, then click **Save**.
4. After about a minute, your site is live at `https://<your-username>.github.io/portfolio/`.

> Tip: name the repository `<your-username>.github.io` to serve the site at the root domain.

### Netlify

**Drag & drop (fastest):** sign in at [app.netlify.com](https://app.netlify.com), open **Sites**, and drag the whole project folder onto the deploy area.

**From GitHub (auto-deploys on every push):** choose **Add new site → Import an existing project**, then pick your repository. Leave the build command empty and set the publish directory to `/`, then deploy.

You can change the site name under **Site configuration → Change site name** (for example `sujankurumbang.netlify.app`).

---

## ✅ Browser support

Latest Chrome, Edge, Firefox and Safari, on desktop and mobile. On older browsers, glass effects and `color-mix()` degrade gracefully.

---

© Sujan Kurumbang. All rights reserved.
