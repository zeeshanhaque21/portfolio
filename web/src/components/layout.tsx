import type { ReactNode } from "react";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1080px] px-4 sm:px-8 ${className ?? ""}`}>{children}</div>;
}

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`border-t border-rule py-20 sm:py-24 ${className ?? ""}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionLabel({
  index,
  kicker,
  title,
}: {
  index: number;
  kicker: string;
  title: string;
}) {
  const n = String(index).padStart(2, "0");
  return (
    <div className="mb-9 grid grid-cols-1 items-baseline gap-6 sm:grid-cols-[120px_1fr] sm:gap-8">
      <div className="mono pt-2 text-[11px] uppercase tracking-[0.12em] text-[var(--ink-3)]">
        §&nbsp;{n}&nbsp;·&nbsp;{kicker}
      </div>
      <h2 className="serif m-0 text-balance text-[clamp(34px,4.6vw,56px)] font-normal leading-[1.04] tracking-[-0.02em]">
        {title}
      </h2>
    </div>
  );
}
