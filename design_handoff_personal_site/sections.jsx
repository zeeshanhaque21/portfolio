// Section components for Zeeshan's site.
const { useState, useEffect, useRef } = React;

// ─── Layout primitives ─────────────────────────────────────────────────────

const Container = ({ children, style }) => (
  <div style={{ maxWidth: 1080, margin: "0 auto", padding: "0 32px", ...style }}>{children}</div>
);

const SectionLabel = ({ index, kicker, title }) => (
  <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, alignItems: "baseline", marginBottom: 36 }}>
    <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", paddingTop: 8 }}>
      §&nbsp;{String(index).padStart(2, "0")}&nbsp;·&nbsp;{kicker}
    </div>
    <h2 className="serif" style={{ margin: 0, fontSize: "clamp(34px, 4.6vw, 56px)", fontWeight: 400, lineHeight: 1.04, letterSpacing: "-0.02em", textWrap: "balance" }}>{title}</h2>
  </div>
);

const Section = ({ id, children, style }) => (
  <section id={id} style={{ padding: "96px 0 80px", borderTop: "1px solid var(--rule)", ...style }}>
    <Container>{children}</Container>
  </section>
);

// ─── Header ───────────────────────────────────────────────────────────────

function Header() {
  const [active, setActive] = useState("top");
  useEffect(() => {
    const ids = ["work", "projects", "reading", "writing", "contact"];
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);
  const items = [
    ["work", "Work"],
    ["projects", "Projects"],
    ["reading", "Reading"],
    ["writing", "Writing"],
    ["contact", "Contact"],
  ];
  return (
    <header style={{
      position: "sticky", top: 0, zIndex: 50, background: "color-mix(in oklab, var(--paper) 88%, transparent)",
      backdropFilter: "blur(10px)", WebkitBackdropFilter: "blur(10px)",
      borderBottom: "1px solid var(--rule)",
    }}>
      <Container style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 52 }}>
        <a href="#top" style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 8, background: "var(--accent)", boxShadow: "0 0 0 3px color-mix(in oklab, var(--accent) 22%, transparent)" }} />
          <span className="mono" style={{ fontSize: 12, fontWeight: 500, letterSpacing: "0.01em" }}>zeeshan.haque</span>
        </a>
        <nav style={{ display: "flex", gap: 22 }}>
          {items.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="mono" style={{
              fontSize: 11.5, letterSpacing: "0.04em",
              color: active === id ? "var(--ink)" : "var(--ink-3)",
              borderBottom: active === id ? "1px solid var(--accent)" : "1px solid transparent",
              paddingBottom: 2, transition: "color .15s, border-color .15s",
            }}>{label.toLowerCase()}</a>
          ))}
        </nav>
      </Container>
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────

