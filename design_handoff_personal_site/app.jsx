// Main app for Zeeshan's site.
const { useState: useS } = React;

const PALETTES = {
  paper: {
    label: "Paper",
    "--paper":"#f1ebdd","--ink":"#1a1612","--ink-2":"#3d352c","--ink-3":"#6e6356",
    "--rule":"#1a161226","--accent":"#c2533a","--tint":"#e8dfca","--tint-2":"#dccfb3",
  },
  carbon: {
    label: "Carbon",
    "--paper":"#0f0d0b","--ink":"#ece4d4","--ink-2":"#c4bba8","--ink-3":"#8a8170",
    "--rule":"#ece4d426","--accent":"#e07a5f","--tint":"#1c1814","--tint-2":"#2a241d",
  },
  linen: {
    label: "Linen",
    "--paper":"#f7f2e8","--ink":"#231d1d","--ink-2":"#4a3c3c","--ink-3":"#7a6968",
    "--rule":"#231d1d26","--accent":"#8a2727","--tint":"#ece2d0","--tint-2":"#d8c9b3",
  },
  slate: {
    label: "Slate",
    "--paper":"#eef0ee","--ink":"#152025","--ink-2":"#37454c","--ink-3":"#6a7780",
    "--rule":"#15202526","--accent":"#2e6f6a","--tint":"#dde2e0","--tint-2":"#c5cdca",
  },
};

const TYPESETS = {
  editorial: {
    label: "Editorial",
    "--serif":'"Newsreader",ui-serif,Georgia,serif',
    "--sans":'"Geist",ui-sans-serif,system-ui,sans-serif',
    "--mono":'"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace',
  },
  technical: {
    label: "Technical",
    "--serif":'"JetBrains Mono",ui-monospace,monospace',
    "--sans":'"JetBrains Mono",ui-monospace,monospace',
    "--mono":'"JetBrains Mono",ui-monospace,monospace',
  },
  manuscript: {
    label: "Manuscript",
    "--serif":'"Newsreader",ui-serif,Georgia,serif',
    "--sans":'"Newsreader",ui-serif,Georgia,serif',
    "--mono":'"JetBrains Mono",ui-monospace,monospace',
  },
};

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "paper",
  "typeset": "editorial",
  "accent": "#c2533a"
}/*EDITMODE-END*/;

function applyVars(palette, typeset, accent) {
  const root = document.documentElement;
  const P = PALETTES[palette] || PALETTES.paper;
  const T = TYPESETS[typeset] || TYPESETS.editorial;
  Object.entries(P).forEach(([k, v]) => { if (k.startsWith("--")) root.style.setProperty(k, v); });
  Object.entries(T).forEach(([k, v]) => { if (k.startsWith("--")) root.style.setProperty(k, v); });
  if (accent) root.style.setProperty("--accent", accent);
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  React.useEffect(() => {
    applyVars(t.palette, t.typeset, t.accent);
  }, [t.palette, t.typeset, t.accent]);

  return (
    <>
      <Header/>
      <Hero/>
      <Work/>
      <Projects/>
      <Reading/>
      <Writing/>
      <Contact/>

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette" />
        <TweakRadio
          label="Theme"
          value={t.palette}
          options={Object.keys(PALETTES)}
          onChange={(v) => setTweak("palette", v)}
        />
        <TweakColor
          label="Accent"
          value={t.accent}
          options={["#c2533a", "#e07a5f", "#8a2727", "#2e6f6a", "#3a4d8a", "#8d6e30"]}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakSection label="Typography" />
        <TweakRadio
          label="Voice"
          value={t.typeset}
          options={Object.keys(TYPESETS)}
          onChange={(v) => setTweak("typeset", v)}
        />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
