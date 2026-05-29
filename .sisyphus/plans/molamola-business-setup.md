# MolaMola Business Workspace Setup

## TL;DR

> **Quick Summary**: Set up /Users/joey/Sites/MolaMola as a git-tracked business workspace for MolaMola Industries, LLC (Delaware single-member LLC, event ticketing software). Initialize directory structure, create AGENTS.md for future OpenCode sessions, scaffold a Beancount ledger, draft business plan templates, organize existing documents, and prep checklists for Florida Foreign LLC registration and Chase business banking.
>
> **Deliverables**:
> - Git repo with `.gitignore` and directory structure
> - `AGENTS.md` with repo-specific guidance for agents
> - Beancount ledger with chart of accounts for event ticketing LLC
> - Business plan templates (executive summary, marketing, financials, operations)
> - Document organization system for existing and incoming paperwork
> - Florida compliance checklist
> - Chase business bank account prep checklist
>
> **Estimated Effort**: Short
> **Parallel Execution**: YES - 3 waves
> **Critical Path**: T1 (git) -> T2 (directories) -> T4 (beancount) -> T6 (checklists) -> F1-F4

---

## Context

### Original Request
User wants to use /Users/joey/Sites/MolaMola to track MolaMola Industries, LLC. Current contents: two PDFs (Certificate of Organization and EIN). Needs Beancount expense tracking, business plans, document organization, and prep for Florida Foreign LLC + Chase banking.

