import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, CalendarClock, CircleUserRound, Layers, Sparkles, X } from "lucide-react";
import ProjectArt from "./ProjectArt.jsx";
import { StarMark } from "./ui.jsx";

export default function ProjectModal({ project, onClose, onNext, onContact }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const meta = [
    { label: "Client", value: project.client, icon: CircleUserRound },
    { label: "My role", value: project.role, icon: Layers },
    { label: "Timeline", value: project.duration, icon: CalendarClock },
    { label: "Year", value: project.year, icon: Sparkles },
  ];

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-[#12001B]/70 backdrop-blur-sm sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <button type="button" className="absolute inset-0 cursor-default" onClick={onClose} aria-label="Close case study" tabIndex={-1} />
      <div className="card page-in relative z-10 max-h-[92vh] w-full max-w-[880px] overflow-y-auto !rounded-t-[5px] shadow-2xl sm:!rounded-[5px]">
        <div className="relative h-[210px] overflow-hidden sm:h-[248px]">
          <ProjectArt type={project.art} title={project.title} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12001B]/55 via-transparent to-transparent" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-[5px] border border-white/25 bg-[#12001B]/55 text-white backdrop-blur transition-colors hover:bg-[#FFD36A] hover:text-[#24002F]"
            aria-label="Close case study"
          >
            <X size={16} />
          </button>
          <div className="absolute bottom-3 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2">
            <span className="pill bg-white/15 text-white backdrop-blur">{project.category}</span>
            <span className="pill bg-[#FFD36A] text-[#24002F]">{project.year}</span>
          </div>
        </div>

        <div className="p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow text-[var(--primary)]">Case study · {project.client}</p>
              <h2 id="case-study-title" className="mt-1 font-display text-[clamp(2rem,4vw,2.8rem)] leading-none">
                {project.title}
                <span className="serif-accent text-[var(--primary)]">.</span>
              </h2>
              <p className="mt-1.5 max-w-xl text-[13px] font-semibold text-[var(--text-secondary)]">{project.subtitle}</p>
            </div>
            <StarMark size={28} className="hidden text-[var(--gold-accent)] sm:block" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-2.5">
                <p className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
                  <item.icon size={9} /> {item.label}
                </p>
                <p className="mt-1 text-[10.5px] font-bold leading-snug text-[var(--text)]">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">{project.description}</p>

              <div className="mt-5 space-y-4">
                {[
                  { label: "The challenge", text: project.challenge },
                  { label: "The approach", text: project.approach },
                  { label: "The outcome", text: project.outcome },
                ].map((section, index) => (
                  <div key={section.label} className="relative pl-4">
                    <span className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-[50px] bg-[var(--gold-accent)]" />
                    {index < 2 && <span className="absolute bottom-0 left-[2.5px] top-4 w-px bg-[var(--border)]" />}
                    <p className="eyebrow text-[9px] text-[var(--text-secondary)]">{section.label}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{section.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-5">
              <div className="dark-surface rounded-[5px] p-4">
                <p className="eyebrow text-[9px] text-[#FFD36A]">The impact</p>
                <div className="mt-3 space-y-3">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="flex items-end justify-between gap-2 border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
                      <span className="max-w-[110px] text-[10px] font-semibold leading-snug text-white/60">{metric.label}</span>
                      <span className="font-display text-[24px] leading-none text-white">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-3">
                <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">What I touched</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-[var(--border)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-[19px] leading-tight">Building something in this space?</p>
              <p className="text-[11px] text-[var(--text-secondary)]">I'd love to hear the messy version of the idea.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNext(project);
                }}
                className="btn btn-outline btn-sm"
              >
                Next project <ArrowRight size={13} />
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContact();
                }}
                className="btn btn-primary btn-sm"
              >
                Start a project <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
