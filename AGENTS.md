# AGENTS.md
This repository contains a static personal portfolio website (zhanel-site) built with vanilla HTML5, CSS3, and JavaScript (ES6+), along with local media assets in assets/.
Repository Structure
- index.html — Semantic HTML markup for all portfolio sections and content.
- style.css — Global styles, layout rules, responsive breakpoints, and theme variables.
- script.js — Client-side interactivity, DOM manipulation, and UI state handling.
- assets/ — Local static images (me.jpg, spotify1.jpg, spotify2.jpg, games.jpg, balloons.jpg, flowers.jpg).
- README.md — Project overview, setup instructions, and TSIS #01 deployment metadata.
- AGENTS.md — Instructions and coding conventions for AI agents and contributors.
Coding Conventions
1. No Build Step / Zero Dependencies:
  - Keep the project strictly vanilla (HTML, CSS, JS). Do not introduce package managers (npm, yarn), bundlers, or external frontend frameworks unless explicitly requested.
2. HTML (index.html):
  - Use semantic HTML5 elements (<header>, <nav>, <main>, <section>, <footer>).
  - Ensure all <img> tags include descriptive alt attributes and use relative paths (./assets/...).
3. CSS (style.css):
  - Maintain responsive design across desktop, tablet, and mobile viewports.
  - Prefer CSS custom properties (:root variables) for colors, typography, and spacing consistency.
4. JavaScript (script.js):
  - Use modern, clean ES6+ syntax (const/let, arrow functions, addEventListener).
  - Avoid inline JavaScript in index.html; keep behavior separated in script.js.
  - Ensure all DOM queries safely check for element existence before attaching listeners.
Asset & Deployment Rules
- Store all new images or media inside assets/ using lowercase, web-friendly filenames without spaces.
- Keep all paths relative so the site works both locally (index.html) and on static HTTPS hosts (such as Netlify or GitHub Pages).
- Before finalizing changes for submission, verify that README.md reflects the latest public HTTPS URL and final Git commit hash.