### Interview Summary
**Key Discussions**:
- Business model: Event ticketing portal (Ticketmaster/Eventbrite for nerd conventions). Revenue from service fees on ticket sales. Currently powers Holiday Matsuri, expanding to additional conventions.
- LLC: Single-member, organized in Delaware (filed Feb 24, 2026, File #10521776), Foreign LLC filing in Florida pending (LegalZoom, expected next week).
- Accounting: Separate Beancount book in this repo (not merged with personal BeanHub).
- Urgency: Chase business bank account opening once Florida paperwork arrives.

**Research Findings**:
- Existing personal Beancount at /Users/joey/Sites/beancount/ uses beanhub with Nix flake, `.beanhub/imports.yaml`, `import-data/` directory.
- User is already familiar with Beancount/BeanHub workflow.
- No existing AGENTS.md, README, or repo structure.

### Metis Review
**Identified Gaps** (addressed):
- Business activity: Event ticketing SaaS/platform (answered by user).
- Single-member vs multi-member: Single-member (answered by user).
- Revenue model: Service fees per ticket sale (answered by user).
- State of organization: Delaware (verified from PDF).
- Separate vs sub-book: Separate book in this repo (answered by user).
- Missing: No questions about employees/contractors (none yet), no vendor info (not needed yet).

---

## Work Objectives

### Core Objective
Transform an empty directory with two PDFs into a structured, git-tracked business workspace for MolaMola Industries, LLC with accounting, planning, and compliance tooling.

### Concrete Deliverables
- `AGENTS.md` - Instruction file for future OpenCode sessions
- `.git/` - Initialized git repository
- `beancount/` - Directory with Beancount ledger files
- `plans/` - Business plan markdown templates
- `documents/` - Organized document storage (existing + incoming)
- `compliance/` - Florida compliance tracker
- `banking/` - Chase bank account prep materials

### Definition of Done
- [ ] Git repo initialized with clean history
- [ ] Beancount files pass `bean-check` validation
- [ ] Directory structure exists and is logical
- [ ] AGENTS.md covers the essentials for future agents
- [ ] All checklists are actionable and specific to MolaMola

### Must Have
- Git repo with sensible `.gitignore`
- Beancount chart of accounts for event ticketing LLC
- AGENTS.md with repo context
- Florida Foreign LLC compliance checklist
- Chase business bank account opening checklist

### Must NOT Have (Guardrails)
- No sensitive credentials (SSN, bank passwords, API keys) in plain text
- No fake or placeholder business plan content (templates only, user fills in)
- No over-engineered automation (this is a startup workspace, keep it lean)
- No merging with personal Beancount (keep business separate)

---

## Verification Strategy

### Test Decision
- **Infrastructure exists**: NO (this is a document workspace, not a software project)
- **Automated tests**: None needed
- **Agent-Executed QA**: YES - Every task includes verification commands (git status, file existence, Beancount validation)

### QA Policy
Every task includes agent-executed QA scenarios. Evidence saved to `.sisyphus/evidence/`.
- **Document validation**: Bash (file existence, content checks)
- **Beancount validation**: Bash (`bean-check` or syntax validation)

---

## Execution Strategy

### Parallel Execution Waves

```
Wave 1 (Start Immediately - foundation + scaffolding):
├── Task 1: Initialize git repo + .gitignore
├── Task 2: Create directory structure
├── Task 3: Write AGENTS.md
└── Task 4: Organize existing documents

Wave 2 (After Wave 1 - Beancount + Templates):
├── Task 5: Scaffold Beancount ledger
├── Task 6: Create business plan templates
└── Task 7: Create compliance + banking checklists

Wave 3 (After Wave 2 - Integration + Polish):
├── Task 8: Verify Beancount syntax and structure
└── Task 9: Final review and cleanup

Wave FINAL (After ALL tasks - 4 parallel reviews, then user okay):
├── Task F1: Plan compliance audit (oracle)
├── Task F2: File structure review (unspecified-high)
├── Task F3: Content accuracy review (unspecified-high)
└── Task F4: Scope fidelity check (deep)
-> Present results -> Get explicit user okay
```

### Dependency Matrix
- **1**: None - 2, 3, 4
- **2**: 1 - 5, 6, 7
- **3**: None (can start with 1) - none
- **4**: None (can start with 1) - none
- **5**: 2 - 8
- **6**: 2 - none
- **7**: 2 - none
- **8**: 5 - 9
- **9**: 8 - F1-F4
- **F1-F4**: 9 - user okay

---

## TODOs

- [ ] 1. **Initialize Git Repo and .gitignore**

  **What to do**:
  - Run `git init` in `/Users/joey/Sites/MolaMola`
  - Create `.gitignore` that excludes: PDFs (existing docs are originals, keep them in repo but track future text files), `.DS_Store`, any future credential files, Beancount generated reports
  - Make initial commit with existing PDFs (they are incorporation docs, should be tracked)
  - Set git user if not configured (but don't override global config)

  **Must NOT do**:
  - Do not add fake files or placeholder content
  - Do not configure git hooks or CI/CD (not needed for document repo)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T2, T3, T4)
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - Git docs: `https://git-scm.com/docs/gitignore` - Standard ignore patterns

  **Acceptance Criteria**:
  - [ ] `git status` shows "On branch main" (or master), clean working tree after commit
  - [ ] `.gitignore` exists and contains at least: `*.DS_Store`, `*.pdf` (or specific doc exclusions if user wants), `credentials*`, `.env*`
  - [ ] Initial commit includes the two existing PDFs

  **QA Scenarios**:
  ```
  Scenario: Verify git repo initialized
    Tool: Bash
    Preconditions: None
    Steps:
      1. cd /Users/joey/Sites/MolaMola && git status
    Expected Result: Output contains "On branch main" or "On branch master", no uncommitted changes
    Evidence: .sisyphus/evidence/task-1-git-status.txt

  Scenario: Verify .gitignore exists and is sensible
    Tool: Bash
    Preconditions: Git repo initialized
    Steps:
      1. cat /Users/joey/Sites/MolaMola/.gitignore
    Expected Result: File exists and contains patterns for .DS_Store and sensitive files
    Evidence: .sisyphus/evidence/task-1-gitignore.txt
  ```

  **Commit**: YES
  - Message: `chore: initialize git repo and .gitignore`
  - Files: `.gitignore`, `.git/`
  - Pre-commit: none

- [ ] 2. **Create Directory Structure**

  **What to do**:
  - Create directories:
    - `beancount/` - For all Beancount ledger files
    - `plans/` - For business plan markdown documents
    - `documents/` - For organized business documents
      - `documents/incorporation/` - Existing + future formation docs
      - `documents/compliance/` - Florida filings, annual reports
      - `documents/banking/` - Bank statements, agreements
      - `documents/contracts/` - Client contracts, vendor agreements
      - `documents/tax/` - Tax filings, 1099s, etc.
    - `compliance/` - Checklists and trackers
    - `banking/` - Bank account prep and ongoing banking docs
    - `.sisyphus/` - Already exists (for OpenCode tracking)
  - Add a `README.md` at root explaining the workspace purpose and directory guide

  **Must NOT do**:
  - Do not create deeply nested structures beyond what's listed
  - Do not add template files in this task (templates come in T5-T7)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T1, T3, T4)
  - **Blocks**: T5, T6, T7
  - **Blocked By**: None

  **References**:
  - None needed (standard directory creation)

  **Acceptance Criteria**:
  - [ ] All directories listed above exist
  - [ ] `README.md` exists with brief description and directory map

  **QA Scenarios**:
  ```
  Scenario: Verify directory structure
    Tool: Bash
    Preconditions: None
    Steps:
      1. ls -la /Users/joey/Sites/MolaMola/beancount/
      2. ls -la /Users/joey/Sites/MolaMola/plans/
      3. ls -la /Users/joey/Sites/MolaMola/documents/incorporation/
      4. ls -la /Users/joey/Sites/MolaMola/compliance/
      5. ls -la /Users/joey/Sites/MolaMola/banking/
    Expected Result: All directories exist (no errors)
    Evidence: .sisyphus/evidence/task-2-dirs.txt

  Scenario: Verify README exists
    Tool: Bash
    Preconditions: Directories created
    Steps:
      1. test -f /Users/joey/Sites/MolaMola/README.md && echo "exists"
    Expected Result: Output is "exists"
    Evidence: .sisyphus/evidence/task-2-readme.txt
  ```

  **Commit**: YES (grouped with T1)
  - Message: `chore: initialize git repo and directory structure`
  - Files: `README.md`, all new directories
  - Pre-commit: none

