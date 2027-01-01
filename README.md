# 🎨 Durdona Gallery

A one-page website for a fictional Uzbek art gallery, built with plain **HTML, CSS and JavaScript** — no framework, no build step, no backend. The interface is in Uzbek (new Latin alphabet).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)

![Desktop hero](screenshots/desktop-hero.webp)

## ✨ Features

- **Artworks grid** — 12 artworks rendered from a data array in `script.js`, each with category badge, artist, price and year.
- **Category filter** — 7 buttons (all + painting, sculpture, miniature, calligraphy, graphics, applied art); the 6 category cards below also apply the filter and scroll back to the grid.
- **Artwork modal** — opens on click or <kbd>Enter</kbd>, shows the large image, year, size, technique, description and price; closes with <kbd>Esc</kbd>, the × button or a backdrop click and returns focus to the card. "Asar haqida söraş" pre-fills the contact form with the artwork's title.
- **Exhibitions, artists, testimonials** — 3 upcoming exhibitions, 4 artists and 3 visitor quotes, all rendered from data.
- **Animated stats** — hero counters (150+, 45+, 25+, 5 000+) count up when they scroll into view; skipped with `prefers-reduced-motion`.
- **Navigation** — fixed navbar, active link follows the section in view, hamburger menu under 900 px (`aria-expanded`, closes on link or outside click).
- **Contact form & newsletter** — validated in the browser (name, email, optional phone, message; newsletter detects duplicates). There is no server, so entries are kept in `localStorage` (`durdona-contact`, `durdona-newsletter`) and a confirmation message is shown.
- **Safe rendering** — every piece of data and user input is inserted with `textContent`, never `innerHTML`.
- **Responsive** — layouts for desktop, tablet and phones down to 360 px without horizontal scrolling.

All gallery content (artworks, artists, quotes, address, phone) is **fictional demo data**. The 12 artwork images are original SVG illustrations made for this repository (`images/artworks/`), so the page needs no external image hosting.

## 📸 Screenshots

### Desktop (1440 × 900)

| Hero | Artworks + filter |
|---|---|
| ![Hero](screenshots/desktop-hero.webp) | ![Artworks](screenshots/desktop-artworks.webp) |
| **Artwork modal** | **Categories** |
| ![Modal](screenshots/desktop-modal.webp) | ![Categories](screenshots/desktop-categories.webp) |
| **Exhibitions** | **Artists** |
| ![Exhibitions](screenshots/desktop-exhibitions.webp) | ![Artists](screenshots/desktop-artists.webp) |
| **Testimonials** | **Contact** |
| ![Testimonials](screenshots/desktop-testimonials.webp) | ![Contact](screenshots/desktop-contact.webp) |

### Mobile (390 × 844)

| Hero | Menu | Artworks | Modal | Contact |
|---|---|---|---|---|
| ![Mobile hero](screenshots/mobile-hero.webp) | ![Mobile menu](screenshots/mobile-menu.webp) | ![Mobile artworks](screenshots/mobile-artworks.webp) | ![Mobile modal](screenshots/mobile-modal.webp) | ![Mobile contact](screenshots/mobile-contact.webp) |

## 🚀 Getting started

```bash
git clone https://github.com/Iqbolshoh/html-art-gallery.git
cd html-art-gallery
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly from disk also works. Fonts (Google Fonts) and icons (Font Awesome 6.5.1, cdnjs) load from a CDN, so they need an internet connection.

## 📂 Project structure

```text
html-art-gallery/
├── index.html            # Page markup: navbar, hero, sections, modal, footer
├── style.css             # All styles, responsive breakpoints, animations
├── script.js             # Data arrays + rendering, filter, modal, counters, forms
├── images/artworks/      # 12 original SVG artwork illustrations
├── screenshots/          # README screenshots (WebP)
└── LICENSE
```

## 🔧 Customising

- **Add an artwork** — append an object to `artworks` in `script.js` (`title`, `artist`, `category`, `image`, `price`, `year`, `size`, `technique`, `desc`) and put `images/artworks/<image>.svg` next to the others. `category` must be one of the keys in `CATEGORY_LABELS`.
- **Add a category** — add a key to `CATEGORY_LABELS`, an entry to `categories` (Font Awesome icon + count) and a matching `filter-btn` in `index.html`.
- **Exhibitions / artists / testimonials** — edit the `exhibitions`, `artists` and `testimonials` arrays.
- **Colours** — the palette is violet `#8b5cf6`, fuchsia `#d946ef` and amber `#f59e0b` on a warm `#f5f0eb` background, defined directly in `style.css`.
- **Real form delivery** — replace `saveLocally()` calls in `initContactForm()` / `initNewsletter()` with a `fetch()` to your own endpoint.

## 📜 License

[MIT](LICENSE) © 2026 Iqbolshoh Ilhomjonov

## 📬 Connect with Me

<p align="center">
  <a href="https://iqbolshoh.uz"><img src="https://img.shields.io/badge/Website-iqbolshoh.uz-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website"></a>
  <a href="mailto:iilhomjonov777@gmail.com"><img src="https://img.shields.io/badge/Email-iilhomjonov777%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email"></a>
  <a href="tel:+998997799333"><img src="https://img.shields.io/badge/Phone-%2B998%2099%20779%2093%2033-25D366?style=for-the-badge&logo=phone&logoColor=white" alt="Phone"></a>
  <a href="https://github.com/iqbolshoh"><img src="https://img.shields.io/badge/GitHub-iqbolshoh-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub"></a>
  <a href="https://linkedin.com/in/iqbolshoh"><img src="https://img.shields.io/badge/LinkedIn-iqbolshoh-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <a href="https://t.me/+998997799333"><img src="https://img.shields.io/badge/Telegram-Message-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram"></a>
  <a href="https://wa.me/998997799333"><img src="https://img.shields.io/badge/WhatsApp-Chat-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp"></a>
  <a href="https://instagram.com/iqbolshoh.dev"><img src="https://img.shields.io/badge/Instagram-iqbolshoh.dev-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram"></a>
  <a href="https://x.com/iqbolshoh_dev"><img src="https://img.shields.io/badge/X-iqbolshoh__dev-000000?style=for-the-badge&logo=x&logoColor=white" alt="X"></a>
  <a href="https://www.youtube.com/@iqbolshoh_dev"><img src="https://img.shields.io/badge/YouTube-iqbolshoh__dev-FF0000?style=for-the-badge&logo=youtube&logoColor=white" alt="YouTube"></a>
</p>
