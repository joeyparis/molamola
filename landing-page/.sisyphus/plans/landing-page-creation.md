# MolaMola Landing Page Creation

## TL;DR

> **Quick Summary**: Create a single-page static landing page for MolaMola Industries, LLC in the `landing-page/` directory using Vite and a free HTML5 template. The page will describe the business (event ticketing platform for nerd conventions), list contact info, and satisfy Stripe account verification requirements.
>
> **Deliverables**:
> - Vite project scaffolded in `landing-page/`
> - Free HTML5 template integrated and customized
> - MolaMola branding, content, and contact info added
> - Static build configured for deployment
> - Deployed to GitHub Pages or Cloudflare Pages with public URL
>
> **Estimated Effort**: Short
> **Parallel Execution**: YES - 2 waves
> **Critical Path**: T1 (Vite setup) -> T2 (template integration) -> T3 (content) -> T4 (build) -> T5 (deploy) -> F1-F4

---

## Context

### Original Request
Create the initial version of the MolaMola landing page website. Use a free existing template so we don't have to build everything from scratch. The goal is a bare minimum, decent-looking page that satisfies Stripe account verification requirements.

### Interview Summary
**Key Discussions**:
- User wants to use a free template (not building from scratch)
- Workspace is evolving into a tech workspace
- Landing page is #1 priority for June 2026
- Stripe requires: business name, description of products/services, contact info

**Research Findings**:
- Stripe verification needs: business name, description, contact email/phone/address
- Single page is sufficient for verification
- Free templates available from HTML5 UP, Start Bootstrap, etc.
- No existing web infrastructure in repo

### Metis Review
**Identified Gaps** (addressed):
- Contact info: Will use placeholders with clear instructions for user to fill in real info
- Domain: Not purchased yet - any public URL works for Stripe verification
- Legal pages: ToS/Privacy Policy may be needed later but not for initial verification
- Scope creep locked down: no contact forms, no auth, no multi-page, no backend

---

## Work Objectives

### Core Objective
Create and deploy a single-page static landing page that describes MolaMola Industries, LLC and satisfies Stripe account verification requirements.

### Concrete Deliverables
- `landing-page/` directory with Vite project
- Customized free HTML5 template with MolaMola branding
- Public URL via GitHub Pages or Cloudflare Pages

### Definition of Done
- [ ] Page loads at public URL
- [ ] Page contains: business name, description, contact info
- [ ] Page is mobile responsive
- [ ] Page looks decent (not generic AI slop)

### Must Have
- Business name: MolaMola Industries, LLC
- Description: Event ticketing platform for nerd conventions
- Contact info section (with placeholders noted for real info)
- Mobile responsive design
- Public URL for Stripe verification

### Must NOT Have (Guardrails)
- No contact form (no backend needed)
- No user authentication
- No payment processing
- No multi-page navigation
- No blog or dynamic content
- No analytics or tracking scripts
- No JavaScript frameworks (React, Vue, etc.)
- No database or CMS

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: NO (visual QA only)
- **Agent-Executed QA**: YES - Playwright for visual verification

### QA Policy
Every task MUST include agent-executed QA scenarios. Evidence saved to `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`.

- **Frontend**: Use Playwright - Navigate, assert DOM, screenshot
- **Build**: Use Bash - Run `npm run build`, verify dist/ output
- **Deploy**: Use Bash - Verify public URL loads

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Foundation):
├── Task 1: Scaffold Vite project in landing-page/
├── Task 2: Research and download free HTML5 template
└── Task 3: Set up GitHub repo / Cloudflare Pages config

Wave 2 (Implementation + Deploy):
├── Task 4: Integrate template and customize styling
├── Task 5: Add MolaMola content (business info, contact)
├── Task 6: Configure static build and deploy
└── Task 7: Verify public URL and Stripe requirements

