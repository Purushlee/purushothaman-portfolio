# Portfolio (standalone)

This is a Replit-free, standalone copy of the portfolio site. All Replit
config, plugins, and workspace/pnpm-monorepo dependencies have been removed
— it's now a plain Vite + React project you can run with npm.

## Run it locally

You need Node.js 18+ installed. Then, from this folder:

```bash
npm install
npm run dev
```

Open the URL it prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. You can preview the production build with:

```bash
npm run serve
```

## What was removed / changed vs. the Replit version

- `.replit`, `.replitignore`, `replit.md`, and all `.replit-artifact/` folders
- The `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner`,
  and `@replit/vite-plugin-runtime-error-modal` Vite plugins
- The pnpm workspace/catalog setup — dependency versions are now pinned
  directly in `package.json`
- The unused `@workspace/api-client-react` workspace dependency
- `vite.config.ts` no longer requires `PORT` / `BASE_PATH` env vars to be
  set — it defaults to port 5173 and base `/`

## Note on SEO metadata

`index.html` still references `https://purushothaman-portfolio.replit.app/`
in a few `<meta>`/JSON-LD tags (canonical URL, Open Graph, etc.) since that
was your original deployed domain. If you deploy this somewhere else,
update those URLs to match your new domain.
