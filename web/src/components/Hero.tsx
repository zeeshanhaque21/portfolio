import type { Hero as HeroModel } from "../types";
import { RichLine, RichParagraph } from "../lib/richText";
import { Container } from "./layout";

export function Hero({ hero }: { hero: HeroModel }) {
  const name = hero.name?.trim() || "Zeeshan Haque";
  const [first, ...restParts] = name.split(/\s+/);
  const rest = restParts.join(" ");

  return (
    <div id="top" className="pb-16 pt-12 sm:pb-[72px] sm:pt-[72px]">
      <Container>
        <div className="mono mb-7 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-3)]">
          {hero.pills.map((pill, i) => (
            <span key={pill} className="flex items-center gap-3.5">
              {i > 0 ? <span className="text-[var(--rule)]">/</span> : null}
              <span>{pill}</span>
            </span>
          ))}
        </div>
        <h1 className="serif m-0 text-balance text-[clamp(40px,9.6vw,132px)] font-[350] leading-[0.94] tracking-[-0.035em]">
          {first}
          {rest ? `\u00a0${rest}` : ""}
          <span className="text-[var(--accent)]">.</span>
        </h1>
        <p className="serif mt-[18px] max-w-[820px] text-[clamp(20px,2.4vw,30px)] italic leading-[1.3] text-[var(--ink-2)]">
          {hero.subtitle}
        </p>
        <div className="mt-12 grid grid-cols-1 items-start gap-10 sm:mt-[72px] sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] sm:gap-14">
          <div className="flex max-w-[56ch] flex-col gap-[18px] text-[17px] leading-[1.65] text-[var(--ink-2)]">
            {hero.body.map((para, i) => (
              <RichParagraph key={i} text={para} className="m-0" />
            ))}
          </div>
          <aside className="flex flex-col gap-[22px] border-rule sm:border-l sm:pl-7">
            <div className="mx-auto w-full max-w-[260px]">
              <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full bg-[color-mix(in_oklab,var(--tint)_70%,var(--paper))]">
                <img
                  src={hero.portrait}
                  alt={name}
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
            </div>
            <hr className="border-rule m-0" />
            <div>
              <div className="mono mb-2 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-3)]">Currently</div>
              <ul className="m-0 flex list-none flex-col gap-2 p-0 text-[14.5px]">
                {hero.currently.map((line) => (
                  <li key={line}>
                    <span className="mr-2 text-[var(--accent)]">→</span>
                    <RichLine text={line} />
                  </li>
                ))}
              </ul>
            </div>
            <hr className="border-rule m-0" />
            <div>
              <div className="mono mb-2 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-3)]">Past lives</div>
              <div className="mono whitespace-pre-line text-xs leading-[1.8] text-[var(--ink-2)]">{hero.pastLives}</div>
            </div>
            <hr className="border-rule m-0" />
            <div>
              <div className="mono mb-2 text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-3)]">Languages</div>
              <div className="mono whitespace-pre-line text-xs leading-[1.8] text-[var(--ink-2)]">{hero.languages}</div>
            </div>
          </aside>
        </div>
        <figure className="relative mt-16 sm:mt-[84px]">
          <img
            src={hero.banner}
            alt={hero.bannerAlt}
            className="block h-[clamp(180px,24vw,320px)] w-full object-cover [filter:saturate(0.92)_contrast(1.02)]"
            loading="lazy"
            decoding="async"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          <figcaption className="mono mt-2.5 flex flex-col justify-between gap-1 text-[11px] uppercase tracking-[0.08em] text-[var(--ink-3)] sm:flex-row">
            <span>{hero.bannerCaptionLeft}</span>
            <span>{hero.bannerCaptionRight}</span>
          </figcaption>
        </figure>
      </Container>
    </div>
  );
}