- [ ] 3. **Write AGENTS.md**

  **What to do**:
  - Create `/Users/joey/Sites/MolaMola/AGENTS.md`
  - Include:
    - What MolaMola Industries is (event ticketing SaaS for nerd conventions, single-member Delaware LLC)
    - Directory structure guide
    - Beancount conventions (operating currency USD, file structure)
    - Florida compliance context (Foreign LLC pending)
    - Banking context (Chase business account pending Florida paperwork)
    - Revenue model (service fees on ticket sales)
    - Current client: Holiday Matsuri (expanding to others)
    - Reference to existing personal Beancount at `/Users/joey/Sites/beancount/` for patterns
    - Key files and their purposes
    - Any non-obvious commands or workflows
  - Keep it compact: every line should answer "Would an agent likely miss this without help?"
  - Do not include generic software advice or obvious git commands

  **Must NOT do**:
  - Do not include sensitive info (EIN, SSN, account numbers)
  - Do not write a generic "how to use git" guide
  - Do not include speculative claims

  **Recommended Agent Profile**:
  - **Category**: `writing`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T1, T2, T4)
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - User's personal AGENTS.md at `~/.config/opencode/AGENTS.md` - Follow the same compact, high-signal style

  **Acceptance Criteria**:
  - [ ] `AGENTS.md` exists at repo root
  - [ ] Contains business context, directory guide, and key conventions
  - [ ] No sensitive credentials present
  - [ ] File is under 150 lines

  **QA Scenarios**:
  ```
  Scenario: Verify AGENTS.md exists and is valid
    Tool: Bash
    Preconditions: None
    Steps:
      1. test -f /Users/joey/Sites/MolaMola/AGENTS.md && wc -l /Users/joey/Sites/MolaMola/AGENTS.md
    Expected Result: File exists, line count under 150
    Evidence: .sisyphus/evidence/task-3-agents-md.txt

  Scenario: Verify no sensitive data leaked
    Tool: Bash
    Preconditions: AGENTS.md created
    Steps:
      1. grep -i -E "(ssn|social security|password|ein|account number|routing)" /Users/joey/Sites/MolaMola/AGENTS.md || echo "clean"
    Expected Result: Output is "clean" (no matches)
    Evidence: .sisyphus/evidence/task-3-no-secrets.txt
  ```

  **Commit**: YES (grouped with T1-T2)
  - Message: `docs: add AGENTS.md for OpenCode guidance`
  - Files: `AGENTS.md`
  - Pre-commit: none

