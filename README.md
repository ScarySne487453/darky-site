# DARKY — personal site

A dark, Tokyo Ghoul-inspired personal landing page built with plain HTML, CSS and JavaScript. The central Kaneki-inspired portrait is generated live from text glyphs in the browser; it is not an image.

## Preview locally

Open `index.html` in a browser. No build step or package installation is required.

## Publish with GitHub Pages

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/(root)**, then save.
4. Wait for GitHub Pages to publish the site.

## Customize

- Update the social URLs in the **Elsewhere** section of `index.html`.
- Change the About text in the terminal block.
- Edit colors and layout in `style.css` (main accent: `--red`).
- The generated ASCII portrait and its animation are in `script.js`.

The portrait animation updates the small code editor's highlighted line and phase label together. The layout adapts for mobile and respects reduced-motion preferences for the counter and CSS transitions.
