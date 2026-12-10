import { cn } from "@/lib/utils";

export const btnPrimary =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full bg-berdua-rose px-5 text-sm font-semibold text-white transition-[background-color,transform] duration-200 hover:bg-[#7a3e42] active:scale-[0.98] disabled:opacity-50";
export const btnGhost =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full border border-berdua-line bg-white px-5 text-sm font-semibold text-berdua-ink transition-[background-color,transform] duration-200 hover:bg-berdua-soft active:scale-[0.98]";

export const Card = ({ className, ...p }) => (
  <div
    className={cn("rounded-[20px] border border-berdua-line/70 bg-white p-4 shadow-[0_2px_14px_rgba(43,33,30,0.04)]", className)}
    {...p}
  />
);

export const Eyebrow = ({ className, children }) => (
  <p className={cn("text-[11px] font-semibold uppercase tracking-[0.16em]", className)}>{children}</p>
);

export const SectionTitle = ({ title, right, testid }) => (
  <div className="flex items-baseline justify-between px-1" data-testid={testid}>
    <h2 className="font-display text-[21px] font-semibold text-berdua-ink">{title}</h2>
    {right && <span className="text-xs font-medium text-berdua-sub">{right}</span>}
  </div>
);

export const ProgressBar = ({ value, color = "#8C4A4D", track = "#F1E7E0", className }) => (
  <div className={cn("h-1.5 w-full overflow-hidden rounded-full", className)} style={{ background: track }}>
    <div
      className="h-full rounded-full transition-[width] duration-700 ease-out"
      style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: color }}
    />
  </div>
);

export const Segmented = ({ options, value, onChange, testid, dark }) => (
  <div className={cn("grid gap-1 rounded-2xl p-1", dark ? "bg-black/20" : "bg-berdua-soft")} style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }} data-testid={testid}>
    {options.map((o) => (
      <button
        key={o.value}
        type="button"
        data-testid={`${testid}-${o.value}`}
        onClick={() => onChange(o.value)}
        className={cn(
          "h-10 rounded-xl text-sm font-semibold transition-[background-color,color] duration-200",
          value === o.value ? "bg-berdua-espresso text-white shadow-sm" : "text-berdua-sub hover:text-berdua-ink",
        )}
      >
        {o.label}
      </button>
    ))}
  </div>
);

export const Ring = ({ value, size = 112, stroke = 10, color = "#C9A55C", track = "rgba(255,255,255,0.12)", children }) => {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke={track} strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c * (1 - Math.min(100, value) / 100)} className="transition-[stroke-dashoffset] duration-700" />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">{children}</div>
    </div>
  );
};
