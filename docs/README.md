# relog.sh landing page

From the repository root, run the Vite site with Bun.

```sh
bun install --cwd docs --frozen-lockfile
bun run dev:docs
```

Vite tries http://localhost:5174 first and prints the URL it uses. The log explorer generates ten minutes of sample records in the browser. Search and level filters apply to the timeline and the 50 most recent matches. Opening a record or scrolling through the list pauses updates.

```sh
bun test test/landing.test.ts
cd docs && bun run build
```

The build writes the site to `docs/dist`. The web UI served by `relog.sh start` lives in [app](../app).
