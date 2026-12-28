# Module Boundaries

This repository enforces a strict acyclic dependency DAG under `src/`:
- `src/types/` (pure leaf types & prop contracts, zero runtime code) → `src/constants/` (type-only imports, zero UI/asset imports) → `src/utils/` (pure stateless helpers, zero Vue/DOM/I/O) → `src/composables/`, `src/ui/`, `src/components/`.
- Keep all `interface`/`type` declarations inside `src/types/`, never inline in `.vue` files or runtime modules, and never leave barrel/legacy shims.
- Run `bun test` (architecture boundary fitness tests + unit tests) and `bun run build` (`vue-tsc -b && vite build`) after every change.