function Hero() {
  return (
    <div id="top" style={{ paddingTop: 72, paddingBottom: 72 }}>
      <Container>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.14em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 28, display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
          <span>Founder</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Computer Vision</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Cloud Infrastructure</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Ex-AMD</span>
          <span style={{ color: "var(--rule)" }}>/</span>
          <span>Ex-Google</span>
        </div>
        <h1 className="serif" style={{
          margin: 0, fontSize: "clamp(60px, 9.6vw, 132px)", fontWeight: 350, lineHeight: 0.94,
          letterSpacing: "-0.035em", textWrap: "balance",
        }}>
          Zeeshan&nbsp;Haque<span style={{ color: "var(--accent)" }}>.</span>
        </h1>
        <div className="serif" style={{ fontSize: "clamp(22px, 2.4vw, 30px)", lineHeight: 1.3, marginTop: 18, color: "var(--ink-2)", fontStyle: "italic", maxWidth: 820 }}>
          A decade of computer vision and infrastructure work — most recently teaching GPUs to serve language models efficiently, and teaching cameras to tell when a hospital room has actually been cleaned.
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.4fr) minmax(0,1fr)", gap: 56, marginTop: 72, alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18, color: "var(--ink-2)", fontSize: 17, lineHeight: 1.65, maxWidth: 56 + "ch" }}>
            <p style={{ margin: 0 }}>I'm an engineer based in Los Angeles. I started in image processing at Samsung, spent two years putting SLAM onto a one-watt vision processor at Nod Labs, then six years between Google, Greater Industries, Dirac, AMD and Mynatek building the infra that lets vision models, LLMs, and supply-chain simulations actually run in production.</p>
            <p style={{ margin: 0 }}>In 2025 I started <strong style={{ fontWeight: 600 }}>Leka AI</strong>, a consultancy for teams that have outgrown their architecture and need someone to draw the next one — and stay long enough to see it survive the on-call rotation.</p>
          </div>
          <aside style={{ borderLeft: "1px solid var(--rule)", paddingLeft: 28, display: "flex", flexDirection: "column", gap: 22 }}>
            <div>
              <div style={{ position: "relative", width: "100%", maxWidth: 260, aspectRatio: "1 / 1", marginLeft: "auto", marginRight: "auto" }}>
                <image-slot
                  id="zh-portrait"
                  src="portrait.jpg"
                  shape="circle"
                  placeholder="Drop a new photo to replace"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    background: "color-mix(in oklab, var(--tint) 70%, var(--paper))",
                  }}
                ></image-slot>
              </div>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Currently</div>
              <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, fontSize: 14.5 }}>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Leading <em>Leka AI</em>, taking on architecture engagements</li>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Writing about LLM serving on heterogeneous GPUs</li>
                <li><span style={{ color: "var(--accent)", marginRight: 8 }}>→</span>Reading <em>Database Internals</em> (slowly)</li>
              </ul>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Past lives</div>
              <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--ink-2)" }}>
                AMD · Google · Mynatek<br/>Dirac · Nod Labs · Samsung
              </div>
            </div>
            <hr/>
            <div>
              <div className="mono" style={{ fontSize: 10.5, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--ink-3)", marginBottom: 8 }}>Languages</div>
              <div className="mono" style={{ fontSize: 12, lineHeight: 1.8, color: "var(--ink-2)" }}>
                English · Bengali · Hindi<br/>· Arabic (a little) · French (a little)
              </div>
            </div>
          </aside>
        </div>
        <figure style={{ margin: "84px 0 0", position: "relative" }}>
          <img src="banner.jpg" alt="Grand Canyon, viewing from the South Rim" style={{ display: "block", width: "100%", height: "clamp(180px, 24vw, 320px)", objectFit: "cover", filter: "saturate(0.92) contrast(1.02)" }} />
          <figcaption className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, letterSpacing: "0.08em", color: "var(--ink-3)", textTransform: "uppercase" }}>
            <span>Fig. 01 &nbsp;·&nbsp; The Grand Canyon, South Rim</span>
            <span>Where I think best.</span>
          </figcaption>
        </figure>
      </Container>
    </div>
  );
}

// ─── Work ─────────────────────────────────────────────────────────────────

