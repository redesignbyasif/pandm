# P&M Climate Services — Business Website

A premium, fully responsive single-page business website for **P&M Climate Services**, a Worthing-based heating and plumbing specialist serving residential, commercial and healthcare clients across West Sussex.

## What's included

- **Brand identity** built around the company logo (deep engineering blue `#1256c8` + warm orange `#f26a1e` on white)
- **Custom homepage** with hero, trust strip, about, services, why-choose-us, process, service areas, FAQ and a quote/contact section
- **Custom typography** — Montserrat (display) + Inter (body)
- **Branded photography** — generated, industry-specific imagery with the company logo composited onto workwear uniforms
- **Hand-coded SVG icons** (no icon libraries)
- **Mobile-first responsive design** with sticky header, mobile menu, accordion FAQ and smooth scrolling
- **Honest contact flow** — the quote form opens the visitor's email app with a prefilled message (no fake success states, no fake contact details)

## Project structure

```text
pandm/
├── index.html
├── assets/
│   ├── images/      # generated brand photography
│   ├── logo/        # company logo + favicon
│   └── icons/       # (icons are inline SVG in the HTML)
├── css/
│   └── style.css
├── js/
│   └── script.js
├── .nojekyll
└── README.md
```

## Local preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## GitHub Pages deployment

The site is GitHub Pages ready:

1. Push this branch to your repository.
2. In the repository, open **Settings → Pages**.
3. Set **Source** to this branch (`/root` directory).
4. Save — the site will be live at your GitHub Pages URL.

The site uses only relative asset paths, so it works correctly whether served from the repository root or a subdirectory.
