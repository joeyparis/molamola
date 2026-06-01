# Visual QA Issues - MolaMola Landing Page

## Critical Issues (Blockers)

1. **Mobile Navigation Completely Missing**
   - Location: `src/assets/css/main.css` line 3325
   - `#nav { display: none; }` at `max-width: 736px`
   - Users on mobile/tablet have no way to navigate sections
   - This is a broken mobile experience

2. **Missing Service Icons (2 of 3)**
   - Location: `index.html` lines 57, 62
   - Icons `fa-users` and `fa-chart-line` render as empty dark blue circles
   - Root cause: Font Awesome webfonts not copied to `dist/` during Vite build
   - `src/assets/webfonts/` exists but `dist/assets/webfonts/` does not
   - Looks broken and unprofessional

3. **Placeholder Text in Footer**
   - Location: `index.html` lines 94, 96
   - Phone: `[UPDATE] (555) 123-4567`
   - Address: `[UPDATE] Delaware, United States`
   - Extremely unprofessional for a business page
   - Would fail Stripe verification professionalism check

## High Priority Issues

4. **Clashing Background Gradient**
   - Location: `src/assets/css/main.css` line 102-106
   - Body background is template's purple/pink gradient (`#e37682` to `#5f4d93`)
   - Custom color scheme specifies deep blue (`#1a365d`) and teal (`#38b2ac`)
   - The purple gradient clashes with the professional blue/teal branding
   - Header text is dark grey on purple = poor contrast, hard to read

5. **Poor Header Contrast**
   - The hero section text (`#header.alt h1`, `#header.alt p`) is dark on purple gradient
   - Should be white or very light for readability
   - `style.css` line 20 sets h1 to white but p is only 75% white opacity
   - The dark body text color bleeds through or the gradient overpowers it

## Medium Priority Issues

6. **HTML5 UP Template Credit**
   - Location: `index.html` line 99
   - `Design: HTML5 UP` credit in footer
   - Acceptable for internal use but visible to Stripe reviewers

7. **Logo Color Mismatch**
   - Location: `public/images/logo.svg` line 8
   - Logo uses `#8cc9f0` (light blue) which doesn't match accent `#38b2ac` (teal)
   - Minor branding inconsistency

## Low Priority Issues

8. **Short Decorative Underlines**
   - Section headings have very short two-tone underlines
   - May appear as rendering glitches rather than intentional design

## Positive Findings

- Clean, professional template base (Stellar by HTML5 UP - not AI slop)
- Good responsive breakpoint coverage (360px to 1680px)
- Content is well-organized and business-appropriate
- Inter font is modern and highly readable
- Contact CTA is clear and prominent
- Layout stacks correctly on mobile (aside from nav issue)
- No horizontal scrolling issues
- Wrapper max-width adjustments work properly at small viewports