function Work() {
  const [open, setOpen] = useState(() => new Set([0, 1, 2]));
  const toggle = (i) => {
    setOpen(prev => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  };
  return (
    <Section id="work">
      <SectionLabel index={1} kicker="Selected work" title="Ten years of building things that need to keep running on Monday morning." />
      <div style={{ display: "flex", flexDirection: "column" }}>
        {ROLES.map((r, i) => {
          const isOpen = open.has(i);
          return (
            <button key={i} onClick={() => toggle(i)} style={{
              textAlign: "left", display: "grid",
              gridTemplateColumns: "120px 1fr auto", gap: 32, alignItems: "baseline",
              padding: "22px 0", borderTop: "1px solid var(--rule)", width: "100%",
              cursor: "pointer",
            }}>
              <div className="mono" style={{ fontSize: 12, letterSpacing: "0.04em", color: "var(--ink-3)", paddingTop: 6 }}>{r.year}</div>
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                  <span className="serif" style={{ fontSize: 26, fontWeight: 500, letterSpacing: "-0.015em" }}>{r.co}</span>
                  <span style={{ fontSize: 14, color: "var(--ink-3)" }}>{r.role}</span>
                  <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>·&nbsp;{r.where}</span>
                </div>
                <div style={{
                  display: "grid",
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  transition: "grid-template-rows .35s ease, opacity .25s",
                  opacity: isOpen ? 1 : 0,
                }}>
                  <div style={{ overflow: "hidden" }}>
                    <ul style={{ margin: "16px 0 12px", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8, color: "var(--ink-2)", fontSize: 15.5, lineHeight: 1.55, maxWidth: "62ch" }}>
                      {r.notes.map((n, j) => (
                        <li key={j} style={{ display: "grid", gridTemplateColumns: "16px 1fr", gap: 8 }}>
                          <span style={{ color: "var(--accent)" }}>—</span>
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}>
                      {r.stack.map((s, j) => (
                        <span key={j} className="mono" style={{
                          fontSize: 10.5, padding: "3px 8px", border: "1px solid var(--rule)",
                          borderRadius: 999, color: "var(--ink-2)",
                        }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="mono" style={{ fontSize: 18, color: "var(--ink-3)", paddingTop: 4, transition: "transform .3s", transform: isOpen ? "rotate(45deg)" : "rotate(0)" }}>+</div>
            </button>
          );
        })}
        <div style={{ borderTop: "1px solid var(--rule)" }} />
      </div>
    </Section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────

function Projects() {
  return (
    <Section id="projects">
      <SectionLabel index={2} kicker="Projects & problems" title="Six problems that taught me something I hadn't expected to learn." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "1px", background: "var(--rule)", border: "1px solid var(--rule)" }}>
        {PROJECTS.map((p, i) => {
          const Mark = Marks[p.mark];
          return (
            <article key={p.id} style={{ background: "var(--paper)", padding: 32, display: "flex", flexDirection: "column", gap: 18, minHeight: 360 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                <div className="mono" style={{ fontSize: 11, letterSpacing: "0.04em", color: "var(--ink-3)", textTransform: "uppercase" }}>
                  P/{String(i + 1).padStart(2, "0")} &nbsp;·&nbsp; {p.where} &nbsp;·&nbsp; {p.year}
                </div>
                <div style={{ color: "var(--accent)", lineHeight: 0 }}>
                  <Mark size={64} color="currentColor" tint="transparent" />
                </div>
              </div>
              <h3 className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.15 }}>{p.title}</h3>
              <p style={{ margin: 0, color: "var(--ink-2)", fontSize: 14.5, lineHeight: 1.6 }}>{p.blurb}</p>
              <div style={{ marginTop: "auto", display: "flex", gap: 6, flexWrap: "wrap", paddingTop: 12 }}>
                {p.tags.map((t, j) => (
                  <span key={j} className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>#{t.toLowerCase().replace(/\s+/g, "-")}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

// ─── Reading Room ─────────────────────────────────────────────────────────

function Reading() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "daily", "weekly", "deep-dives"];
  const buckets = {
    daily: ["Hacker News", "GitHub feed", "Deep Research"],
    weekly: ["Indie Hackers", "HackerNoon", "InterviewBit"],
    "deep-dives": ["Algomaster", "System Design One", "Hello Interview"],
  };
  const visible = filter === "all" ? READING : READING.filter(r => buckets[filter]?.includes(r.name));
  return (
    <Section id="reading">
      <SectionLabel index={3} kicker="Reading room" title="What I actually read, when, and why I bother." />
      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr", gap: 32, marginBottom: 28, alignItems: "baseline" }}>
        <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase" }}>Filter</div>
        <div style={{ display: "flex", gap: 4, padding: 4, border: "1px solid var(--rule)", borderRadius: 999, width: "fit-content", background: "color-mix(in oklab, var(--tint) 60%, var(--paper))" }}>
          {filters.map(f => (
            <button key={f} onClick={() => setFilter(f)} className="mono" style={{
              fontSize: 11.5, padding: "6px 12px", borderRadius: 999,
              background: filter === f ? "var(--ink)" : "transparent",
              color: filter === f ? "var(--paper)" : "var(--ink-2)",
              transition: "background .15s, color .15s",
            }}>{f}</button>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0,1fr))", gap: 0, borderTop: "1px solid var(--rule)" }}>
        {visible.map((r, i) => (
          <a key={r.name} href={r.url} target="_blank" rel="noopener" style={{
            borderBottom: "1px solid var(--rule)",
            borderRight: i % 2 === 0 ? "1px solid var(--rule)" : "none",
            padding: "26px 28px", display: "flex", flexDirection: "column", gap: 12,
            transition: "background .15s", cursor: "pointer",
          }} onMouseEnter={(e) => e.currentTarget.style.background = "color-mix(in oklab, var(--tint) 40%, transparent)"}
            onMouseLeave={(e) => e.currentTarget.style.background = "transparent"}>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12 }}>
              <h3 className="serif" style={{ margin: 0, fontSize: 24, fontWeight: 500, letterSpacing: "-0.015em" }}>{r.name}</h3>
              <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>↗</span>
            </div>
            <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.02em" }}>{r.host}</div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: "var(--ink-2)" }}>{r.why}</p>
            <div className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)", letterSpacing: "0.08em", textTransform: "uppercase", marginTop: "auto", paddingTop: 12 }}>
              cadence · {r.visit}
            </div>
            {r.saved.length > 0 && (
              <ul style={{ margin: "8px 0 0", padding: "12px 0 0", listStyle: "none", display: "flex", flexDirection: "column", gap: 6, borderTop: "1px dashed var(--rule)" }}>
                {r.saved.map((s, j) => (
                  <li key={j} style={{ fontSize: 13, color: "var(--ink-2)", display: "grid", gridTemplateColumns: "auto 1fr", gap: 10, alignItems: "baseline" }}>
                    <span className="mono" style={{ fontSize: 10, color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.04em", minWidth: 70 }}>[{s.k}]</span>
                    <span>{s.t}</span>
                  </li>
                ))}
              </ul>
            )}
          </a>
        ))}
      </div>
      <div className="mono" style={{ fontSize: 11.5, color: "var(--ink-3)", marginTop: 24, textAlign: "right" }}>
        Curated from <em>"7 Websites I Visit Every Day as a 9–5 Software Engineer"</em> · Nov 2025, and my own bookmarks.
      </div>
    </Section>
  );
}

// ─── Writing / Portfolio ──────────────────────────────────────────────────

function Writing() {
  return (
    <Section id="writing">
      <SectionLabel index={4} kicker="Writing & portfolio" title="Papers, fragments, and the things I keep coming back to." />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "start" }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 18 }}>Publications</div>
          <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column" }}>
            {PUBLICATIONS.map((p, i) => (
              <li key={i} style={{ display: "grid", gridTemplateColumns: "48px 1fr 64px", gap: 12, padding: "16px 0", borderTop: "1px solid var(--rule)", alignItems: "baseline" }}>
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)" }}>0{i + 1}</span>
                <div>
                  <div className="serif" style={{ fontSize: 18, fontWeight: 500, letterSpacing: "-0.01em", lineHeight: 1.3, textWrap: "balance" }}>{p.title}</div>
                  <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 4 }}>{p.venue}</div>
                </div>
                <span className="mono" style={{ fontSize: 12, color: "var(--ink-2)", textAlign: "right" }}>{p.year}</span>
              </li>
            ))}
            <li style={{ borderTop: "1px solid var(--rule)" }} />
          </ol>
        </div>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 18 }}>Notes to self</div>
          <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}>
            {NOTES.map((n, i) => (
              <li key={i} className="serif" style={{
                padding: "20px 0", borderTop: "1px solid var(--rule)",
                fontSize: 19, lineHeight: 1.4, fontStyle: "italic", color: "var(--ink-2)", letterSpacing: "-0.005em",
                textWrap: "pretty",
              }}>
                <span style={{ color: "var(--accent)", fontStyle: "normal", fontFamily: "var(--mono)", fontSize: 11, marginRight: 12, verticalAlign: "0.18em" }}>{String(i + 1).padStart(2, "0")}</span>
                "{n.t}"
              </li>
            ))}
            <li style={{ borderTop: "1px solid var(--rule)" }} />
          </ul>
        </div>
      </div>
      <Musings/>
    </Section>
  );
}

// ─── Musings (drafts/planned posts) ───────────────────────────────────────

const STATUS_STYLES = {
  drafting:   { color: "var(--accent)",   dot: "var(--accent)",   label: "drafting" },
  outlining:  { color: "var(--ink-2)",    dot: "var(--ink-2)",    label: "outlining" },
  planned:    { color: "var(--ink-3)",    dot: "var(--ink-3)",    label: "planned" },
};

function Musings() {
  return (
    <div style={{ marginTop: 88 }}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.2fr)", gap: 56, alignItems: "baseline", marginBottom: 28 }}>
        <div>
          <div className="mono" style={{ fontSize: 11, letterSpacing: "0.12em", color: "var(--ink-3)", textTransform: "uppercase", marginBottom: 14 }}>
            Musings &nbsp;·&nbsp; coming to Medium
          </div>
          <h3 className="serif" style={{ margin: 0, fontSize: "clamp(28px, 3.4vw, 40px)", fontWeight: 400, letterSpacing: "-0.02em", lineHeight: 1.08, textWrap: "balance" }}>
            Pieces I've been sketching at the edges of notebooks.
          </h3>
        </div>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: "var(--ink-2)", maxWidth: "54ch" }}>
          A working list of essays I intend to publish. Some are in drafts; some are still arguments I'm having with myself. Subscribe nowhere — just check back, or nudge me about the one you'd like read first.
        </p>
      </div>
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", borderTop: "1px solid var(--rule)" }}>
        {MUSINGS.map((m, i) => {
          const s = STATUS_STYLES[m.status] || STATUS_STYLES.planned;
          return (
            <li key={i} style={{ borderBottom: "1px solid var(--rule)" }}>
              <a href={m.url} target="_blank" rel="noopener" style={{
                display: "grid",
                gridTemplateColumns: "56px minmax(0,1.4fr) minmax(0,1fr) 90px 32px",
                gap: 24, alignItems: "baseline",
                padding: "22px 0", transition: "background .15s, padding .2s",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "color-mix(in oklab, var(--tint) 35%, transparent)"; e.currentTarget.style.paddingLeft = "12px"; e.currentTarget.style.paddingRight = "12px"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "0"; e.currentTarget.style.paddingRight = "0"; }}
              >
                <span className="mono" style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.04em" }}>M/{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <div className="serif" style={{ fontSize: 21, fontWeight: 500, letterSpacing: "-0.015em", lineHeight: 1.25, textWrap: "balance" }}>{m.title}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                    {m.tags.map((t, j) => (
                      <span key={j} className="mono" style={{ fontSize: 10.5, color: "var(--ink-3)" }}>#{t}</span>
                    ))}
                  </div>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55, color: "var(--ink-2)" }}>{m.blurb}</p>
                <div className="mono" style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 10.5, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: s.color }}>
                    <span style={{ width: 6, height: 6, borderRadius: 6, background: s.dot, display: "inline-block" }} />
                    {s.label}
                  </span>
                  <span style={{ color: "var(--ink-3)" }}>{m.readMin} min read</span>
                </div>
                <span className="mono" style={{ fontSize: 14, color: "var(--ink-3)", textAlign: "right" }}>↗</span>
              </a>
            </li>
          );
        })}
      </ol>
      <div className="mono" style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 18, textAlign: "right", letterSpacing: "0.02em" }}>
        Want me to prioritize one of these? &nbsp;<a href="mailto:zhaque.mail@gmail.com?subject=Write%20this%20one%20next" className="link">send a nudge ↗</a>
      </div>
    </div>
  );
}