Wave FINAL (After ALL tasks - reviews):
├── Task F1: Visual QA review (oracle)
├── Task F2: Code quality check (unspecified-high)
├── Task F3: Stripe requirement verification (unspecified-high)
└── Task F4: Scope fidelity check (oracle)
-> Present results -> Get explicit user okay
```

### Dependency Matrix

- **1**: - - 4
- **2**: - - 4, 5
- **3**: - - 6
- **4**: 1, 2 - 5, 7
- **5**: 4 - 7
- **6**: 3 - 7
- **7**: 4, 5, 6 - F1-F4

### Agent Dispatch Summary

- **1**: **3** - T1 -> `quick`, T2 -> `quick`, T3 -> `quick`
- **2**: **3** - T4 -> `visual-engineering`, T5 -> `quick`, T6 -> `quick`
- **FINAL**: **3** - F1 -> `oracle`, F2 -> `unspecified-high`, F3 -> `unspecified-high`, F4 -> `oracle`

---

## TODOs

- [x] 1. Scaffold Vite project in landing-page/

  **What to do**:
  - Initialize a new Vite project in `/Users/joey/Sites/MolaMola/landing-page/`
  - Use vanilla HTML/CSS/JS template (not React or Vue)
  - Install dependencies with npm
  - Verify `npm run dev` starts the dev server
  - Create basic file structure: index.html, src/style.css, src/main.js
  - Add `.gitignore` for node_modules, dist/

  **Must NOT do**:
  - Do NOT use React, Vue, or other JS frameworks
  - Do NOT install unnecessary dependencies
  - Do NOT put node_modules in git

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Simple project scaffolding
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 4 (needs Vite project)
  - **Blocked By**: None

  **References**:
  - Vite docs: `https://vitejs.dev/guide/` - Vanilla project setup
  - `landing-page/` directory already exists in repo

  **Acceptance Criteria**:
  - [ ] `landing-page/package.json` exists with vite dependency
  - [ ] `npm install` succeeds
  - [ ] `npm run dev` starts dev server on port 5173
  - [ ] `index.html` exists and loads without errors

  **QA Scenarios**:

  ```
  Scenario: Vite dev server starts
    Tool: Bash
    Preconditions: cd /Users/joey/Sites/MolaMola/landing-page
    Steps:
      1. npm install
      2. timeout 5s npm run dev || true
      3. curl -s http://localhost:5173 | grep -q "<html"
    Expected Result: HTML content returned, no errors
    Evidence: .sisyphus/evidence/task-1-vite-server.txt
  ```

  **Commit**: YES
  - Message: `chore(landing-page): scaffold Vite project`
  - Files: `landing-page/*` (excluding node_modules)

- [x] 2. Research and download free HTML5 template

  **What to do**:
  - Search for free, clean HTML5 landing page templates
  - Preferred sources: HTML5 UP (html5up.net), Start Bootstrap, free-css.com
  - Requirements:
    - Single-page layout
    - Mobile responsive
    - Clean, modern design (not overly corporate)
    - MIT or CC0 license (permissive)
    - No external dependencies (self-contained CSS/JS)
  - Download template and extract assets
  - Integrate template files into Vite project structure
  - Verify template renders correctly in Vite dev server
  - Keep attribution if required by license

  **Must NOT do**:
  - Do NOT use templates with restrictive licenses (GPL, proprietary)
  - Do NOT use templates requiring jQuery or heavy dependencies
  - Do NOT use templates with contact forms (no backend)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Research and file operations
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 4 (needs template assets)
  - **Blocked By**: None

  **References**:
  - HTML5 UP: `https://html5up.net/` - Free responsive templates
  - Start Bootstrap: `https://startbootstrap.com/themes/landing-page` - Free landing page themes
  - License check: Verify template is free for commercial use

  **Acceptance Criteria**:
  - [ ] Template files integrated into `landing-page/src/` and `landing-page/public/`
  - [ ] Template renders without 404 errors for CSS/JS/images
  - [ ] Design is clean and mobile responsive (visual check)

  **QA Scenarios**:

  ```
  Scenario: Template renders in Vite
    Tool: Bash
    Preconditions: Vite dev server running (from Task 1)
    Steps:
      1. curl -s http://localhost:5173 | grep -q "<body"
      2. curl -s http://localhost:5173 | grep -i "stylesheet\|css"
      3. ls landing-page/src/assets/ | wc -l
    Expected Result: Page has body content, CSS linked, assets exist
    Evidence: .sisyphus/evidence/task-2-template-render.txt
  ```

  **Commit**: YES
  - Message: `feat(landing-page): integrate free HTML5 template`
  - Files: `landing-page/src/*`, `landing-page/public/*`

