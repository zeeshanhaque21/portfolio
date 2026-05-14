import { useEffect, useState } from "react";
import { Container } from "./layout";

const NAV_IDS = ["work", "projects", "reading", "writing", "contact"] as const;

export function Header() {
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of NAV_IDS) {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    }
    return () => obs.disconnect();
  }, []);

  const items: [string, string][] = [
    ["work", "Work"],
    ["projects", "Projects"],
    ["reading", "Reading"],
    ["writing", "Writing"],
    ["contact", "Contact"],
  ];

  return (
    <header
      className="sticky top-0 z-50 border-b border-rule backdrop-blur-[10px]"
      style={{ background: "color-mix(in oklab, var(--paper) 88%, transparent)" }}
    >
      <Container className="flex h-[52px] items-center justify-between gap-4">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{
              background: "var(--accent)",
              boxShadow: "0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)",
            }}
          />
          <span className="mono text-xs font-medium tracking-[0.01em]">zeeshan.haque</span>
        </a>
        <nav className="flex flex-wrap justify-end gap-x-4 gap-y-1 sm:gap-x-[22px]">
          {items.map(([id, label]) => {
            const isActive = active === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="mono pb-0.5 text-[11.5px] tracking-[0.04em] transition-colors duration-150"
                style={{
                  color: isActive ? "var(--ink)" : "var(--ink-3)",
                  borderBottom: isActive ? "1px solid var(--accent)" : "1px solid transparent",
                }}
              >
                {label.toLowerCase()}
              </a>
            );
          })}
        </nav>
      </Container>
    </header>
  );
}
