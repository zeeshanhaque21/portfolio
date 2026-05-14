type MarkProps = { size?: number; color?: string; tint?: string };

export function ProjectMark({ mark, size = 64 }: { mark: string; size?: number }) {
  const c = "currentColor";
  switch (mark) {
    case "attn":
      return <MarkAttn size={size} color={c} />;
    case "pose":
      return <MarkPose size={size} color={c} />;
    case "stack":
      return <MarkStack size={size} color={c} />;
    case "seams":
      return <MarkSeams size={size} color={c} />;
    case "points":
      return <MarkPoints size={size} color={c} />;
    case "polygon":
    default:
      return <MarkPolygon size={size} color={c} />;
  }
}

function MarkAttn({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  const polylines = Array.from({ length: 7 }, (_, i) => {
    const y = 18 + i * 9;
    const amp = 5 + (i % 3) * 2;
    const ph = i * 0.6;
    const pts = Array.from({ length: 20 }, (_, j) => {
      const x = 10 + j * 4;
      const yy = y + Math.sin(j * 0.6 + ph) * amp * (1 - i / 14);
      return `${x},${yy}`;
    }).join(" ");
    return (
      <polyline
        key={i}
        points={pts}
        stroke={color}
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.35 + i * 0.08}
      />
    );
  });
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      {polylines}
      <line x1="10" y1="80" x2="86" y2="80" stroke={color} strokeWidth="1" />
      <line x1="10" y1="80" x2="10" y2="14" stroke={color} strokeWidth="1" />
    </svg>
  );
}

function MarkPose({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  const joints: [number, number][] = [
    [48, 22],
    [48, 40],
    [34, 56],
    [62, 56],
    [42, 62],
    [54, 62],
    [38, 80],
    [58, 80],
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      <g stroke={color} strokeWidth="1.25" strokeLinecap="round">
        <line x1="48" y1="22" x2="48" y2="40" />
        <line x1="48" y1="40" x2="34" y2="56" />
        <line x1="48" y1="40" x2="62" y2="56" />
        <line x1="48" y1="40" x2="42" y2="62" />
        <line x1="48" y1="40" x2="54" y2="62" />
        <line x1="42" y1="62" x2="38" y2="80" />
        <line x1="54" y1="62" x2="58" y2="80" />
      </g>
      <circle cx="48" cy="18" r="5" stroke={color} strokeWidth="1.25" fill="none" />
      {joints.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.6" fill={color} />
      ))}
      <rect x="20" y="10" width="56" height="78" stroke={color} strokeWidth="0.75" strokeDasharray="2 3" fill="none" />
    </svg>
  );
}

function MarkStack({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  const widths = [40, 55, 28, 60, 46, 38];
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${10 + i * 2} ${18 + i * 9})`}>
          <rect width="60" height="6" stroke={color} strokeWidth="1" fill="none" />
          <rect x="0" y="0" width={widths[i]} height="6" fill={color} opacity={0.15 + i * 0.06} />
        </g>
      ))}
      <path d="M82 30 L82 78 L70 78" stroke={color} strokeWidth="1" fill="none" />
      <circle cx="82" cy="30" r="2" fill={color} />
    </svg>
  );
}

function MarkSeams({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  const lines = [20, 30, 40, 50, 60, 70].map((x0, i) => {
    const pts = Array.from({ length: 12 }, (_, j) => {
      const y = 16 + j * 5.5;
      const x = x0 + Math.sin(j * 0.9 + i) * 3;
      return `${x},${y}`;
    }).join(" ");
    return <polyline key={i} points={pts} stroke={color} strokeWidth="0.75" opacity="0.55" fill="none" />;
  });
  const hi = Array.from({ length: 12 }, (_, j) => `${45 + Math.sin(j * 0.8) * 4},${16 + j * 5.5}`).join(" ");
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      <rect x="14" y="14" width="68" height="68" stroke={color} strokeWidth="1" fill="none" />
      {lines}
      <polyline points={hi} stroke={color} strokeWidth="1.75" fill="none" />
    </svg>
  );
}

function rng(n: number) {
  return ((n * 9301 + 49297) % 233280) / 233280;
}

function MarkPoints({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  const pts = Array.from({ length: 36 }, (_, i) => [12 + rng(i) * 72, 12 + rng(i + 99) * 72] as [number, number]);
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <line x1={x - 3} y1={y} x2={x + 3} y2={y} stroke={color} strokeWidth="0.75" />
          <line x1={x} y1={y - 3} x2={x} y2={y + 3} stroke={color} strokeWidth="0.75" />
        </g>
      ))}
      <polyline
        points={pts
          .slice(0, 6)
          .map(([x, y]) => `${x},${y}`)
          .join(" ")}
        stroke={color}
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
    </svg>
  );
}

function MarkPolygon({ size = 96, color = "currentColor", tint = "transparent" }: MarkProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 96 96" fill="none" aria-hidden>
      <rect width="96" height="96" fill={tint} />
      <g stroke={color} strokeWidth="0.9" fill="none">
        <polygon points="48,12 80,30 80,66 48,84 16,66 16,30" />
        <polygon points="48,12 80,66 16,66" />
        <polygon points="48,84 80,30 16,30" />
        <line x1="48" y1="12" x2="48" y2="84" />
        <line x1="16" y1="30" x2="80" y2="66" />
        <line x1="80" y1="30" x2="16" y2="66" />
      </g>
      <circle cx="48" cy="48" r="2.5" fill={color} />
    </svg>
  );
}
