import { useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, Layers, Sparkles, Star } from "lucide-react";
import { profile, projectFilters, projects, testimonials } from "../data/portfolio.js";
import { Avatar, SectionHeading, StarMark } from "../components/ui.jsx";
import ProjectArt from "../components/ProjectArt.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const layouts = {
  1: ["lg:col-span-12"],
  2: ["lg:col-span-7", "lg:col-span-5"],
  3: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4"],
  4: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-6", "lg:col-span-6"],
  6: ["lg:col-span-7", "lg:col-span-5", "lg:col-span-4", "lg:col-span-4", "lg:col-span-4", "lg:col-span-5"],
};

const spanFor = (count, index) => (layouts[count] || layouts[4])[index] || "lg:col-span-4";

const ctaSpanFor = (count) => {
  if (count === 3) return 8;
  if (count === 6) return 7;
  return 12;
};

function ArchiveCard({ project, index, onOpen }) {
  const { t } = useLanguage();
  const featured = index === 0;
  return (
    <article
      className="card project-card group flex cursor-pointer flex-col"
      style={{ background: "var(--card)" }}
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onOpen(project);
        }
      }}
      aria-label={`Open ${project.title} case study`}
    >
      <div className={`relative overflow-hidden ${featured ? "h-[230px] sm:h-[290px]" : "h-[190px] sm:h-[220px]"}`}>
        <ProjectArt type={project.art} title={project.title} />
        <span className="project-arrow absolute right-3 top-3 z-10 grid h-8 w-8 rotate-45 place-items-center rounded-[5px] border border-white/30 bg-[#12001B]/35 text-white backdrop-blur">
          <ArrowUpRight size={14} />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[8.5px] font-extrabold uppercase tracking-[0.13em] text-[var(--muted)]">
              {project.client} · {project.year} · {project.duration}
            </p>
            <h3 className="mt-1 font-display text-[clamp(1.45rem,2.2vw,2rem)] leading-none">
              {project.title}
              <span className="serif-accent text-[var(--primary)]">.</span>
            </h3>
          </div>
          <span className="pill pill-lavender mt-1 hidden !px-2 !py-[3px] !text-[8px] sm:inline-flex">
            <Layers size={9} /> {t(`work.${project.category.toLowerCase()}`)}
          </span>
        </div>
        <p className="clamp-2 mt-1.5 max-w-[520px] text-[11.5px] leading-relaxed text-[var(--text-secondary)]">
          {project.subtitle}
        </p>

        <div className="mt-auto grid grid-cols-2 gap-2 pt-3.5">
          {project.metrics.slice(0, 2).map((metric) => (
            <div key={metric.label} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] px-2.5 py-1.5">
              <p className="font-display text-[17px] leading-none text-[var(--primary)]">{metric.value}</p>
              <p className="mt-0.5 truncate text-[8px] font-bold uppercase tracking-[0.06em] text-[var(--muted)]">{metric.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2.5">
          {project.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="tag !py-[3px] !text-[8.5px]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Work({ navigate, onOpenProject }) {
  const { t, isHindi } = useLanguage();
  const lang12 = isHindi ? "इंडस्ट्रीज़" : "Industries";
  const lang32 = isHindi ? "टीम पार्टनर" : "Team partners";
  const lang49 = isHindi ? "औसत खुशी" : "Avg. happiness";
  const [filter, setFilter] = useState("All");
  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((project) => project.category === filter)),
    [filter]
  );

  const ctaSpan = ctaSpanFor(visible.length);

  return (
    <div className="page-in space-y-4 sm:space-y-5">
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[5px] border border-[var(--border)] bg-[var(--card)] p-5 shadow-[var(--shadow)] sm:p-7 lg:col-span-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-[50px] border border-[var(--secondary)]/30" />
          <StarMark size={90} className="pointer-events-none absolute bottom-3 right-4 text-[var(--secondary)]/20" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <span className="pill pill-gold">
                <Sparkles size={10} /> 2024 — 2026
              </span>
              <span className="pill pill-dark">6 selected case studies</span>
            </div>
            <h1 className="display-page mt-4 max-w-[630px]">
              Work that earns
              <br />
              its <span className="serif-accent text-[var(--primary)]">place.</span>
            </h1>
            <p className="mt-3 max-w-[520px] text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {t("work.desc")}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {profile.availabilityDetail && (
                <span className="pill pill-lavender">
                  <span className="h-1.5 w-1.5 rounded-[50px] bg-[var(--primary)]" />
                  {t("availability.detail")}
                </span>
              )}
              <button type="button" onClick={() => navigate("contact")} className="btn btn-outline btn-sm">
                {t("work.ask")} <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>

        <div className="dark-surface relative overflow-hidden rounded-[5px] p-5 lg:col-span-4">
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-[50px] border border-white/10" />
          <div className="flex items-center justify-between gap-2">
            <p className="eyebrow text-[9px] text-white/45">The archive in numbers</p>
            <StarMark size={12} className="text-[#FFD36A]" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { value: "46", label: t("hero.launches") },
              { value: "12", label: lang12 },
              { value: "32", label: lang32 },
              { value: "4.9", label: lang49 },
            ].map((item) => (
              <div key={item.label} className="border-l border-white/15 pl-2.5">
                <p className="font-display text-[30px] leading-none text-white">{item.value}</p>
                <p className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.08em] text-white/40">{item.label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 border-t border-white/10 pt-3">
            <div className="flex items-center gap-2">
              <Avatar initials={testimonials[1].initials} tone="lavender" size={30} />
              <p className="text-[10px] font-semibold leading-snug text-white/55">
                “He asked the questions our brief didn&apos;t.”
                <span className="block text-[8px] text-white/35">Sana · Head of Product, Kite</span>
              </p>
            </div>
            <div className="mt-3 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={9} className="fill-[#FFD36A] text-[#FFD36A]" />
              ))}
              <span className="ml-1 text-[8.5px] font-bold uppercase tracking-[0.08em] text-white/45">Kind words</span>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={t("work.eyebrow")}
            title={t("work.title")}
            accent={t("work.titleAccent")}
            description={t("work.desc")}
          />
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
            {projectFilters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-[50px] border px-3 py-1.5 text-[10.5px] font-extrabold transition-colors ${
                  filter === item
                    ? "border-[var(--deep-purple)] bg-[var(--deep-purple)] text-white"
                    : "border-[var(--border)] bg-[var(--card)] text-[var(--text-secondary)] hover:border-[var(--primary)] hover:text-[var(--primary)]"
                }`}
              >
                {t(`work.${item === "All" ? "all" : item.toLowerCase()}`)}
                <span className={`ml-1.5 ${filter === item ? "text-[#FFD36A]" : "text-[var(--muted)]"}`}>
                  {item === "All" ? projects.length : projects.filter((project) => project.category === item).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div key={filter} className="page-in mt-3.5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          {visible.map((project, index) => (
            <div key={project.id} className={spanFor(visible.length, index)}>
              <ArchiveCard project={project} index={index} onOpen={onOpenProject} />
            </div>
          ))}

          <div className={`sm:col-span-2 ${ctaSpan === 7 ? "lg:col-span-7" : ctaSpan === 8 ? "lg:col-span-8" : "lg:col-span-12"}`}>
            <div
              className={`relative flex h-full min-h-[170px] flex-col justify-between overflow-hidden rounded-[5px] border border-dashed border-[var(--border-strong)] bg-[var(--card)] p-4 ${
                ctaSpan === 12 ? "sm:flex-row sm:items-center" : ""
              }`}
            >
              <StarMark size={64} className="pointer-events-none absolute -bottom-3 -right-2 text-[var(--secondary)]/30" />
              <div className="relative max-w-[380px]">
                <p className="eyebrow text-[9px] text-[var(--primary)]">Your project could be next</p>
                <p className="mt-1.5 font-display text-[clamp(1.35rem,2vw,1.8rem)] leading-tight">
                  Have a tricky brief that needs a{" "}
                  <span className="serif-accent text-[var(--primary)]">thoughtful second brain?</span>
                </p>
                <p className="mt-1 text-[10.5px] leading-relaxed text-[var(--text-secondary)]">
                  {t("work.ctaDesc")}
                </p>
              </div>
              <button type="button" onClick={() => navigate("contact")} className="btn btn-primary btn-sm relative mt-3 w-fit">
                {t("common.startProject")} <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-12">
        <div className="card relative overflow-hidden p-5 sm:p-6 lg:col-span-8">
          <StarMark size={60} className="pointer-events-none absolute right-4 top-4 text-[var(--secondary)]/35" />
          <p className="eyebrow text-[9px] text-[var(--text-secondary)]">{t("work.processEyebrow")}</p>
          <h2 className="mt-1.5 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight">
            {t("work.processTitle")} <span className="serif-accent text-[var(--primary)]">{t("work.processAccent")}</span>
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-4">
            {[
              { step: "01", title: "Listen", text: "Understand the people, the constraint and the real question." },
              { step: "02", title: "Shape", text: "Find the simplest path. Sketch, prototype, pressure-test." },
              { step: "03", title: "Make", text: "Polish the interface and build the thing in real code." },
              { step: "04", title: "Hand over", text: "Documented systems, a clean repo and a confident team." },
            ].map((item) => (
              <div key={item.step} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-2.5">
                <span className="font-display text-[19px] leading-none text-[var(--primary)]">{item.step}</span>
                <p className="mt-1.5 text-[10.5px] font-extrabold">{item.title}</p>
                <p className="mt-0.5 text-[9px] leading-relaxed text-[var(--text-secondary)]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="gold-surface relative flex flex-col justify-between overflow-hidden rounded-[5px] p-5 lg:col-span-4">
          <StarMark size={110} className="pointer-events-none absolute -bottom-8 -right-6 text-[#24002F]/10" />
          <div>
            <p className="eyebrow text-[9px] text-[#24002F]/55">{t("work.buildingEyebrow")}</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-[#24002F]">
              {t("work.buildingTitle")}
            </h2>
            <p className="mt-1.5 text-[10.5px] leading-relaxed text-[#24002F]/65">
              {t("work.buildingDesc")}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate("contact")}
            className="btn btn-primary btn-sm relative mt-4 w-fit"
          >
            {t("work.peek")} <ArrowUpRight size={13} />
          </button>
        </div>
      </section>
    </div>
  );
}
