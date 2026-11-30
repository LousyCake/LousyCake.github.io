# Personal Portfolio Website

This repository contains the source for the GitHub Pages website published at [lousycake.github.io](https://lousycake.github.io/).

## Overview

The site is a static portfolio built with HTML, CSS, and JavaScript. Its source includes page layouts, visual assets, custom fonts, styling, and interaction scripts.

## Features documented in the source

- Responsive portfolio pages.
- Dark and light visual themes.
- Interactive image-grid presentation.
- Dedicated content pages and visual sections.
- Custom typography and animation/scroll-related scripts.

## Technology

- HTML5
- CSS3
- JavaScript
- GitHub Pages

## Repository structure

```text
.
├── Fonts/       # Local web fonts
├── Images/      # Portfolio artwork and visual assets
├── css/         # Page and theme stylesheets
├── img/         # Image-grid assets
├── js/          # Interaction and animation scripts
├── index.html
├── about.html
└── README.md
```

## Local preview

Because this is a static website, it can be previewed with a local HTTP server.

For example, with Python installed:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

Some browser features may behave differently when opening HTML files directly from the filesystem, so using a local HTTP server is recommended.

## Deployment

The public site is hosted through GitHub Pages. Changes pushed to the configured publishing branch are reflected according to the repository's Pages configuration.

## Maintenance notes

- Keep asset paths and filename casing consistent; GitHub Pages hosting is case-sensitive.
- Optimize large images and fonts to improve page load performance.
- Test page layouts and navigation at desktop and mobile widths before publishing.
- Avoid committing generated build artifacts or unused dependencies.

## License

Refer to the repository's [LICENSE](./LICENSE) file if present and to the licenses of any third-party assets or fonts used by the site.