// ─── Contact / Footer ─────────────────────────────────────────────────────

function Contact() {
  return (
    <Section id="contact" style={{ borderBottom: "1px solid var(--rule)" }}>
      <SectionLabel index={5} kicker="Contact" title="Open to architecture engagements, fractional CTO work, and good conversations." />
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56 }}>
        <div>
          <p className="serif" style={{ fontSize: 22, lineHeight: 1.45, margin: 0, color: "var(--ink-2)", maxWidth: "44ch", textWrap: "pretty" }}>
            If you're scaling past the architecture that got you here, or wrestling with vision / LLM infrastructure that's outgrown its prototype — I'd like to hear about it.
          </p>
        </div>
        <div className="mono" style={{ display: "flex", flexDirection: "column", gap: 14, fontSize: 13 }}>
          <Row label="Email" value="zhaque.mail@gmail.com" href="mailto:zhaque.mail@gmail.com" />
          <Row label="LinkedIn" value="/in/zeeshanhaque21" href="https://linkedin.com/in/zeeshanhaque21" />
          <Row label="Location" value="Los Angeles, CA" />
          <Row label="Time" value="Pacific (UTC−8)" />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginTop: 84, paddingTop: 24, borderTop: "1px solid var(--rule)" }} className="mono">
        <span style={{ fontSize: 11, color: "var(--ink-3)", letterSpacing: "0.06em" }}>© Zeeshan Haque · MMXXVI</span>
        <span style={{ fontSize: 11, color: "var(--ink-3)" }}>Hand-built · No template · No tracker</span>
      </div>
    </Section>
  );
}

function Row({ label, value, href }) {
  const Tag = href ? "a" : "span";
  return (
    <div style={{ display: "grid", gridTemplateColumns: "80px 1fr", gap: 16, padding: "10px 0", borderBottom: "1px dashed var(--rule)" }}>
      <span style={{ color: "var(--ink-3)", textTransform: "uppercase", letterSpacing: "0.08em", fontSize: 10.5 }}>{label}</span>
      <Tag href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noopener" className={href ? "link" : ""} style={{ fontSize: 13, color: "var(--ink)" }}>
        {value}
      </Tag>
    </div>
  );
}

Object.assign(window, { Header, Hero, Work, Projects, Reading, Writing, Contact });
