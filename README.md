# AccessPilot

AccessPilot is a voice-driven accessibility overlay demo for the OCBC experience. This monorepo uses pnpm workspaces and contains:

- `apps/web` – Next.js mock OCBC banking site.
- `apps/ext` – Chrome extension overlay for voice controls.
- `apps/api` – Express backend for intent parsing.
- `tests/e2e` – Playwright end-to-end demo flows.

## Getting Started

1. Install dependencies: `pnpm install`.
2. Run the web app: `pnpm dev:web` (Next.js dev server).
3. Build extension assets: `pnpm dev:ext` (watch mode placeholder).
4. Start API server: `pnpm dev:api` (Express with hot reload).
5. Execute tests: `pnpm test:e2e` (Playwright).

Each package contains TODOs for implementing full voice logic, AI intent parsing, and UI polish.
