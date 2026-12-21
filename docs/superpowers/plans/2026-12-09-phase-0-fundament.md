# Phase 0: Fundament des Website-Studios – Umsetzungsplan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (native). Steps use checkbox (`- [ ]`) syntax.

**Goal:** Klickbarer, hochwertig gestalteter Studio-Rahmen (Projektübersicht + Projekt-Workspace mit allen
Bereichen als Navigationsziele) auf einem sauberen Monorepo mit Tests und CI.

**Architecture:** pnpm-Monorepo. `apps/studio` ist eine Next.js-16-App (App Router, TypeScript, CSS Modules
mit eigenen Design-Tokens, kein UI-Kit). In Phase 0 kommen Projektdaten aus einer typisierten Beispiel-Quelle
(`lib/projects.ts`); Phase 1 ersetzt sie durch SQLite, die Schnittstelle bleibt.

**Tech Stack:** Node 22, pnpm 10, Next.js 16.5, React 19, TypeScript strict, Vitest, Playwright, ESLint, GitHub Actions.

**Spec:** `docs/studio/architektur-und-plan.md`

## Global Constraints

- Studio-Gestaltung: eigenes Designsystem, darf nicht wie ein AI-Dashboard aussehen (keine lila/blauen Verläufe,
  keine Glas-Karten, keine Emoji-Icons).
- Schriften lokal gehostet (DSGVO), kein Abruf von Google Fonts zur Laufzeit.
- Sprache der Oberfläche: Deutsch.
- Nur `transform`/`opacity` animieren; `prefers-reduced-motion` respektieren.
- Mobil nutzbar ab 375 px, keine horizontalen Scrollbalken.
- Kontrast WCAG AA (4.5:1 für Text).
- Keine Geheimnisse im Repo; `.env` ignoriert.

## Review Focus

1. Projekt-URL mit unbekannter ID → saubere 404-Seite im Studio-Stil, kein Absturz.
2. Schmale Viewports (375 px) → Navigation bleibt erreichbar, kein horizontales Scrollen.
3. Tastaturbedienung → alle Navigationsziele per Tab erreichbar, sichtbarer Fokus.
4. Leere Projektliste → gestalteter Leerzustand mit klarer nächster Aktion.
5. Reduzierte Bewegung → keine Einblend-Animationen.

---

### Task 1: Monorepo-Grundgerüst

**Files:** `package.json`, `pnpm-workspace.yaml`, `.gitignore`, `.nvmrc`, `.github/workflows/ci.yml`,
`apps/studio/{package.json,tsconfig.json,next.config.ts,eslint.config.mjs,vitest.config.ts,playwright.config.ts}`

- [ ] Root-Skripte: `dev`, `build`, `lint`, `typecheck`, `test`, `test:e2e` (delegieren an `apps/studio`).
- [ ] CI: install → lint → typecheck → test → build → Playwright (Chromium).
- [ ] Verifikation: `pnpm build` erfolgreich.

### Task 2: Designsprache (Tokens, Schriften, Grundelemente)

**Files:** `apps/studio/app/styles/tokens.css`, `apps/studio/app/globals.css`, `apps/studio/app/fonts/*`,
`apps/studio/lib/contrast.ts`, Test `apps/studio/lib/contrast.test.ts`

**Interfaces:** Produces `contrastRatio(hexA: string, hexB: string): number`

- [ ] Test: `contrastRatio('#000000','#ffffff')` ≈ 21; jedes Text/Hintergrund-Paar der Tokens ≥ 4.5.
- [ ] Tokens: warmes Papier-Weiß + tiefes Graphit, ein einziger Akzent; Abstandsskala 4/8/12/16/24/32/48/64/96/128;
  Display-Schrift + Text-Schrift lokal via `next/font/local`.

### Task 3: Studio-Rahmen und Projektübersicht

**Files:** `apps/studio/app/layout.tsx`, `app/page.tsx`, `components/shell/*`, `lib/projects.ts`, Test `lib/projects.test.ts`

**Interfaces:** Produces `type Project = { id: string; name: string; client: string; industry: string; status: ProjectStatus; updatedAt: string }`,
`type ProjectStatus = 'briefing'|'konzept'|'umsetzung'|'abgabe'`, `listProjects(): Project[]`, `getProject(id: string): Project | undefined`

- [ ] Test: `getProject('unbekannt')` → `undefined`; `listProjects()` sortiert nach `updatedAt` absteigend.
- [ ] Übersicht mit Projektliste (Pilot „Kfz-Werkstatt Thomas Kern“) und Leerzustand.

### Task 4: Projekt-Workspace mit Bereichen

**Files:** `apps/studio/app/projekte/[id]/layout.tsx`, `.../page.tsx` (Überblick), `.../briefing`, `.../medien`,
`.../konzept`, `.../vorschau`, `.../bearbeiten`, `.../versionen` (je `page.tsx`), `app/not-found.tsx`,
`lib/sections.ts`

**Interfaces:** Produces `WORKSPACE_SECTIONS: { slug: string; label: string; step: number; description: string }[]`

- [ ] Jeder Bereich zeigt Zweck und „kommt in Phase N“ ehrlich an, gestaltet, kein Lorem ipsum.
- [ ] Unbekannte ID → `notFound()`.

### Task 5: E2E- und Responsive-Tests

**Files:** `apps/studio/e2e/navigation.spec.ts`

- [ ] Übersicht → Projekt → alle 7 Bereiche erreichbar; aktiver Bereich markiert (`aria-current`).
- [ ] Unbekanntes Projekt → 404-Text.
- [ ] Bei 375/768/1440 px: `scrollWidth <= clientWidth`.
- [ ] Tastatur: erster Tab-Stopp ist „Zum Inhalt springen“.
- [ ] Screenshots aller Bereiche bei 375 und 1440 px nach `e2e/screenshots/` (nicht committet) und manuell prüfen.
