import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { fetchArticle } from "../api";
import type { ArticleDetail } from "../types";
import { Header } from "../components/Header";
import { Container } from "../components/layout";

export function ArticlePage() {
  const { slug = "" } = useParams();
  const [article, setArticle] = useState<ArticleDetail | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setErr(null);
    setArticle(null);
    fetchArticle(slug)
      .then((a) => {
        if (!cancelled) setArticle(a);
      })
      .catch((e: unknown) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Not found");
      });
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    if (article?.title) document.title = `${article.title} · Zeeshan Haque`;
    return () => {
      document.title = "Zeeshan Haque";
    };
  }, [article?.title]);

  return (
    <>
      <Header />
      <div className="min-h-screen pb-20 pt-10">
        <Container>
          <Link to="/#writing" className="mono link text-[11px] tracking-[0.06em] text-[var(--ink-3)]">
            ← Back to writing
          </Link>
          {err ? (
            <p className="mt-10 text-[var(--ink-2)]">{err}</p>
          ) : !article ? (
            <p className="mono mt-10 text-sm text-[var(--ink-3)]">Loading…</p>
          ) : (
            <article className="mt-10 max-w-[720px]">
              <header className="border-b border-rule pb-8">
                <h1 className="serif m-0 text-[clamp(28px,4vw,44px)] font-medium leading-tight tracking-[-0.02em]">
                  {article.title}
                </h1>
                {article.date ? (
                  <p className="mono mt-3 text-[11px] uppercase tracking-[0.1em] text-[var(--ink-3)]">{article.date}</p>
                ) : null}
                {article.excerpt ? <p className="mt-4 text-lg text-[var(--ink-2)]">{article.excerpt}</p> : null}
              </header>
              <div className="article-body mt-10 space-y-4 text-[15px] leading-relaxed text-[var(--ink-2)] [&_code]:font-mono [&_code]:rounded [&_code]:bg-[color-mix(in_oklab,var(--tint)_55%,transparent)] [&_code]:px-1 [&_code]:py-0.5 [&_code]:text-[13px] [&_h2]:serif [&_h2]:mt-10 [&_h2]:text-2xl [&_h3]:serif [&_h3]:mt-8 [&_h3]:text-xl [&_li]:my-1 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:pl-6 [&_strong]:text-[var(--ink)] [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-6">
                <ReactMarkdown
                  components={{
                    a: ({ node: _n, ...props }) => <a {...props} className="link" />,
                  }}
                >
                  {article.body}
                </ReactMarkdown>
              </div>
            </article>
          )}
        </Container>
      </div>
    </>
  );
}
