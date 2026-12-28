<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://img.shields.io/badge/Vue%20API%20Workbench-Showcase-%234FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white&labelColor=%2335495e">
    <img alt="Vue API Workbench Showcase" src="https://img.shields.io/badge/Vue%20API%20Workbench-Showcase-%234FC08D?style=for-the-badge&logo=vuedotjs&logoColor=white&labelColor=%2335495e">
  </picture>
</p>

<p align="center">
  <a href="https://github.com/OussemaJaouadi/Vue-API"><img src="https://img.shields.io/badge/product-Vue--API-00DC82?logo=github&logoColor=white" alt="Product repo"></a>
  <a href="https://vuejs.org"><img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white" alt="Vue"></a>
  <a href="https://vite.dev"><img src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white" alt="Vite"></a>
  <a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></a>
  <a href="https://bun.sh"><img src="https://img.shields.io/badge/Bun-1.3-%23f9f9f9?logo=bun&logoColor=black" alt="Bun"></a>
</p>

<p align="center">
  <b>Static showcase for <a href="https://github.com/OussemaJaouadi/Vue-API">Vue API Workbench</a></b>
  <br>
  Architecture-first product page for the self-hosted API workbench: proxy boundary, workflows, real screenshots, stack, and local setup.
</p>

<br>

---

## About

This repository contains the public-facing showcase site for [`OussemaJaouadi/Vue-API`](https://github.com/OussemaJaouadi/Vue-API).

The actual product lives in the main repo. This site exists to present it cleanly: what it is, why the backend proxy matters, what workflows it supports, and how the interface looks in real application states.

---

## Page Sections

- **Hero** — product identity, pitch, GitHub CTA, and live theme-synced Request Workbench preview
- **Architecture** — Browser UI → Nitro BFF → Go Backend Proxy → SQLite + Goose / SSE Broker / Target APIs
- **Features** — build requests, test & execute safely, organize teams
- **Preview** — 8 deep-dive feature captures with accessible keyboard lightbox inspection
- **Built with** — Nuxt 4, Pinia, Zod 4, CodeMirror 6, Go 1.25, SQLite + Goose, security, and fitness tests
- **Get Started** — clone, install, env files, encryption/auth secrets, and dev servers (auto-migrated)

---

## Screenshots

Optimized high-DPI WebP captures live in [`src/assets/screenshots`](src/assets/screenshots):

| Screen | File |
|--------|------|
| Request Workbench (Dark) | `workbench-dark.webp` |
| Request Workbench (Light) | `workbench-light.webp` |
| Declarative Rules & Assertions | `rules-assertions.webp` |
| Collection Runner | `collection-runner.webp` |
| Command Palette | `command-palette.webp` |
| Collections & Policies | `collections-browser.webp` |
| Environments & Secrets | `environments-secrets.webp` |
| Access Policy & Grant Matrix | `access-policy.webp` |
| Workspace Management | `workspaces.webp` |
| Appearance & Workbench Preferences | `settings.webp` |

---

## Development

```bash
bun install
bun run dev
```

```bash
bun test          # Architecture boundary fitness tests + pure util unit tests
bun run build     # vue-tsc -b && vite build
bun run preview
```

---

## Deploy

Static Vite output. For Vercel:

| Setting | Value |
|---------|-------|
| Build command | `bun run build` |
| Output directory | `dist` |

---

## Related

- Product repo: [`OussemaJaouadi/Vue-API`](https://github.com/OussemaJaouadi/Vue-API)
- Personal site: [`oussemajaouadi.site`](https://oussemajaouadi.site)