- [ ] 4. **Organize Existing Documents**

  **What to do**:
  - Move existing PDFs into appropriate subdirectories:
    - `LLC Articles OR Certificate of Organization.pdf` -> `documents/incorporation/certificate-of-organization-delaware.pdf` (rename for clarity)
    - `MolaMola Industries, LLC EIN.pdf` -> `documents/incorporation/ein-confirmation.pdf` (rename for clarity)
  - Create a `documents/README.md` listing all documents with dates and descriptions
  - Note: The original files should be preserved (don't delete until move is verified)

  **Must NOT do**:
  - Do not delete original PDFs until move is confirmed
  - Do not rename in a way that loses information

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T1, T2, T3)
  - **Blocks**: None
  - **Blocked By**: None

  **References**:
  - None needed

  **Acceptance Criteria**:
  - [ ] Both PDFs exist in `documents/incorporation/`
  - [ ] `documents/README.md` exists with document inventory
  - [ ] Original root-level PDFs no longer exist (or were properly moved)

  **QA Scenarios**:
  ```
  Scenario: Verify documents organized
    Tool: Bash
    Preconditions: None
    Steps:
      1. ls /Users/joey/Sites/MolaMola/documents/incorporation/
      2. test ! -f "/Users/joey/Sites/MolaMola/LLC Articles OR Certificate of Organization.pdf" && echo "moved"
    Expected Result: Both PDFs listed in incorporation dir, original files gone
    Evidence: .sisyphus/evidence/task-4-docs.txt
  ```

  **Commit**: YES (grouped with T1-T3)
  - Message: `chore: organize existing incorporation documents`
  - Files: `documents/`
  - Pre-commit: none

- [ ] 5. **Scaffold Beancount Ledger**

  **What to do**:
  - Create Beancount file structure in `beancount/`:
    - `main.bean` - Root file that includes all others
    - `accounts.bean` - All account declarations (Assets, Liabilities, Equity, Income, Expenses)
    - `commodities.bean` - USD declaration
    - `transactions.bean` - Transaction entries (empty template with comments)
    - `budgets.bean` - Monthly/annual budget targets (optional, template)
  - Chart of accounts for MolaMola Industries (event ticketing LLC):
    - **Assets**:
      - `Assets:Bank:US:Chase:Checking` (pending account opening)
      - `Assets:Bank:US:Chase:Savings` (pending)
      - `Assets:AccountsReceivable` (unpaid convention fees)
      - `Assets:Equipment` (computers, servers)
      - `Assets:Software` (licenses, subscriptions)
    - **Liabilities**:
      - `Liabilities:CreditCard:Chase` (pending)
      - `Liabilities:SalesTax:FL` (Florida sales tax owed)
      - `Liabilities:IncomeTax:Federal` (estimated tax)
      - `Liabilities:IncomeTax:State:DE` (Delaware franchise tax)
    - **Equity**:
      - `Equity:OpeningBalances` (initial capital contributions)
      - `Equity:OwnerDraws` (distributions)
    - **Income**:
      - `Income:ServiceFees:TicketSales` (primary revenue - per-ticket service fees)
      - `Income:ServiceFees:Platform` (flat platform fees if applicable)
      - `Income:Interest` (bank interest)
    - **Expenses**:
      - `Expenses:Software:Hosting` (AWS, servers)
      - `Expenses:Software:SaaS` (tools, subscriptions)
      - `Expenses:Software:Development` (contract dev, APIs)
      - `Expenses:Marketing:Advertising` (ads, promotions)
      - `Expenses:Marketing:Events` (booths, sponsorships at cons)
      - `Expenses:Professional:Legal` (LegalZoom, attorney fees)
      - `Expenses:Professional:Accounting` (bookkeeping, tax prep)
      - `Expenses:Office:Supplies` (general office)
      - `Expenses:Travel` (convention travel)
      - `Expenses:Meals` (business meals)
      - `Expenses:Insurance:Liability` (general liability)
      - `Expenses:Taxes:Franchise:DE` (Delaware franchise tax)
      - `Expenses:Review` (uncategorized - for BeanHub import workflow)
  - Add opening balance transaction if user provides initial capital amount (otherwise leave commented example)
  - Include comments explaining the business model and account purposes

  **Must NOT do**:
  - Do not include real dollar amounts without user confirmation
  - Do not add transactions for future events (Florida filing, bank opening) - leave as commented placeholders
  - Do not merge with personal Beancount

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: [] (user is already Beancount-savvy; keep it standard)

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T6, T7)
  - **Blocks**: T8
  - **Blocked By**: T2 (directory structure)

  **References**:
  - User's personal Beancount: `/Users/joey/Sites/beancount/` - Follow same naming conventions (e.g., `Assets:Bank:US:Chase:AccountName####`)
  - Beancount docs: `https://beancount.github.io/docs/beancount_language_syntax.html` - Account syntax and directives

  **Acceptance Criteria**:
  - [ ] `beancount/main.bean` includes all sub-files
  - [ ] `beancount/accounts.bean` declares all accounts with `open` directives
  - [ ] Chart of accounts reflects event ticketing LLC business model
  - [ ] File is syntactically valid (no BeanHub errors if checked)

  **QA Scenarios**:
  ```
  Scenario: Verify Beancount files exist and include correct structure
    Tool: Bash
    Preconditions: None
    Steps:
      1. test -f /Users/joey/Sites/MolaMola/beancount/main.bean && echo "main exists"
      2. grep -c "Assets:Bank:US:Chase:Checking" /Users/joey/Sites/MolaMola/beancount/accounts.bean
      3. grep -c "Income:ServiceFees:TicketSales" /Users/joey/Sites/MolaMola/beancount/accounts.bean
    Expected Result: main.bean exists, at least 1 match for Chase checking and ticket sales income
    Evidence: .sisyphus/evidence/task-5-beancount.txt

  Scenario: Verify no real dollar amounts hardcoded
    Tool: Bash
    Preconditions: Beancount files created
    Steps:
      1. grep -E "\b[0-9]{4,}\b" /Users/joey/Sites/MolaMola/beancount/*.bean || echo "no large amounts"
    Expected Result: "no large amounts" (ensures no real financial data leaked in initial scaffold)
    Evidence: .sisyphus/evidence/task-5-no-amounts.txt
  ```

  **Commit**: YES
  - Message: `feat: add beancount ledger with chart of accounts`
  - Files: `beancount/`
  - Pre-commit: none

