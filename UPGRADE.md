# Medico 4.6 upgrade notes

Integration: `upgrade/complete-v4.6` → `main`

## Shipped in this upgrade

### Product & code
- Version **4.6.0**
- Stronger CV validation (registration cues for qualified roles, expiry checks, date order, summary length, ATS guidance)
- ErrorBoundary recovery path with clearer copy and keyboard-friendly recovery action
- PDF text normalisation helper for mixed-script / odd whitespace input (still Latin-font limited; see roadmap)
- `npm run audit` script for production dependency checks

### Repository hygiene
- Dependabot for npm and GitHub Actions (weekly)
- CONTRIBUTING.md with privacy and local-first principles
- README clarifications on Firebase migration and known limits
- Manifest / index meta polish for PWA and share previews

### Integration and reliability fixes

- Preserve both Firebase recovery and 4.6 upgrade histories; their authentication source files are identical.
- Restore an accessible recovery settings link and suppress potentially sensitive raw exception text.
- Resolve the local Android Pulse directory to its packaged index file.
- Provide the PDF worker with a legacy WebView `String.replaceAll` fallback.
- Align the npm lockfile root version with 4.6.0.
- Add offline credential renewal calendar export, UTF-8 folding, validation and tests.
- Previous CI: 66/68 browser tests passed; Android Pulse offline entry failed. New CI must verify these fixes before release.

## Roadmap (still open)

1. **Unicode PDF fonts** — embed Noto Sans (or subset) for Indian and other scripts; current jsPDF path uses built-in Latin fonts only.
2. **Optional encrypted cloud draft backup** — user-controlled, privacy-preserving multi-device sync without becoming a general cloud CV library by default.
3. **Firebase ↔ legacy Supabase credit migration** — one-time verified transfer path for users who still hold Supabase-era entitlements.
4. **Android store package** — production signing, Play Console data-safety form, listing assets (outside this repo’s public tree).
5. **Deeper a11y pass** — full keyboard + screen-reader audit of Editor, Mira interview, Template gallery and Pulse.
6. **DOCX fidelity** — improve rebuild quality while keeping the intentional “editable text, not pixel-perfect layout” contract.
7. **Credential expiry reminders** — local calendar export now supports 30-, 7- and 1-day reminders; direct Android notifications and opt-in web push remain open.
8. **Observability** — privacy-preserving crash signals for PDF/auth paths (no CV content).

## Compatibility

- Existing local drafts and backups remain valid.
- Server entitlement model unchanged; premium still requires verified account + credit.
- Android WebView bridge contract unchanged.

## Testing before merge

```sh
npm ci
npm test
npm run test:documents
npm run build
npm run test:pdf
npm run test:e2e
```

Optional: `npm run test:backend` against disposable Postgres only.

## Studio follow-up

- Responsive saved-document library with search, sorting, duplication and deletion confirmation.
- Homepage quick access, visual refinements and reduced-motion-aware cards.
- Local passphrase-encrypted backup files with authenticated encryption and wrong-password/tamper tests. Users can transfer these files themselves; automatic cloud synchronization is not implemented.
- Production dependency upgrades involving PDF.js 6/React 19 remain separate until Android compatibility can be established.

- Separate Dependabot PDF and React major-version updates from other production updates; keep Android compatibility checks mandatory.
- Improve workspace dark-theme surfaces, responsive heading and current-page navigation.
