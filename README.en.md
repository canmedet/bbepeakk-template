<div align="center">

<img src="screenshots/en/home.jpg" alt="Cinevia HTML Template" width="100%">

# Cinevia — HTML Template

A responsive interface template for a dark, sidebar-based movie and TV portal, written in plain HTML, CSS and JavaScript.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Template](https://img.shields.io/badge/type-HTML%20template-111111?style=flat-square)
![No dependencies](https://img.shields.io/badge/dependencies-none-111111?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-111111?style=flat-square)

**[Live preview](https://canmedet.github.io/bbepeakk-template/?lang=en)**

[Türkçe](README.md) · **English**

</div>

---

> [!IMPORTANT]
> **This is an interface template, not an application.**
> It includes no backend, database, user accounts or real video streaming. All content is sample data, and interactions are simulated in the browser only to demonstrate the UI. The player area is a placeholder. It is intended as a starting point for your own project.

## About

This template provides the interface of a movie and TV site with the classic portal layout — a sidebar plus a top navigation bar — as responsive static pages for desktop and mobile.

What's included:

- **17 static HTML pages** covering the screens a movie & TV portal typically needs
- A shared stylesheet and reusable UI components
- Four color themes: blue (default), red, green and purple
- Two languages: Turkish (default) and English — language switch in the user menu / footer, or the `?lang=en` parameter
- Responsive layout for desktop, tablet and mobile (off-canvas sidebar on mobile)
- Sample data and JavaScript interactions that show how the interface behaves

What's not included:

- A server, API or database
- Real sign-up, sign-in or authentication
- Video playback (the player area is UI only)
- External resources: icons are inline SVG, the favicon is a data URI and fonts are system fonts

## Screenshots

| Red theme | Green theme | Purple theme |
|:---:|:---:|:---:|
| ![Red theme](screenshots/en/home-red.jpg) | ![Green theme](screenshots/en/home-green.jpg) | ![Purple theme](screenshots/en/home-purple.jpg) |

| Series details | Explore |
|:---:|:---:|
| ![Series details](screenshots/en/detail.jpg) | ![Explore](screenshots/en/explore.jpg) |
| **Watch page** | **Trending** |
| ![Watch page](screenshots/en/watch.jpg) | ![Trending](screenshots/en/trending.jpg) |
| **Release schedule** | **Sign in** |
| ![Release schedule](screenshots/en/schedule.jpg) | ![Sign in](screenshots/en/signin.jpg) |

<div align="center">
<img src="screenshots/en/mobile.jpg" alt="Mobile view" width="720">
</div>

## Pages

| Page | File | Contents |
|---|---|---|
| Home | `index.html` | Hero slider, tabs, VIP notice, trailer rings, continue watching, latest additions, collections, SEO text |
| Explore | `kesfet.html` | Search, filters, genre chips, grid / list view, pagination |
| Trending | `trendler.html` | Daily / weekly / monthly ranking |
| Release schedule | `takvim.html` | 7-day schedule, reminders, live TV |
| Movie details | `film.html` | Credits, rating, cast, similar titles, comments |
| Series details | `dizi.html` | Season / episode list, cast, comments |
| Watch page | `izle.html` | Player area, source picker, episode list, lights off, report issue |
| Collections | `koleksiyonlar.html`, `koleksiyon.html` | Collection list, creation and details |
| News | `haberler.html`, `haber.html` | News list, tag filter, article page |
| Forum | `forum.html` | Categories, popular topics, new topic |
| Contact | `iletisim.html` | Form validation, contact details, FAQ |
| Sign in & sign up | `giris.html`, `kayit.html` | Form screens, password strength meter |
| Profile | `profil.html` | Watchlist, favorites, watch history, settings |
| Error page | `404.html` | Page not found |

## UI components

Components used across the pages are defined in `css/style.css` and `js/ui.js`:

- Sidebar (live search suggestions, platform sections, top of the day, upcoming titles with countdowns), top navigation and footer
- Hero slider, horizontally scrolling rows, poster cards with ribbons and badges, wide cards
- Tabs, chips, tags, pagination, ranking list
- Form fields, selects, checkboxes, password strength meter
- Notifications panel, user menu, modal and toast
- Comments (spoiler blur, likes, replies) and the player area

## Usage

No installation needed; open `index.html` directly in your browser.

```bash
git clone https://github.com/canmedet/bbepeakk-template.git
cd bbepeakk-template
```

To run it with a local server:

```bash
python -m http.server 8080
```

Since the project uses relative paths, it can be published on GitHub Pages or any static host without extra configuration.

## Adapting it to your project

| What to change | Where |
|---|---|
| Sample movie, series, news and forum data | `js/data.js` |
| Brand name and logo | `js/ui.js` → `Cine<b>via</b>`, `js/icons.js` → `IC.logo` |
| Colors and sizes | Variables at the top of `css/style.css` (`--accent`, `--accent-2`, `--side-w`, `--top-h`) |
| Menu items | `js/ui.js` → `MENU`, `MENU2`, `PLATFORM_MENU`, `TOPNAV` |
| Header, sidebar, footer and shared components | `js/ui.js` |
| Translations | `js/lang-en.js` (exact strings + pattern rules); add a `lang-xx.js` with the same structure for another language |
| Page-specific behaviour | `js/pages.js` |

To turn it into a real product, replace the sample data with an API, browser storage with a backend, and the `#player` area in `izle.html` with a `<video>` element or a licensed player.

> User actions (watchlist, favorites, comments, theme, language, etc.) are stored only in `localStorage`. Sample data can be reset via **Profile → Settings → Reset demo data**.

## Project structure

```
bbepeakk-template/
├── *.html                 Template pages
├── css/style.css          Design variables, components, responsive rules
├── js/
│   ├── icons.js           SVG icon set
│   ├── data.js            Sample content data
│   ├── i18n.js            Lightweight translation layer (language switch)
│   ├── lang-en.js         English dictionary
│   ├── pages.js           Page-specific scripts
│   └── ui.js              Shared components, sidebar, top navigation, footer
├── assets/img/            Sample images
└── screenshots/           README images
```

## Browser support

Latest versions of Chrome, Edge, Safari and Firefox; iOS Safari and Android Chrome on mobile.

## License

The code is released under the [MIT License](LICENSE).

## Disclaimer

This template is intended for educational and portfolio purposes. The posters, images and title names used as samples belong to their respective owners. If you use this template in your own project, replace these images with your own content and only use content you have the rights to distribute.