- [ ] 6. **Create Business Plan Templates**

  **What to do**:
  - Create markdown templates in `plans/`:
    - `plans/executive-summary.md` - Business overview, mission, problem/solution, traction (Holiday Matsuri)
    - `plans/marketing-sales.md` - Target market (conventions), sales strategy, pricing model, go-to-market
    - `plans/financial-projections.md` - Revenue model (service fees per ticket), cost structure, 12-month projection template, break-even analysis
    - `plans/operations.md` - Platform infrastructure, vendor relationships, support model, scaling plan
    - `plans/risk-analysis.md` - Market risks, technical risks, regulatory risks, mitigation strategies
  - Each template should have:
    - Section headers with guidance prompts (not filled content)
    - Notes on what MolaMola specifically should consider (e.g., "Service fees typically range from X% to Y% for niche event platforms")
    - Placeholder tables for financial data
  - Create `plans/README.md` explaining the business plan suite and update cadence

  **Must NOT do**:
  - Do not fill in fake financial numbers or projections
  - Do not write generic business advice - keep prompts specific to event ticketing
  - Do not make the templates overly long (keep them actionable)

  **Recommended Agent Profile**:
  - **Category**: `writing`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T5, T7)
  - **Blocks**: None
  - **Blocked By**: T2

  **References**:
  - None needed (domain knowledge from user context)

  **Acceptance Criteria**:
  - [ ] All 5 plan templates exist in `plans/`
  - [ ] Each template has section headers and guidance prompts (not empty)
  - [ ] No fake financial data or projections filled in
  - [ ] `plans/README.md` exists

  **QA Scenarios**:
  ```
  Scenario: Verify plan templates exist and are valid
    Tool: Bash
    Preconditions: None
    Steps:
      1. for f in executive-summary marketing-sales financial-projections operations risk-analysis; do test -f "/Users/joey/Sites/MolaMola/plans/${f}.md" && echo "${f} ok"; done
    Expected Result: All 5 files report "ok"
    Evidence: .sisyphus/evidence/task-6-plans.txt

  Scenario: Verify no fake financial data
    Tool: Bash
    Preconditions: Templates created
    Steps:
      1. grep -ri "\\$[0-9]" /Users/joey/Sites/MolaMola/plans/*.md || echo "no dollar amounts"
    Expected Result: "no dollar amounts" (or only in guidance text, not as data)
    Evidence: .sisyphus/evidence/task-6-no-fake-data.txt
  ```

  **Commit**: YES
  - Message: `feat: add business plan templates`
  - Files: `plans/`
  - Pre-commit: none

