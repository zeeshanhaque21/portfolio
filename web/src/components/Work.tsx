import { useState } from "react";
import type { Role } from "../types";
import { Section, SectionLabel } from "./layout";

export function Work({ roles }: { roles: Role[] }) {
  const [open, setOpen] = useState(() => new Set([0, 1, 2]));
  const toggle = (i: number) => {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <Section id="work">
      <SectionLabel
        index={1}
        kicker="Selected work"
        title="Ten years of building things that need to keep running on Monday morning."
      />
      <div className="flex flex-col">
        {roles.map((r, i) => {
          const isOpen = open.has(i);
          return (
            <button
              key={`${r.co}-${r.year}-${i}`}
              type="button"
              onClick={() => toggle(i)}
              className="grid w-full cursor-pointer grid-cols-1 gap-4 border-t border-rule py-[22px] text-left sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-8"
            >
              <div className="mono pt-1 text-xs tracking-[0.04em] text-[var(--ink-3)] sm:pt-1.5">{r.year}</div>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-3.5 gap-y-1">
                  <span className="serif text-[22px] font-medium tracking-[-0.015em] sm:text-[26px]">{r.co}</span>
                  <span className="text-sm text-[var(--ink-3)]">{r.role}</span>
                  <span className="mono text-[11px] text-[var(--ink-3)]">·&nbsp;{r.where}</span>
                </div>
                <div
                  className="grid transition-[grid-template-rows,opacity] duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                  }}
                >
                  <div className="overflow-hidden">
                    <ul className="mb-3 mt-4 flex max-w-[62ch] list-none flex-col gap-2 p-0 text-[15.5px] leading-[1.55] text-[var(--ink-2)]">
                      {r.notes.map((n, j) => (
                        <li key={j} className="grid grid-cols-[16px_1fr] gap-2">
                          <span className="text-[var(--accent)]">—</span>
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {r.stack.map((s, j) => (
                        <span
                          key={j}
                          className="mono rounded-full border border-rule px-2 py-0.5 text-[10.5px] text-[var(--ink-2)]"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="mono pt-1 text-lg text-[var(--ink-3)] transition-transform duration-300 sm:pt-1"
                style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}
              >
                +
              </div>
            </button>
          );
        })}
        <div className="border-t border-rule" />
      </div>
    </Section>
  );
}
