# MolaMola Industries, LLC - OpenCode Agent Guide

## Business Context

- MolaMola Industries, LLC - event ticketing platform for nerd conventions
- Revenue: service fees collected when selling tickets on behalf of conventions
- Current client: Holiday Matsuri. Expanding to additional conventions
- Single-member Delaware LLC (filed Feb 24, 2026, File #10521776)
- Florida Foreign LLC filing pending via LegalZoom
- Chase business bank account blocked until Florida paperwork arrives

## Directory Structure

| Directory | Purpose |
|-----------|---------|
| `landing-page/` | Public-facing website for Stripe account verification |
| `beancount/` | Beancount ledger (separate from personal BeanHub at ~/Sites/beancount/) |
| `plans/` | Business plan documents |
| `documents/` | Organized paperwork (incorporation, compliance, banking, contracts, tax) |
| `compliance/` | Compliance checklists and trackers |
| `banking/` | Banking prep and ongoing docs |

## Landing Page

Purpose: Bare minimum, decent-looking page satisfying Stripe requirements for new account setup. Describes what MolaMola does (event ticketing for nerd conventions) with business contact info.

Tech: Vite (simple, fast dev server) or Astro (static site generation, minimal JS). Deploy via GitHub Pages, Cloudflare Pages, or similar static hosting.

## Beancount Conventions

- Operating currency: USD
- Account naming follows personal BeanHub pattern: `Assets:Bank:US:Chase:AccountName####`
- Use `Expenses:Review:*` for uncategorized transactions (BeanHub import workflow)
- Strictly separate from personal ledger - never merge

## Key Constraints

- No sensitive credentials (SSN, EIN, bank passwords, API keys) in plain text
- No fake financial data in templates
- Business and personal finances stay strictly separate
- Keep tech simple - this workspace is evolving into a tech workspace (landing page first, more to come)

## Current Priorities (June 2026)

1. Landing page creation for Stripe requirements
2. Florida Foreign LLC paperwork arrival
3. Chase business bank account opening (blocked on #2)
4. Business plan completion
5. Expense tracking setup via Beancount

## Reference

- Workspace status and pending items: See `STATUS.md`
- Personal BeanHub: `/Users/joey/Sites/beancount/` (patterns only, never merge)
- Personal BeanHub uses Nix flake, `.beanhub/imports.yaml`, `import-data/` directory