- [ ] 7. **Create Compliance and Banking Checklists**

  **What to do**:
  - Create `compliance/florida-foreign-llc-checklist.md`:
    - Document what was filed (Delaware LLC, Feb 24, 2026)
    - List pending steps: receive Florida Certificate of Authority, register with FL Dept of Revenue, obtain FL EIN (if needed), file annual reports
    - Timeline and responsible party (LegalZoom vs self-filed)
    - Deadlines and renewal dates
  - Create `banking/chase-business-account-checklist.md`:
    - Required documents: Certificate of Authority (FL), EIN letter, Operating Agreement, Resolution, ID
    - Account types to consider: Business Checking, Business Savings, Business Credit Card
    - Online banking setup, debit cards, authorized users
    - Integration with Beancount (Chase CSV exports, BeanHub import rules)
    - Action items with checkboxes
  - Create `compliance/annual-compliance-tracker.md`:
    - Delaware: Annual report due (date), franchise tax due (date)
    - Florida: Annual report due (date), fees
    - Federal: Estimated tax deadlines, tax return due
    - Template with dates to fill in once known

  **Must NOT do**:
  - Do not include fake dates or claim filings were made that weren't
  - Do not include Chase login credentials or sensitive banking info
  - Do not provide legal advice (frame as "consult with attorney/accountant" where appropriate)

  **Recommended Agent Profile**:
  - **Category**: `writing`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T5, T6)
  - **Blocks**: None
  - **Blocked By**: T2

  **References**:
  - None needed (public knowledge + user context)

  **Acceptance Criteria**:
  - [ ] `compliance/florida-foreign-llc-checklist.md` exists with actionable steps
  - [ ] `banking/chase-business-account-checklist.md` exists with document requirements
  - [ ] `compliance/annual-compliance-tracker.md` exists with deadline template
  - [ ] All checklists use actual checkbox markdown (`- [ ]`)

  **QA Scenarios**:
  ```
  Scenario: Verify checklists exist and have actionable items
    Tool: Bash
    Preconditions: None
    Steps:
      1. test -f /Users/joey/Sites/MolaMola/compliance/florida-foreign-llc-checklist.md && grep -c "\- \[ \]" /Users/joey/Sites/MolaMola/compliance/florida-foreign-llc-checklist.md
      2. test -f /Users/joey/Sites/MolaMola/banking/chase-business-account-checklist.md && grep -c "\- \[ \]" /Users/joey/Sites/MolaMola/banking/chase-business-account-checklist.md
      3. test -f /Users/joey/Sites/MolaMola/compliance/annual-compliance-tracker.md && grep -c "\- \[ \]" /Users/joey/Sites/MolaMola/compliance/annual-compliance-tracker.md
    Expected Result: All files exist and contain at least 3 checkboxes each
    Evidence: .sisyphus/evidence/task-7-checklists.txt
  ```

  **Commit**: YES
  - Message: `feat: add compliance and banking checklists`
  - Files: `compliance/`, `banking/`
  - Pre-commit: none

- [ ] 8. **Verify Beancount Syntax and Structure**

  **What to do**:
  - Run `bean-check` on `beancount/main.bean` if available (check if bean-check is installed via user's BeanHub setup)
  - If bean-check not available, do manual syntax validation:
    - Verify all `open` directives have valid account names (no spaces, proper colons)
    - Verify `include` directives point to existing files
    - Verify no duplicate account declarations
    - Verify `option "operating_currency" "USD"` is set
  - Fix any syntax errors found
  - Add a note in `beancount/README.md` about how to validate (e.g., "Run `bean-check main.bean` from this directory")

  **Must NOT do**:
  - Do not install Beancount if not already available (user has it in BeanHub)
  - Do not add fake transactions to make the ledger balance

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on T5)
  - **Blocks**: T9
  - **Blocked By**: T5

  **References**:
  - Beancount syntax guide: `https://beancount.github.io/docs/beancount_language_syntax.html`

  **Acceptance Criteria**:
  - [ ] `bean-check` passes (or manual validation confirms no syntax errors)
  - [ ] All `include` directives resolve to existing files
  - [ ] No duplicate account names
  - [ ] `beancount/README.md` exists with validation instructions

  **QA Scenarios**:
  ```
  Scenario: Verify Beancount syntax
    Tool: Bash
    Preconditions: Beancount files created
    Steps:
      1. cd /Users/joey/Sites/MolaMola/beancount && bean-check main.bean 2>&1 || echo "bean-check not installed or errors found"
    Expected Result: Either "No errors" or clear list of errors to fix
    Evidence: .sisyphus/evidence/task-8-bean-check.txt

  Scenario: Verify includes resolve
    Tool: Bash
    Preconditions: None
    Steps:
      1. cd /Users/joey/Sites/MolaMola/beancount && for f in $(grep "^include" main.bean | sed 's/include "//' | sed 's/"$//'); do test -f "$f" && echo "ok: $f" || echo "missing: $f"; done
    Expected Result: All included files report "ok"
    Evidence: .sisyphus/evidence/task-8-includes.txt
  ```

  **Commit**: YES (grouped with T9)
  - Message: `fix: validate beancount syntax`
  - Files: `beancount/`
  - Pre-commit: none

