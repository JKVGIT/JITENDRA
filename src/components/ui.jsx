import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  AtSign,
  BriefcaseBusiness,
  Code2,
  Globe,
  PenTool,
  Sparkles,
  Star,
} from "lucide-react";
import { socials } from "../data/portfolio.js";

export function StarMark({ className = "", size = 18, filled = true }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.6"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 1.5c.5 4.9 5.6 9.9 10.5 10.5-4.9.5-10 5.6-10.5 10.5-.5-4.9-5.6-10-10.5-10.5C6.4 11.4 11.5 6.4 12 1.5Z" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5" aria-label="JITENDRA VERMA — home">
  <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[5px] bg-black">
    <img
      src="/src/assets/jkverma.png"
      alt="Jitendra Verma Logo"
      className="h-full w-full object-cover"
    />
  </span>

  {!compact && (
    <span
      className={`font-display text-[22px] leading-none tracking-tight ${
        light ? "text-white" : "text-[var(--text)]"
      }`}
    >
      Jitendra<span className="text-[var(--gold-accent)]">.</span>
    </span>
  )}
</span>
  );
}

export function AvailabilityPill({ light = false, label = "Available for select work" }) {
  return (
    <span
      className={`pill ${
        light
          ? "border-white/20 bg-white/10 text-white"
          : "border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)]"
      }`}
    >
      <span className="pulse-dot h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" />
      {label}
    </span>
  );
}

export function SectionHeading({ eyebrow, title, accent, description, action, className = "" }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-2.5">
          <span className="h-[2px] w-5 bg-[var(--gold-accent)]" />
          <span className="eyebrow text-[var(--text-secondary)]">{eyebrow}</span>
        </div>
        <h2 className="font-display text-[clamp(1.7rem,2.6vw,2.5rem)] leading-[1.05] tracking-[-0.03em]">
          {title}{" "}
          {accent && <span className="serif-accent text-[var(--primary)]">{accent}</span>}
        </h2>
        {description && (
          <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function ProgressBar({ value = 80, delay = 0, className = "" }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const timeout = setTimeout(() => setWidth(value), 180 + delay);
    return () => clearTimeout(timeout);
  }, [value, delay]);
  return (
    <div className={`bar-track ${className}`} aria-hidden="true">
      <div className="bar-fill" style={{ width: `${width}%` }} />
    </div>
  );
}

export function StarBadge({ label = "Open to new work", className = "" }) {
  return (
    <div className={`h-[112px] w-[112px] ${className}`}>
      <div className="relative grid h-full w-full place-items-center overflow-hidden rounded-[50px] border border-[#f2c14f] bg-[var(--gold-accent)] text-[var(--deep-purple)] shadow-[0_18px_34px_-20px_rgba(36,0,47,.65)]">
        <svg viewBox="0 0 112 112" className="absolute inset-0 h-full w-full spin-slow" aria-hidden="true">
          <defs>
            <path id="sealCircle" d="M56,56 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
          </defs>
          <text fontSize="8.2" fontWeight="800" letterSpacing="2.4" fill="#24002F">
            <textPath href="#sealCircle">{label.toUpperCase()} · PORTFOLIO 2026 · </textPath>
          </text>
        </svg>
        <StarMark size={26} />
      </div>
    </div>
  );
}

export function SocialLinks({ light = false, compact = false }) {
  const iconFor = (name) => {
    if (name === "linkedin") return BriefcaseBusiness;
    if (name === "github") return Code2;
    if (name === "behance") return PenTool;
    if (name === "dribbble") return Globe;
    return AtSign;
  };
  return (
    <div className="flex flex-wrap gap-2">
      {socials.map((social) => {
        const SocialIcon = iconFor(social.icon);
        return (
          <a
            key={social.label}
            href={social.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`${social.label} — ${social.handle}`}
            className={`group inline-flex items-center gap-2 rounded-[5px] border px-3 py-2 text-[11px] font-bold transition-colors ${
              light
                ? "border-white/15 bg-white/5 text-white/80 hover:border-[var(--gold-accent)] hover:text-[var(--gold-accent)]"
                : "border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
            }`}
          >
            <SocialIcon size={13} strokeWidth={1.9} />
            {!compact && <span>{social.label}</span>}
          </a>
        );
      })}
    </div>
  );
}

export function Avatar({ initials, tone = "lavender", size = 34, className = "" }) {
  const tones = {
    gold: "bg-[linear-gradient(135deg,#FFD36A,#FFE6A3)] text-[#24002F]",
    lavender: "bg-[linear-gradient(135deg,#C9A0FF,#EBD9FF)] text-[#24002F]",
    dark: "bg-[linear-gradient(135deg,#24002F,#6A0DAD)] text-white",
    purple: "bg-[linear-gradient(135deg,#6A0DAD,#C9A0FF)] text-white",
  };
  return (
    <span
      className={`inline-grid shrink-0 place-items-center rounded-[50px] border border-white/40 font-extrabold tracking-wide ${tones[tone] || tones.lavender} ${className}`}
      style={{ width: size, height: size, fontSize: Math.max(9, size * 0.3) }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}

export function AvatarStack({ people = ["NR", "SK", "MF"], size = 28 }) {
  const tones = ["gold", "lavender", "dark", "purple"];
  return (
    <div className="flex -space-x-2.5">
      {people.map((person, index) => (
        <Avatar
          key={person + index}
          initials={person}
          tone={tones[index % tones.length]}
          size={size}
          className="ring-2 ring-[var(--card)]"
        />
      ))}
    </div>
  );
}

export function MiniLink({ children, onClick, light = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-1.5 text-[11.5px] font-extrabold tracking-[0.02em] transition-colors ${
        light ? "text-white/85 hover:text-[var(--gold-accent)]" : "text-[var(--primary)] hover:text-[var(--text)]"
      }`}
    >
      {children}
      <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </button>
  );
}

export function FeatureChip({ icon: Icon = Sparkles, children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[50px] border px-2.5 py-1 text-[10px] font-bold ${
        light
          ? "border-white/15 bg-white/5 text-white/75"
          : "border-[var(--border)] bg-[var(--card-soft)] text-[var(--text-secondary)]"
      }`}
    >
      <Icon size={11} />
      {children}
    </span>
  );
}

export function Rating() {
  return (
    <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, index) => (
        <Star key={index} size={12} className="fill-[var(--gold-accent)] text-[var(--gold-accent)]" />
      ))}
    </div>
  );
}
