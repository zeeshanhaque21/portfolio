# personal-website

Lean **Go** backend serves editable **JSON** (site copy, reading list, links) and **Markdown articles** from `content/`. Use any frontend (Next.js, Vite, etc.) that consumes JSON or render Markdown client-side.

## Run the web app (development)

Terminal 1 — API:

```bash
go run ./cmd/server -addr :8080 -content ./content
```

Terminal 2 — Vite (proxies `/api` to the server above):

```bash
cd web && npm install && npm run dev
```

Open http://localhost:5173 — the UI loads `/api/v1/site` and renders all sections; `/articles/:slug` renders Markdown from the API.

Production build + single binary host:

```bash
cd web && npm run build
go run ./cmd/server -content ./content -static ./web/dist
```

If you open **`/` in the browser** without `-static`, you now get a small JSON index that lists API paths (previously this was a bare 404).

If you use **`-static ./web/dist`**, make sure `web/dist/index.html` exists after your frontend build; otherwise `/` and client-side routes will return 404 until the build is present.

## Run the API

```bash
go run ./cmd/server -addr :8080 -content ./content
```

Endpoints:

- `GET /` — JSON discovery (lists API paths when not using `-static`)
- `GET /health` — liveness JSON
- `GET /api/v1/site` — site payload (meta, hero, roles, projects, reading, publications, notes, musings, contact, links)
- `GET /api/v1/articles` — `{ "articles": [ { "title", "slug", "date", "excerpt", "draft" } ] }`
- `GET /api/v1/articles/{slug}` — article metadata + Markdown body (`format: "md"`)

Drafts are hidden unless you pass `-public-drafts`.

## Container (Docker)

Build and run the site (API + static UI) on port **8080**:

```bash
docker compose up --build
```

Or with Docker only:

```bash
docker build -t personal-website .
docker run --rm -p 8080:8080 personal-website
```

Override baked-in content by mounting `./content` read-only (see comments in `docker-compose.yml`).


## Edit content

| Path | Purpose |
|------|---------|
| `content/meta.json`, `hero.json`, `contact.json` | SEO + hero + contact |
| `content/roles.json`, `projects.json`, `reading.json`, … | Section data |
| `content/links.json` | Extra nav links (label + href) |
| `content/articles/*.md` | Blog-style posts with JSON frontmatter |

Article frontmatter is **JSON** between the first pair of `---` lines (valid JSON object). Fields: `title`, `slug`, `date`, `excerpt`, `draft`.

Design reference lives in `design_handoff_personal_site/` (prototype HTML/JSX).
