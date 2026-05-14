import type { Contact } from "../types";
import { Section, SectionLabel } from "./layout";

function linkedInDisplay(url: string): string {
  try {
    const u = new URL(url);
    return u.pathname || url;
  } catch {
    return url;
  }
}

export function ContactSection({ contact }: { contact: Contact }) {
  const li = linkedInDisplay(contact.linkedin);
  return (
    <Section id="contact" className="border-b border-rule">
      <SectionLabel
        index={5}
        kicker="Contact"
        title="Open to architecture engagements, fractional CTO work, and good conversations."
      />
      <div className="grid grid-cols-1 gap-10 sm:grid-cols-[1.2fr_1fr] sm:gap-14">
        <p className="serif m-0 max-w-[44ch] text-pretty text-[20px] leading-[1.45] text-[var(--ink-2)] sm:text-[22px]">
          {contact.intro}
        </p>
        <div className="mono flex flex-col gap-3.5 text-[13px]">
          <Row label="Email" value={contact.email} href={`mailto:${contact.email}`} />
          <Row label="LinkedIn" value={li} href={contact.linkedin} />
          <Row label="Location" value={contact.location} />
          <Row label="Time" value={contact.timezone} />
        </div>
      </div>
      <div className="mono mt-16 flex flex-col justify-between gap-2 border-t border-rule pt-6 text-[11px] text-[var(--ink-3)] sm:mt-[84px] sm:flex-row sm:items-baseline sm:pt-6">
        <span className="tracking-[0.06em]">{contact.footerLeft}</span>
        <span>{contact.footerRight}</span>
      </div>
    </Section>
  );
}

function Row({ label, value, href }: { label: string; value: string; href?: string }) {
  const Tag = href ? "a" : "span";
  return (
    <div className="grid grid-cols-[72px_1fr] gap-4 border-b border-dashed border-rule py-2.5 sm:grid-cols-[80px_1fr]">
      <span className="text-[10.5px] uppercase tracking-[0.08em] text-[var(--ink-3)]">{label}</span>
      <Tag
        href={href}
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        className={href ? "link text-[13px] text-[var(--ink)]" : "text-[13px] text-[var(--ink)]"}
      >
        {value}
      </Tag>
    </div>
  );
}