- [x] 3. Set up GitHub repo / Cloudflare Pages config

  **What to do**:
  - Decide: GitHub Pages (simpler) or Cloudflare Pages (free HTTPS, better for custom domains later)
  - Default: GitHub Pages (simpler setup)
  - Create GitHub repository for MolaMola if not exists (check first)
  - Configure GitHub Pages to serve from `main` branch / `landing-page/dist` directory
  - OR configure Cloudflare Pages to build from `landing-page/` directory
  - Note: If repo doesn't exist, user may need to create it manually - add instructions

  **Must NOT do**:
  - Do NOT require custom domain (not purchased yet)
  - Do NOT set up CI/CD pipelines (overkill for single page)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Configuration and research
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 1
  - **Blocks**: Task 6 (needs deploy target configured)
  - **Blocked By**: None

  **References**:
  - GitHub Pages docs: `https://docs.github.com/en/pages` - Deployment from folder
  - Cloudflare Pages docs: `https://developers.cloudflare.com/pages` - Static site deployment

  **Acceptance Criteria**:
  - [ ] Deploy target chosen and documented in landing-page/README.md
  - [ ] If GitHub Pages: branch/folder configured
  - [ ] If Cloudflare Pages: build command and output directory set

  **QA Scenarios**:

  ```
  Scenario: Deploy config documented
    Tool: Bash
    Preconditions: None
    Steps:
      1. cat /Users/joey/Sites/MolaMola/landing-page/README.md | grep -i "deploy\|github\|cloudflare"
      2. ls /Users/joey/Sites/MolaMola/landing-page/ | grep -i "readme"
    Expected Result: README.md exists with deploy instructions
    Evidence: .sisyphus/evidence/task-3-deploy-config.txt
  ```

  **Commit**: YES
  - Message: `docs(landing-page): add deployment configuration`
  - Files: `landing-page/README.md`