- [ ] 9. **Final Review and Cleanup**

  **What to do**:
  - Review all created files for consistency and accuracy
  - Ensure all directories have a README.md or index file
  - Verify `.gitignore` properly excludes sensitive files and build artifacts
  - Check that no personal information (user's home address if in PDFs) is referenced in markdown files
  - Run `git status` to ensure working tree is clean after all commits
  - Create a summary document `STATUS.md` at root listing what's been set up and what's pending (Florida filing, Chase account)
  - Update the root `README.md` to reference the new `STATUS.md`

  **Must NOT do**:
  - Do not add files not in the plan
  - Do not leave uncommitted changes
  - Do not expose sensitive info in STATUS.md

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO (depends on T8)
  - **Blocks**: F1-F4
  - **Blocked By**: T8

  **References**:
  - None needed

  **Acceptance Criteria**:
  - [ ] `STATUS.md` exists with setup summary and pending items
  - [ ] `git status` shows clean working tree
  - [ ] No sensitive information in any markdown file
  - [ ] All directories have at least an index or README

  **QA Scenarios**:
  ```
  Scenario: Verify clean git state
    Tool: Bash
    Preconditions: All commits made
    Steps:
      1. cd /Users/joey/Sites/MolaMola && git status --short
    Expected Result: Empty output (no uncommitted changes)
    Evidence: .sisyphus/evidence/task-9-git-clean.txt

  Scenario: Verify no sensitive info in markdown
    Tool: Bash
    Preconditions: All files created
    Steps:
      1. grep -ri "131 Continental Drive\|19713\|File Number.*10521776" /Users/joey/Sites/MolaMola/*.md /Users/joey/Sites/MolaMola/**/*.md 2>/dev/null || echo "clean"
    Expected Result: "clean" (specific sensitive details not in markdown)
    Evidence: .sisyphus/evidence/task-9-no-sensitive.txt
  ```

  **Commit**: YES
  - Message: `docs: add STATUS.md and final cleanup`
  - Files: `STATUS.md`, `README.md`
  - Pre-commit: none

---

## Final Verification Wave

- [ ] F1. **Plan Compliance Audit** - `oracle`
  Read the plan end-to-end. Verify all Must Have items exist as files. Check Must NOT Have compliance. Verify evidence files exist.

- [ ] F2. **File Structure Review** - `unspecified-high`
  Verify directory structure matches spec. Check all files are in correct locations. Verify `.gitignore` excludes PDFs and sensitive files.

- [ ] F3. **Content Accuracy Review** - `unspecified-high`
  Verify Beancount syntax (no `bean-check` errors). Check all checklists are actionable and specific. Verify AGENTS.md is accurate and helpful.

- [ ] F4. **Scope Fidelity Check** - `deep`
  For each task: read "What to do", read actual files. Verify 1:1 match. Check no scope creep.

---

## Commit Strategy

- **1**: `chore: initialize git repo and directory structure`
- **2**: `feat: add beancount ledger and business templates`
- **3**: `docs: add compliance and banking checklists`
- **4**: `chore: final review and cleanup`

## Success Criteria

### Verification Commands
```bash
git -C /Users/joey/Sites/MolaMola status  # Expected: clean working tree
ls -la /Users/joey/Sites/MolaMola/AGENTS.md  # Expected: file exists
ls -la /Users/joey/Sites/MolaMola/beancount/main.bean  # Expected: file exists
```

### Final Checklist
- [ ] All "Must Have" present
- [ ] All "Must NOT Have" absent
- [ ] Git repo clean and initialized
- [ ] Beancount files syntactically valid
