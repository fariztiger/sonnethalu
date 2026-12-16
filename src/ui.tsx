import type { CSSProperties, ReactNode } from "react";
import { cn } from "./utils/cn";
import type { Reality } from "./types";
import { REALITY_META } from "./data/features";
import { useCountUp } from "./lib";

export const hsl = (h: number, s = 90, l = 62, a = 1) => `hsl(${h} ${s}% ${l}% / ${a})`;

export function RealityBadge({ reality, className, compact }: { reality: Reality; className?: string; compact?: boolean }) {
  const m = REALITY_META[reality];
  return (
    <span
      className={cn("inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium", className)}
      style={{ borderColor: hsl(m.hue, 80, 55, 0.4), background: hsl(m.hue, 80, 55, 0.12), color: hsl(m.hue, 90, 75) }}
    >
      <span>{m.emoji}</span>
      {!compact && m.label}
    </span>
  );
}

export function Panel({
  title,
  icon,
  right,
  children,
  className,
  hue,
  delay = 0,
}: {
  title?: ReactNode;
  icon?: ReactNode;
  right?: ReactNode;
  children?: ReactNode;
  className?: string;
  hue?: number;
  delay?: number;
}) {
  const style: CSSProperties = { animationDelay: `${delay}ms` };
  if (hue !== undefined) style.boxShadow = `0 10px 50px -20px ${hsl(hue, 90, 55, 0.5)}, inset 0 1px 0 rgba(255,255,255,0.06)`;
  return (
    <section className={cn("glass animate-rise relative rounded-2xl p-4", className)} style={style}>
      {(title || right) && (
        <header className="mb-3 flex items-center justify-between gap-3">
          <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-white/90">
            {icon && <span className="text-base">{icon}</span>}
            {title}
          </h3>
          {right}
        </header>
      )}
      {children}
    </section>
  );
}

export function PageHeader({
  emoji,
  title,
  subtitle,
  reality,
  children,
}: {
  emoji: string;
  title: string;
  subtitle: string;
  reality?: Reality;
  children?: ReactNode;
}) {
  return (
    <div className="animate-rise mb-6 flex flex-wrap items-start justify-between gap-4">
      <div className="flex items-start gap-4">
        <div className="animate-floaty flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-3xl shadow-lg">
          {emoji}
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">{title}</h1>
            {reality && <RealityBadge reality={reality} />}
          </div>
          <p className="mt-1 max-w-2xl text-sm text-white/60">{subtitle}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

export function Stat({
  label,
  value,
  format,
  sub,
  hue = 200,
  icon,
}: {
  label: string;
  value: number;
  format?: (n: number) => string;
  sub?: ReactNode;
  hue?: number;
  icon?: ReactNode;
}) {
  const v = useCountUp(value);
  return (
    <div className="glass animate-rise relative overflow-hidden rounded-2xl p-4">
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl" style={{ background: hsl(hue, 90, 55, 0.3) }} />
      <div className="relative flex items-center justify-between text-xs uppercase tracking-widest text-white/50">
        {label}
        <span className="text-base">{icon}</span>
      </div>
      <div className="relative mt-2 text-3xl font-bold tabular-nums text-white">{format ? format(v) : Math.round(v)}</div>
      {sub && <div className="relative mt-1 text-xs text-white/55">{sub}</div>}
    </div>
  );
}

export function Sparkline({
  data,
  hue = 200,
  height = 40,
  width = 160,
  fill = true,
}: {
  data: number[];
  hue?: number;
  height?: number;
  width?: number;
  fill?: boolean;
}) {
  if (data.length < 2) return null;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((d, i) => [(i / (data.length - 1)) * width, height - 3 - ((d - min) / span) * (height - 6)]);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
  const gid = `sg${hue}${data.length}${Math.round(data[0])}`;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full" style={{ height }} preserveAspectRatio="none">
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={hsl(hue, 90, 60, 0.45)} />
          <stop offset="1" stopColor={hsl(hue, 90, 60, 0)} />
        </linearGradient>
      </defs>
      {fill && <path d={`${line} L${width},${height} L0,${height} Z`} fill={`url(#${gid})`} />}
      <path d={line} fill="none" stroke={hsl(hue, 90, 65)} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Meter({ value, hue = 160, label, className }: { value: number; hue?: number; label?: ReactNode; className?: string }) {
  return (
    <div className={className}>
      {label && (
        <div className="mb-1 flex justify-between text-[11px] text-white/55">
          <span>{label}</span>
          <span className="tabular-nums">{Math.round(value)}%</span>
        </div>
      )}
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${Math.max(0, Math.min(100, value))}%`, background: `linear-gradient(90deg, ${hsl(hue, 90, 55)}, ${hsl(hue + 40, 90, 65)})` }}
        />
      </div>
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled,
  className,
  hue,
  type = "button",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "danger";
  disabled?: boolean;
  className?: string;
  hue?: number;
  type?: "button" | "submit";
}) {
  const style: CSSProperties | undefined =
    variant === "primary" && hue !== undefined
      ? { background: `linear-gradient(135deg, ${hsl(hue, 85, 55)}, ${hsl(hue + 50, 85, 58)})` }
      : undefined;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition active:scale-95 disabled:cursor-not-allowed disabled:opacity-40",
        variant === "primary" && !hue && "bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30 hover:brightness-110",
        variant === "primary" && hue !== undefined && "text-white shadow-lg hover:brightness-110",
        variant === "ghost" && "border border-white/12 bg-white/5 text-white/85 hover:bg-white/10",
        variant === "danger" && "border border-rose-400/40 bg-rose-500/15 text-rose-200 hover:bg-rose-500/25",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function Pill({ children, hue = 220, className }: { children: ReactNode; hue?: number; className?: string }) {
  return (
    <span
      className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px]", className)}
      style={{ borderColor: hsl(hue, 70, 60, 0.35), background: hsl(hue, 70, 60, 0.12), color: hsl(hue, 90, 80) }}
    >
      {children}
    </span>
  );
}

export function Typing() {
  return (
    <span className="dots text-white/60">
      <span />
      <span />
      <span />
    </span>
  );
}

export function Ring({ value, size = 96, hue = 160, label, sub }: { value: number; size?: number; hue?: number; label?: ReactNode; sub?: ReactNode }) {
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth={8} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={hsl(hue, 90, 62)}
          strokeWidth={8}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * Math.max(0, Math.min(100, value))) / 100}
          style={{ transition: "stroke-dashoffset 1s ease, stroke 1s ease", filter: `drop-shadow(0 0 6px ${hsl(hue, 90, 60, 0.7)})` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-xl font-bold tabular-nums">{label ?? Math.round(value)}</div>
        {sub && <div className="text-[10px] uppercase tracking-widest text-white/50">{sub}</div>}
      </div>
    </div>
  );
}
