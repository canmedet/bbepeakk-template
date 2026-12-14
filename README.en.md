# Cinevia — Movie & TV Portal HTML Template

An **open-source, plain HTML / CSS / JavaScript** template for dark, sidebar-based movie & TV streaming portals.
No frameworks, build tools or servers — just open `index.html`.

> ⚠️ **This is a UI template only.** It has no backend, database or real video. The player is a placeholder and
> all titles, posters and descriptions are sample data used to showcase the design.

![Home — Blue theme (default)](screenshots/en/home-blue.png)

### Color themes

| Red | Green | Purple |
| :---: | :---: | :---: |
| ![Red](screenshots/en/home-red.png) | ![Green](screenshots/en/home-green.png) | ![Purple](screenshots/en/home-purple.png) |

Switch themes live from the color dots in the user menu (remembered in the browser). For your own color, edit `--accent` / `--accent-2` in `css/style.css` or add a new `body.theme-xxx` class.

### More pages

| Series detail | Watch page |
| :---: | :---: |
| ![Series detail](screenshots/en/detail.png) | ![Watch page](screenshots/en/watch.png) |
| **Explore** | **Mobile** |
| ![Explore](screenshots/en/explore.png) | <img src="screenshots/en/mobile.png" alt="Mobile" width="260"> |

## Features

- **Portal layout:** sticky sidebar (logo, live search suggestions, menu, platform sections, popular genres, top 10 of the day, upcoming titles with countdowns, subtitle progress) + top navigation
- **Home:** auto-rotating hero slider (swipe support), *Overview / A–Z / Channels* tabs, poster cards with corner ribbons and badges, VIP notice bar, story-style trailer rings, continue watching, paginated latest additions, collections, platform promos, expandable SEO text
- **17 pages:** home, explore (filters + grid/list + pagination), trending, schedule + live TV, movie detail, series detail (seasons/episodes), watch page, collections, collection detail, news, article, forum, contact (validation), login, register (password strength), profile, 404
- **Interactions:** notifications panel, user menu, watchlist / favorites, comments (spoiler blur, likes, replies), trailer modal, “lights off”, report issue, watch-together modal, toasts
- **Accent themes:** blue (default), red, green, purple — switchable live from the user menu
- **Two languages:** Turkish (default) and English — use the language switch in the user menu / footer, or the `?lang=en` parameter
- **State** persisted in `localStorage` (login, lists, comments, theme, watched episodes)
- **Responsive:** 1280 / 1080 / 760 px breakpoints, off-canvas sidebar on mobile
- No external requests: inline SVG icons, data-URI favicon, system fonts

## Quick start

```bash
git clone https://github.com/mck44/cinevia-template.git
cd cinevia-template
# open index.html, or serve it:
npx serve .      # or: python -m http.server
```

## Customisation

| What | Where |
| --- | --- |
| Brand / logo | `Cine<b>via</b>` in `js/ui.js`, `IC.logo` in `js/icons.js` |
| Accent color | `css/style.css` → `--accent`, `--accent-2` |
| Menus | `MENU`, `MENU2`, `PLATFORM_MENU`, `TOPNAV` in `js/ui.js` |
| Content | `js/data.js` |
| Translations | `js/lang-en.js` |

The source strings are Turkish; English is provided by `js/i18n.js` + `js/lang-en.js` (exact-match dictionary plus pattern rules). Add another language by creating a `lang-xx.js` file with the same structure.

## License & notes
- Code is **MIT** licensed — see [LICENSE](LICENSE).
- Images in `assets/img` are for demo purposes only and belong to their respective owners; replace them before going live.
- Only use the template for content you have the rights to distribute.

[Türkçe README](README.md)