- [x] 4. Integrate template and customize styling

  **What to do**:
  - Integrate the downloaded template into the Vite project
  - Adapt template CSS to work with Vite (path adjustments, asset imports)
  - Customize colors and fonts to match MolaMola identity
    - Suggested color palette: Deep blue (#1a365d) as primary, teal (#38b2ac) as accent (ocean theme matching MolaMola/sunfish)
    - Font: Inter or similar clean sans-serif
  - Add favicon (can be simple emoji or text-based initially)
  - Ensure mobile responsiveness works
  - Remove template demo content and placeholders

  **Must NOT do**:
  - Do NOT change template layout structure significantly
  - Do NOT add complex animations or transitions
  - Do NOT use copyrighted images (use Unsplash or generate simple graphics)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: CSS customization, responsive design, visual polish
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 5 (needs styled template)
  - **Blocked By**: Task 1 (Vite project), Task 2 (template assets)

  **References**:
  - Template source files (from Task 2)
  - `landing-page/src/style.css` - Main stylesheet
  - `landing-page/index.html` - Entry point

  **Acceptance Criteria**:
  - [ ] Template renders without console errors
  - [ ] Colors updated to MolaMola palette
  - [ ] Fonts updated to Inter or similar
  - [ ] Mobile responsive (test with Playwright viewport resizing)

  **QA Scenarios**:

  ```
  Scenario: Template customization renders correctly
    Tool: Playwright
    Preconditions: Vite dev server running
    Steps:
      1. Navigate to http://localhost:5173
      2. Screenshot full page
      3. Resize viewport to 375x667 (mobile)
      4. Screenshot mobile view
      5. Assert no console errors
    Expected Result: Page renders, mobile view is readable, no errors
    Evidence: .sisyphus/evidence/task-4-desktop.png, task-4-mobile.png
  ```

  **Commit**: YES
  - Message: `feat(landing-page): customize template with MolaMola styling`
  - Files: `landing-page/src/style.css`, `landing-page/index.html`

- [x] 5. Add MolaMola content (business info, contact)

  **What to do**:
  - Add content sections to index.html:
    - Hero section: Business name (MolaMola Industries, LLC) + tagline
    - About section: What we do (event ticketing platform for nerd conventions)
    - Services section: How it works (service fees on ticket sales, platform features)
    - Current client mention: "Proudly powering Holiday Matsuri" (or generic if preferred)
    - Contact section: Placeholders for email, phone, address
      - Use: `contact@molamola.com` (placeholder - user to update)
      - Use: `(555) 123-4567` (placeholder - user to update)
      - Use: `Florida, US` (placeholder - user to update with real address)
    - Footer: Copyright 2026 MolaMola Industries, LLC
  - Add meta tags: title, description, viewport
  - Add OpenGraph meta tags for social sharing
  - Ensure all text is spelled correctly
  - Keep content concise - this is for Stripe verification, not a full marketing site

  **Must NOT do**:
  - Do NOT include real sensitive contact info (use placeholders)
  - Do NOT write fake testimonials or client quotes
  - Do NOT include pricing tables or detailed feature lists
  - Do NOT use placeholder text like "Lorem ipsum"

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Content writing and HTML editing
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 7 (needs complete content)
  - **Blocked By**: Task 4 (styled template)

  **References**:
  - `landing-page/index.html` - Main content file
  - Business context from `/Users/joey/Sites/MolaMola/AGENTS.md`
  - Stripe requirements: business name, description, contact info

  **Acceptance Criteria**:
  - [ ] Page contains: MolaMola Industries, LLC name
  - [ ] Page contains: Event ticketing description
  - [ ] Page contains: Contact section with placeholders
  - [ ] Page contains: Footer with copyright
  - [ ] All placeholder contact info clearly marked (e.g., "[UPDATE]" or different color)

  **QA Scenarios**:

  ```
  Scenario: Content completeness check
    Tool: Bash
    Preconditions: Vite dev server running
    Steps:
      1. curl -s http://localhost:5173 | grep -i "mola.*mola"
      2. curl -s http://localhost:5173 | grep -i "ticketing\|convention"
      3. curl -s http://localhost:5173 | grep -i "contact"
      4. curl -s http://localhost:5173 | grep -i "copyright"
    Expected Result: All grep commands find matches
    Evidence: .sisyphus/evidence/task-5-content-check.txt
  ```

  **Commit**: YES
  - Message: `feat(landing-page): add MolaMola business content`
  - Files: `landing-page/index.html`

- [x] 6. Configure static build and deploy

  **What to do**:
  - Configure Vite for static build (`vite build` produces dist/)
  - Ensure all assets (CSS, images, fonts) are included in dist/
  - Test build locally: `npm run build` then `npx serve dist/`
  - Deploy to chosen platform (GitHub Pages or Cloudflare Pages)
  - If GitHub Pages:
    - Build locally: `npm run build`
    - Copy dist/ to branch or use GitHub Actions
    - Configure Pages to serve from dist/
  - If Cloudflare Pages:
    - Connect repo to Cloudflare Pages
    - Build command: `npm run build`
    - Output directory: `dist`
  - Verify public URL is accessible
  - Document the public URL in landing-page/README.md

  **Must NOT do**:
  - Do NOT deploy unbuilt source files
  - Do NOT forget to include dist/ assets

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Build configuration and deployment
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 7 (needs deployed URL)
  - **Blocked By**: Task 3 (deploy config), Task 5 (complete content)

  **References**:
  - Vite build docs: `https://vitejs.dev/guide/build.html`
  - GitHub Pages docs: `https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site`
  - Cloudflare Pages docs: `https://developers.cloudflare.com/pages/framework-guides/vite/`

  **Acceptance Criteria**:
  - [ ] `npm run build` succeeds without errors
  - [ ] `dist/` directory contains index.html, CSS, assets
  - [ ] Public URL is accessible and returns 200
  - [ ] URL documented in README.md

  **QA Scenarios**:

  ```
  Scenario: Build and deploy verification
    Tool: Bash
    Preconditions: cd /Users/joey/Sites/MolaMola/landing-page
    Steps:
      1. npm run build
      2. ls dist/index.html
      3. ls dist/assets/
      4. npx serve dist/ &
      5. sleep 2
      6. curl -s http://localhost:3000 | grep -q "MolaMola"
    Expected Result: Build succeeds, dist/ has files, page serves correctly
    Evidence: .sisyphus/evidence/task-6-build-deploy.txt
  ```

  **Commit**: YES
  - Message: `chore(landing-page): configure build and deploy`
  - Files: `landing-page/vite.config.js`, `landing-page/dist/*`

- [x] 7. Verify public URL and Stripe requirements

  **What to do**:
  - Open deployed page in browser (Playwright)
  - Verify all Stripe requirements are visible:
    - [ ] Business name: MolaMola Industries, LLC
    - [ ] Business description visible
    - [ ] Contact email visible
    - [ ] Contact phone visible
    - [ ] Business address visible (or placeholder)
  - Take screenshots of full page (desktop and mobile)
  - Verify page loads under 3 seconds
  - Verify no broken links or 404s
  - Document the public URL for user

  **Must NOT do**:
  - Do NOT consider task complete if Stripe requirements are not met
  - Do NOT ignore placeholder contact info (flag for user to update)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Verification and testing
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Wave 2
  - **Blocks**: Final Verification Wave F1-F4
  - **Blocked By**: Task 6 (deployed URL)

  **References**:
  - Deployed public URL (from Task 6)
  - Stripe verification requirements: business name, description, contact info

  **Acceptance Criteria**:
  - [ ] Public URL loads successfully
  - [ ] All Stripe-required content is visible
  - [ ] Page is mobile responsive
  - [ ] Screenshots captured for evidence

  **QA Scenarios**:

  ```
  Scenario: Stripe requirements verification
    Tool: Playwright
    Preconditions: Deployed URL known
    Steps:
      1. Navigate to deployed URL
      2. Screenshot full page (desktop)
      3. Screenshot full page (mobile)
      4. Assert page contains "MolaMola Industries, LLC"
      5. Assert page contains "ticketing" or "convention"
      6. Assert page contains "contact" or email-like text
      7. Check Lighthouse score (optional)
    Expected Result: All assertions pass, screenshots saved
    Evidence: .sisyphus/evidence/task-7-stripe-verify-desktop.png, task-7-stripe-verify-mobile.png
  ```

  **Commit**: YES (if any fixes needed)
  - Message: `fix(landing-page): ensure Stripe requirements met`
  - Files: As needed

---

## Final Verification Wave (MANDATORY - after ALL implementation tasks)

> 3 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
>
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**

- [x] F1. **Visual QA Review** - `oracle`
  Review the deployed landing page. Check: design quality (not generic AI slop), mobile responsiveness, color scheme consistency, readability, professional appearance. Take screenshots. Compare against "decent-looking" requirement.
  Output: `Design Quality [PASS/FAIL] | Mobile [PASS/FAIL] | Professional [PASS/FAIL] | VERDICT`

- [x] F2. **Code Quality Check** - `unspecified-high`
  Review all files in `landing-page/`. Check for: unused CSS, console.log statements, broken links, missing alt tags, accessibility issues (contrast, semantic HTML). Verify no AI slop patterns (excessive comments, generic names).
  Output: `Code Clean [PASS/FAIL] | Accessibility [PASS/FAIL] | No AI Slop [PASS/FAIL] | VERDICT`

- [x] F3. **Stripe Requirement Verification** - `unspecified-high`
  Visit deployed URL. Verify: business name present, business description present, contact email visible, contact phone visible, address visible (or placeholder flagged). Check page is publicly accessible (no auth required).
  Output: `Business Name [PASS] | Description [PASS] | Contact [PASS] | Public [PASS] | VERDICT`

---

## Commit Strategy

- **1**: `chore(landing-page): scaffold Vite project` - landing-page/package.json, landing-page/index.html, etc.
- **2**: `feat(landing-page): integrate free HTML5 template` - landing-page/src/*, landing-page/public/*
- **3**: `docs(landing-page): add deployment configuration` - landing-page/README.md
- **4**: `feat(landing-page): customize template with MolaMola styling` - landing-page/src/style.css, etc.
- **5**: `feat(landing-page): add MolaMola business content` - landing-page/index.html
- **6**: `chore(landing-page): configure build and deploy` - landing-page/vite.config.js
- **7**: `fix(landing-page): ensure Stripe requirements met` - as needed

---

## Success Criteria

### Verification Commands
```bash
# Check deployed URL is accessible
curl -s <PUBLIC_URL> | grep -i "mola.*mola"

# Check mobile responsive (Playwright)
# Navigate to URL, resize to 375x667, verify content is readable

# Check build output
ls /Users/joey/Sites/MolaMola/landing-page/dist/index.html
ls /Users/joey/Sites/MolaMola/landing-page/dist/assets/
```

### Final Checklist
- [ ] All "Must Have" present: business name, description, contact info, mobile responsive, public URL
- [ ] All "Must NOT Have" absent: no contact forms, no auth, no backend, no multi-page
- [ ] Public URL documented in README.md
- [ ] Screenshots saved to .sisyphus/evidence/
- [ ] User notified to update placeholder contact info with real details
