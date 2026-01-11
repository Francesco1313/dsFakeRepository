# Design System Components — Agent Instructions

This repository contains reusable UI components for a Design System.  
Your job (as an agent) is to **implement components + documentation** and publish a **live interactive preview** (React) that shows usage, variants, and states.

The goal is that anyone can:
- run the repo locally
- open a live component explorer
- interact with component props/states
- read documentation with examples and guidelines

---

## 1) Expected Output

For every component you work on, you must deliver:

1. **Production-ready React component**
   - typed (TypeScript)
   - themable (tokens / CSS variables)
   - accessible (ARIA + keyboard)
   - tested

2. **Interactive live documentation**
   - a page that explains: purpose, anatomy, props, usage, do/don’t, accessibility notes
   - interactive examples to explore states/variants
   - examples that can be copy-pasted

3. **Story-driven states**
   - stories for all variants and states (default, hover, focus, active, disabled, loading, error, empty)
   - interactive controls to change props live

---

## 2) Tech Stack (Default)

Use the following stack unless the repo already dictates otherwise:

- **React + TypeScript**
- **Storybook** for interactive docs & component explorer
- **MDX** (Storybook Docs) for written documentation + embedded live examples
- **Vite** (or existing bundler in repo)
- **Testing Library + Vitest/Jest** (use what the repo already has)
- **ESLint + Prettier**
- **CSS variables / tokens** (or Tailwind if the repo uses it)

If the repo already has another doc system (e.g. Docusaurus, Ladle), follow the existing standard. Do not introduce a new system without a clear reason.

---

## 3) Repo Setup

### Install dependencies
Use the package manager configured in the repo:
- If `pnpm-lock.yaml` exists → use `pnpm`
- Else if `yarn.lock` exists → use `yarn`
- Else → use `npm`

Commands:

```bash
# pnpm
pnpm install

# yarn
yarn

# npm
npm install
