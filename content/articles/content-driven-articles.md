---
{
  "title": "Content-driven articles",
  "slug": "content-driven-articles",
  "date": "2026-05-14",
  "excerpt": "How this site loads copy from JSON and Markdown via a small Go API.",
  "draft": false
}
---

Add a new file under `content/articles/` with **JSON** frontmatter between `---` lines and a Markdown body.

The Go server exposes:

- `GET /api/v1/site` — merged JSON from `content/*.json`
- `GET /api/v1/articles` — index built from all `*.md` in `content/articles/`
- `GET /api/v1/articles/{slug}` — frontmatter + Markdown body (`format: "md"`)

Point your frontend at the same origin (use `-static web/dist`) or rely on CORS for local dev.
