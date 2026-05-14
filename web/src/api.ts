import type { ArticleDetail, ArticleSummary, Site } from "./types";

async function parseJSON<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  return res.json() as Promise<T>;
}

export async function fetchSite(): Promise<Site> {
  const data = await parseJSON<Record<string, unknown>>(await fetch("/api/v1/site"));
  return {
    meta: data.meta as Site["meta"],
    hero: data.hero as Site["hero"],
    roles: (data.roles as Site["roles"]) ?? [],
    projects: (data.projects as Site["projects"]) ?? [],
    reading: (data.reading as Site["reading"]) ?? [],
    publications: (data.publications as Site["publications"]) ?? [],
    notes: (data.notes as Site["notes"]) ?? [],
    musings: (data.musings as Site["musings"]) ?? [],
    contact: data.contact as Site["contact"],
    links: data.links as Site["links"],
  };
}

export async function fetchArticleSummaries(): Promise<ArticleSummary[]> {
  const data = await parseJSON<{ articles: ArticleSummary[] }>(await fetch("/api/v1/articles"));
  return data.articles ?? [];
}

export async function fetchArticle(slug: string): Promise<ArticleDetail> {
  return parseJSON<ArticleDetail>(await fetch(`/api/v1/articles/${encodeURIComponent(slug)}`));
}
