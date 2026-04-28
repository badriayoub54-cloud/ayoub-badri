# TP4 - Tests d'acceptation

## User story

> En tant que membre du jury, je peux saisir une note et une appréciation pour la soutenance afin d’évaluer la présentation orale.

## Stack technique

- Node.js
- Playwright (tests end‑to‑end)
- GitHub Actions (intégration continue)

## Structure

- `frontend/` : page HTML statique avec formulaire de saisie.
- `tests/` : scénario de test Playwright.
- `.github/workflows/` : déclenchement automatique des tests à chaque push/PR.

## Exécution locale

```bash
npm install
npm test          # mode headless
npm run test:headed   # avec navigateur visible