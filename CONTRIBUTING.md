# Contributing

This is a personal portfolio project. Contributions are mainly content/data updates and small fixes.

## Workflow

1. Create a branch off `main`: `git checkout -b feat/short-description`
2. Make changes, then run:
   ```bash
   npm run lint
   npm run build
   ```
3. Commit using [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat: add dashboard showcase section`
   - `fix: correct broken resume download link`
   - `docs: update README deployment steps`
   - `chore: bump dependencies`
4. Push and open a pull request against `main`.

## Code style

- TypeScript strict mode — no `any` without justification.
- Tailwind utility classes; shared visual patterns live in `globals.css` (`.glass`, `.gradient-border`, `.glow-on-hover`).
- Co-locate section components under `src/components/sections/`.
