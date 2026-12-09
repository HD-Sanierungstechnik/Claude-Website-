# HD Studio

Website-Studio für individuelle Kundenprojekte. Architektur und Plan: [docs/studio/architektur-und-plan.md](docs/studio/architektur-und-plan.md).

## Starten (lokal)

Voraussetzung: Node 22 und pnpm 10 (`corepack enable`).

```bash
pnpm install
pnpm dev          # Studio auf http://localhost:3000
```

## Prüfen

```bash
pnpm lint && pnpm typecheck && pnpm test   # Linting, Typen, Unit-Tests
pnpm build && pnpm test:e2e                # Produktions-Build und Browser-Tests
SCREENSHOTS=1 pnpm test:e2e                # zusätzlich Screenshots nach apps/studio/e2e/screenshots/
```

## Aufbau

- `apps/studio` – das Studio (Next.js 16, TypeScript, eigene Designsprache in `app/styles/tokens.css`)
- `docs/` – Architektur, Pläne und Design-Wissen
