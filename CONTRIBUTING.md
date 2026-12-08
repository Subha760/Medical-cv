# Contributing to MedCV / Medico

Thank you for helping improve a privacy-first nursing and medical CV workspace.

## Principles

1. **Local-first by default** — CV content, photos, signatures and workspace data stay on the device unless the user explicitly opts into account verification or paid import.
2. **No clinical decision engine** — assistants and rota tools are rule-based suggestions only. Never present them as medical advice or credential verification.
3. **Server-authoritative entitlements** — premium unlocks and referral credits must be verified by the Cloudflare Worker / D1 ledger. Never trust localStorage alone for paid features.
4. **Original designs** — do not import third-party paid template assets or code.
5. **Accessibility & reduced motion** — respect `prefers-reduced-motion` and keep keyboard paths working for Mira, editor and Pulse.

## Local development

```sh
npm ci
npm run dev
npm test
npm run test:documents
npm run build
npm run test:pdf
npm run test:e2e
```

Backend security tests require a disposable PostgreSQL 17 instance (see README). Never point them at production.

## Branching

- `main` — production-ready
- `upgrade/**` — feature and hardening work

Prefer small, focused PRs with tests. Run `npm run test:pdf` when touching templates or the PDF generator.

## Privacy checklist for PRs

- [ ] No CV body text, photos or signatures logged to console or remote services
- [ ] New network calls documented in the privacy policy / README backend section
- [ ] Ads remain gated behind real publisher IDs + consent flags
- [ ] Pulse / owner flows stay behind Cloudflare Access + short-lived sessions

## Design & templates

See `DESIGN_SOURCES.md` and `release/template-research.md`. New presets must change layout, header treatment or heading style meaningfully and remain original.

## Questions

Support: help@choicematrix.in
