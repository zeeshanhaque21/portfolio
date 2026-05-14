import { useEffect, useState } from "react";
import { fetchSite } from "../api";
import type { Site } from "../types";
import { ContactSection } from "../components/Contact";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { Projects } from "../components/Projects";
import { Reading } from "../components/Reading";
import { Work } from "../components/Work";
import { Writing } from "../components/Writing";

export function HomePage() {
  const [site, setSite] = useState<Site | null>(null);
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchSite()
      .then((s) => {
        if (!cancelled) {
          setSite(s);
          if (s.meta?.title) document.title = s.meta.title;
        }
      })
      .catch((e: unknown) => {
        if (!cancelled) setErr(e instanceof Error ? e.message : "Failed to load site");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (err) {
    return (
      <div className="mx-auto max-w-[720px] px-6 py-20">
        <h1 className="serif text-2xl">Could not load content</h1>
        <p className="mt-4 text-[var(--ink-2)]">{err}</p>
        <p className="mono mt-6 text-sm text-[var(--ink-3)]">
          Start the API: <code className="rounded bg-[var(--tint)] px-1">go run ./cmd/server -content ./content</code> then{" "}
          <code className="rounded bg-[var(--tint)] px-1">npm run dev</code> in <code className="rounded bg-[var(--tint)] px-1">web/</code>.
        </p>
      </div>
    );
  }

  if (!site) {
    return (
      <div className="mono px-6 py-24 text-center text-sm text-[var(--ink-3)]">
        Loading…
      </div>
    );
  }

  return (
    <>
      <Header />
      <Hero hero={site.hero} />
      <Work roles={site.roles} />
      <Projects projects={site.projects} />
      <Reading items={site.reading} />
      <Writing
        publications={site.publications}
        notes={site.notes}
        musings={site.musings}
        email={site.contact.email}
      />
      <ContactSection contact={site.contact} />
    </>
  );
}
