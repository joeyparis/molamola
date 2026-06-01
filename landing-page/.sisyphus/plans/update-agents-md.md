# Update AGENTS.md for MolaMola Repository

## TL;DR

> **Quick Summary**: Update `/Users/joey/Sites/MolaMola/AGENTS.md` to include the new landing page requirement and reflect current June 2026 priorities.
>
> **Deliverables**:
> - Updated AGENTS.md with landing page section and current status
>
> **Estimated Effort**: Quick
> **Parallel Execution**: NO - single file edit
> **Critical Path**: T1 -> F1-F4

---

## Context

### Original Request
User wants to create or update `AGENTS.md` for the MolaMola repository. The file should be a compact instruction file that helps future OpenCode sessions avoid mistakes and ramp up quickly.

### Key Findings from Investigation
- Existing AGENTS.md is well-structured but missing the new landing page initiative
- Empty `landing-page/` directory exists in repo
- User needs a bare minimum, decent-looking landing page to satisfy Stripe account setup requirements
- No existing web infrastructure (no package.json, no build tools, no framework)
- User specified: bare minimum but decent-looking; suggested Vite or Astro as potential build tools
- Current priorities have shifted since May 2026 - landing page is now #1 priority

### What to Preserve from Existing AGENTS.md
- Business context (LLC details, revenue model, clients)
- Directory structure (beancount, plans, documents, compliance, banking)
- Beancount conventions (currency, naming, Expenses:Review pattern)
- Key constraints (no credentials in plain text, no fake data, separation)
- Reference to personal BeanHub

### What to Add/Update
- `landing-page/` directory in directory structure
- New "Landing Page" section explaining purpose, tech choice, and deploy approach
- Update "Current Priorities" from May 2026 to June 2026
- Add landing page as #1 priority
- Add note in Key Constraints about keeping tech simple
- Include software guidance: Vite or Astro recommended for landing page

---

## Work Objectives

### Core Objective
Update AGENTS.md to reflect the new landing page requirement and current priorities while maintaining the compact, high-signal style.

### Concrete Deliverables
- Updated `/Users/joey/Sites/MolaMola/AGENTS.md`

### Definition of Done
- [ ] AGENTS.md includes landing page section
- [ ] Directory structure table includes landing-page/
- [ ] Current priorities updated to June 2026 with landing page as #1
- [ ] File remains compact and high-signal (under 70 lines)

### Must Have
- Landing page purpose and tech approach documented
- Updated priorities
- All existing useful guidance preserved

### Must NOT Have (Guardrails)
- No long tutorials or exhaustive file trees
- No speculative claims
- No content better stored elsewhere

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO (document workspace, not software project)
- **Automated tests**: None
- **Agent-Executed QA**: YES

