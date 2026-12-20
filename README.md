# Atharv Chavan, Portfolio

A fast, dark, single-page portfolio for a DevOps engineer intern. It is built with plain HTML, CSS and JavaScript, with no frameworks and no build step.

**Live site:** https://atharvchavanportfolio.netlify.app

---

## What's on the page

| Section | What it shows |
| --- | --- |
| **Hero** | My name, a short intro and the core stack: Linux, Docker, GitHub Actions, Observability |
| **Internship** | The four projects I completed at UpStartIntern, and the release that passed its health check while failing 40% of requests |
| **Pipeline** | An animated CI/CD run that plays when you scroll to it |
| **Projects** | Four hands-on projects, with what each one does |
| **Contact** | Email, phone, GitHub, LinkedIn and a copy-email button |

## Built with

- **HTML5** for the structure
- **CSS3** for the black layout, grid, and light motion that respects reduced-motion settings
- **JavaScript** for the pipeline animation, the typed log and the copy-to-clipboard button
- **Geist** and **Geist Mono** fonts from Google Fonts

## Project structure

```
portfolio/
├── index.html      # page content
├── style.css       # all styling
├── script.js       # animations and the copy button
├── assets/
│   └── bg.png      # hero background image
└── README.md
```

## Run it locally

No install is needed.

```bash
git clone https://github.com/atharvvchavan/portfolio.git
cd portfolio
```

Then double-click `index.html` to open it in your browser.

Or serve it with Python:

```bash
python3 -m http.server 8000
```

and open http://localhost:8000.

## Deploy with GitHub Pages

1. Push the files to the `main` branch.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose **main** and **/ (root)**, then click **Save**.
5. After a minute or two, the site is live.

## Make it your own

- **Text and links:** edit `index.html`.
- **Colors and fonts:** change the variables at the top of `style.css` (`--bg`, `--ink`, `--mute`, `--ok`).
- **Pipeline stages:** edit the `stages` list at the top of `script.js`.
- **Background image:** replace `assets/bg.png` with another image.

## Contact

- Email: chavanatharvv@gmail.com
- GitHub: [atharvvchavan](https://github.com/atharvvchavan)
- LinkedIn: [Atharv Chavan](https://www.linkedin.com/in/atharvvchavan)

---

Built by Atharv Naresh Chavan, Navi Mumbai, India.