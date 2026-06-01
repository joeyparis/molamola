# Decisions

## Template Choice: Stellar by HTML5 UP
- **Why**: Clean, modern design with vibrant color palette suitable for a nerd convention ticketing platform. Has all the sections needed (hero, features, stats, CTA). Well-tested and widely used template.
- **Alternatives considered**: Paradigm Shift (too content-heavy), Story (too modular/unstructured)
- **License**: CCA 3.0 - requires attribution but no restrictions on commercial use

## File Structure
- **CSS/JS/Fonts**: Kept at root-level `assets/` directory, linked directly via HTML tags
- **Images**: Moved to `public/images/` for Vite static serving
- **SASS sources**: Kept for future customization but not used in build
- **Why**: Simplifies integration without refactoring template paths. Vite serves everything correctly.

## jQuery Retention
- Template depends on jQuery (scrollex, scrolly plugins)
- Decision: Keep as-is for now. Converting to vanilla JS adds effort without benefit for a landing page that just needs to look decent for Stripe verification.
- Future option: Replace with IntersectionObserver if jQuery removal is desired
