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
| `beancount/` | Beancount ledger (separate from personal BeanHub at ~/Sites/beancount/) |
| `plans/` | Business plan documents |
| `documents/` | Organized paperwork (incorporation, compliance, banking, contracts, tax) |
| `compliance/` | Compliance checklists and trackers |
| `banking/` | Banking prep and ongoing docs |

## Beancount Conventions

- Operating currency: USD
- Account naming follows personal BeanHub pattern: `Assets:Bank:US:Chase:AccountName####`
- Use `Expenses:Review:*` for uncategorized transactions (BeanHub import workflow)
- Strictly separate from personal ledger - never merge

## Key Constraints

- No sensitive credentials (SSN, EIN, bank passwords, API keys) in plain text
- No fake financial data in templates
- Business and personal finances stay strictly separate
- This is a document workspace, not a software project

## Current Priorities (May 2026)

1. Florida Foreign LLC paperwork arrival
2. Chase business bank account opening (blocked on #1)
3. Business plan completion
4. Expense tracking setup via Beancount

## Reference

- Personal BeanHub: `/Users/joey/Sites/beancount/` (patterns only, never merge)
- Personal BeanHub uses Nix flake, `.beanhub/imports.yaml`, `import-data/` directory
