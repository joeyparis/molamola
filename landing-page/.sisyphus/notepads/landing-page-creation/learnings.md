# Learnings

## Template Selection
- **Source**: HTML5 UP (html5up.net) - reputable free template source
- **Template**: Stellar - single-page, responsive, clean design
- **License**: Creative Commons Attribution 3.0 - allows commercial use with attribution
- **Credit**: Design by HTML5 UP (@ajlkn) - keep the HTML comment header

## Vite Integration
- Vite serves any file in the project root as static assets without config
- CSS linked via `<link>` tags in HTML works fine (no need for JS imports)
- `public/` directory contents are served at root level by Vite
- Font Awesome imports via `@import url(...)` in CSS must resolve to an actual file in the same directory
- SASS source files are included but not needed for build - compiled CSS is used directly

## Template Structure
- Single page with 4 sections: Header, Introduction, First Section (features), Second Section (stats), CTA/Get Started
- Sticky navigation sidebar
- Uses jQuery for scroll effects (scrollex, scrolly plugins)
- Font Awesome 5 for icons
- Source Sans Pro font from Google Fonts

## jQuery Dependency Note
- Stellar uses jQuery for smooth scrolling and scroll-triggered effects
- This is a lightweight, stable dependency acceptable for a static landing page
- If truly vanilla JS is needed later, scroll effects can be replaced with IntersectionObserver
