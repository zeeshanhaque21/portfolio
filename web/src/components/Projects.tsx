import type { Project } from "../types";
import { ProjectMark } from "./Marks";
import { Section, SectionLabel } from "./layout";

export function Projects({ projects }: { projects: Project[] }) {
  return (
    <Section id="projects">
      <SectionLabel
        index={2}
        kicker="Projects & problems"
        title="Six problems that taught me something I hadn't expected to learn."
      />
      <div className="grid grid-cols-1 gap-px border border-rule bg-[var(--rule)] sm:grid-cols-2">
        {projects.map((p, i) => (
          <article
            key={p.id}
            className="bg-paper flex min-h-[320px] flex-col gap-[18px] p-6 sm:min-h-[360px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="mono text-[11px] uppercase tracking-[0.04em] text-[var(--ink-3)]">
                P/{String(i + 1).padStart(2, "0")} &nbsp;·&nbsp; {p.where} &nbsp;·&nbsp; {p.year}
              </div>
              <div className="leading-none text-[var(--accent)]">
                <ProjectMark mark={p.mark} size={64} />
              </div>
            </div>
            <h3 className="serif m-0 text-2xl font-medium leading-[1.15] tracking-[-0.015em] sm:text-[28px]">
              {p.title}
            </h3>
            <p className="m-0 text-[14.5px] leading-relaxed text-[var(--ink-2)]">{p.blurb}</p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
              {p.tags.map((t) => (
                <span key={t} className="mono text-[10.5px] text-[var(--ink-3)]">
                  #{t.toLowerCase().replace(/\s+/g, "-")}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