### QA Policy
Evidence saved to `.sisyphus/evidence/task-1-agents-md-update.txt`.

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Single task):
└── Task 1: Update AGENTS.md with landing page context and current priorities
```

### Dependency Matrix

- **1**: - - None

### Agent Dispatch Summary

- **1**: **1** - T1 -> `quick`

---

## TODOs

- [x] 1. Update AGENTS.md

  **What to do**:
  - Read existing `/Users/joey/Sites/MolaMola/AGENTS.md`
  - Update directory structure table to include `landing-page/`
  - Add "Landing Page" section after Directory Structure:
    - Purpose: Satisfy Stripe requirements for new account setup
    - Scope: Bare minimum, decent-looking page describing the business
    - Tech stack recommendation: Vite (simple, fast) or Astro (static site generation, minimal JS)
    - Content: What MolaMola does (event ticketing platform for nerd conventions), business info
    - Deploy: Simple static hosting (GitHub Pages, Cloudflare Pages, or similar)
  - Update "Current Priorities" from "May 2026" to "June 2026"
  - Reorder priorities:
    1. Landing page creation for Stripe requirements
    2. Florida Foreign LLC paperwork arrival
    3. Chase business bank account opening (blocked on #2)
    4. Business plan completion
    5. Expense tracking setup via Beancount
  - Add note in Key Constraints: "This is a document workspace, not a software project - keep tech simple"
  - Add reference to STATUS.md in Reference section
  - Ensure file remains compact (under 60 lines) and high-signal

  **Must NOT do**:
  - Do not add generic development advice
  - Do not add exhaustive file trees
  - Do not include speculative or unverified claims
  - Do not bloat the file with obvious conventions

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Single file edit, straightforward content update
  - **Skills**: []
    - No special skills needed for document editing

  **Parallelization**:
  - **Can Run In Parallel**: NO
  - **Parallel Group**: Sequential
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - Existing `/Users/joey/Sites/MolaMola/AGENTS.md` - Current content to preserve and update
  - `/Users/joey/Sites/MolaMola/STATUS.md` - For current priorities reference
  - `/Users/joey/Sites/MolaMola/.sisyphus/plans/molamola-business-setup.md` - Original business context

  **Acceptance Criteria**:
  - [ ] File updated and saved to `/Users/joey/Sites/MolaMola/AGENTS.md`
  - [ ] File contains "Landing Page" section with Vite or Astro recommendation
  - [ ] File contains updated "Current Priorities (June 2026)"
  - [ ] All existing sections preserved (Business Context, Directory Structure, Beancount Conventions, Key Constraints, Reference)
  - [ ] File is under 70 lines

  **QA Scenarios**:

  ```
  Scenario: Verify AGENTS.md content
    Tool: Bash (cat)
    Preconditions: File exists at /Users/joey/Sites/MolaMola/AGENTS.md
    Steps:
      1. cat /Users/joey/Sites/MolaMola/AGENTS.md
      2. grep -q "landing-page/" AGENTS.md
      3. grep -q "Landing Page" AGENTS.md
      4. grep -q "June 2026" AGENTS.md
      5. grep -q "Stripe" AGENTS.md
      6. grep -E "Vite|Astro" AGENTS.md
      7. wc -l AGENTS.md | awk '{print $1}'
    Expected Result: All grep commands succeed, line count < 70
    Evidence: .sisyphus/evidence/task-1-agents-md-update.txt
  ```

  **Commit**: YES
  - Message: `docs: update AGENTS.md with landing page context and June 2026 priorities`
  - Files: `AGENTS.md`

---

## Final Verification Wave

- [x] F1. **Plan Compliance Audit** - `oracle`
  VERDICT: APPROVE - All original sections preserved, new content present, 55 lines (under 70), no speculative claims
  Read the updated AGENTS.md. Verify all sections from original are preserved. Verify new sections exist. Verify line count < 60. Verify no speculative claims.
  Output: `VERDICT: APPROVE/REJECT`

- [x] F2. **Scope Fidelity Check** - `oracle`
  VERDICT: APPROVE - All 8 planned updates verified (landing-page/, Landing Page section, June 2026 priorities, Vite/Astro, STATUS.md reference, 55 lines)
  Compare updated AGENTS.md against this plan's TODO. Verify all updates listed in "What to do" were applied.
  Output: `VERDICT: APPROVE/REJECT`

---

## Commit Strategy

- **1**: `docs: update AGENTS.md with landing page context and June 2026 priorities` - AGENTS.md

---

## Success Criteria

### Verification Commands
```bash
grep -q "landing-page/" /Users/joey/Sites/MolaMola/AGENTS.md
grep -q "Landing Page" /Users/joey/Sites/MolaMola/AGENTS.md
grep -q "June 2026" /Users/joey/Sites/MolaMola/AGENTS.md
grep -q "Stripe" /Users/joey/Sites/MolaMola/AGENTS.md
grep -E "Vite|Astro" /Users/joey/Sites/MolaMola/AGENTS.md
[ $(wc -l < /Users/joey/Sites/MolaMola/AGENTS.md) -lt 70 ] && echo "PASS: Under 70 lines"
```

### Final Checklist
- [ ] All "Must Have" present
- [ ] All "Must NOT Have" absent
- [ ] File is compact and high-signal
