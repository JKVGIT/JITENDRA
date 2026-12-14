import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  Check,
  Download,
  GraduationCap,
  MapPin,
  Sparkles,
  Star,
  Trophy,
} from "lucide-react";
import { awards, education, experience, profile, stats } from "../data/portfolio.js";
import { SectionHeading, StarMark, AvailabilityPill } from "../components/ui.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const awardIcons = { award: Trophy, globe: Star, sparkles: Sparkles, star: Star };

export default function Journey({ navigate, onCv }) {
  const { t, isHindi } = useLanguage();
  const roleTitles = isHindi
    ? ["को-फ़ाउंडर और CDXO", "क्रिएटिव डायरेक्टर", "सीनियर UI/UX और ब्रांड डिज़ाइनर", "मोशन डिज़ाइनर और वीडियो एडिटर"]
    : null;
  return (
    <div className="page-in space-y-4 sm:space-y-5">
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="card relative overflow-hidden p-5 sm:p-7 lg:col-span-7">
          <div className="pointer-events-none absolute -right-12 -top-16 h-44 w-44 rounded-[50px] border border-[var(--secondary)]/30" />
          <StarMark size={100} className="pointer-events-none absolute -bottom-5 right-3 text-[var(--secondary)]/20" />
          <div className="relative">
            <div className="flex flex-wrap items-center gap-2">
              <AvailabilityPill label={t("common.openProjects")} />
              <span className="pill pill-dark">
                <MapPin size={10} /> Mumbai · remote friendly
              </span>
            </div>
            <p className="eyebrow mt-5 text-[var(--text-secondary)]">{t("journey.eyebrow")}</p>
            <h1 className="display-page mt-2 max-w-[590px]">
              {t("journey.headlineA")}
              <br />
              {t("journey.headlineB")}{" "}
              <span className="serif-accent text-[var(--primary)]">{t("journey.headlineAccent")}</span>
            </h1>
            <p className="mt-3.5 max-w-[530px] text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {t("journey.desc")}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button type="button" onClick={onCv} className="btn btn-primary">
                {t("journey.cv")} <Download size={14} />
              </button>
              <button type="button" onClick={() => navigate("work")} className="btn btn-outline">
                {t("journey.proof")} <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>

        <div className="dark-surface relative flex flex-col overflow-hidden rounded-[5px] p-5 lg:col-span-5">
          <StarMark size={110} className="pointer-events-none absolute -bottom-6 -right-5 text-white/[.05]" />
          <div className="flex items-center justify-between gap-2">
            <p className="eyebrow text-[9px] text-white/45">{t("journey.career")}</p>
            <StarMark size={14} className="text-[#FFD36A]" />
          </div>
          <div className="mt-3 space-y-2">
            {experience.map((role, index) => (
              <div key={role.title} className="flex items-center gap-2.5 rounded-[5px] border border-white/10 bg-white/[.04] p-2.5">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-white/10 bg-white/[.07] text-[#FFD36A]">
                  {index === 0 ? <Sparkles size={12} /> : <BriefcaseBusiness size={12} />}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[10.5px] font-extrabold leading-tight text-white">{roleTitles ? roleTitles[index] : role.title}</p>
                  <p className="truncate text-[8.5px] text-white/40">{role.company}</p>
                </div>
                <span className="shrink-0 rounded-[50px] bg-white/[.07] px-1.5 py-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.06em] text-white/45">
                  {role.period.split(" — ")[0]}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-auto grid grid-cols-3 gap-2 border-t border-white/10 pt-3.5">
            {stats.slice(0, 3).map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-[23px] leading-none text-white">
                  {stat.value}
                  <span className="text-[12px] text-[#FFD36A]">{stat.suffix}</span>
                </p>
                <p className="mt-1 text-[7.5px] font-bold uppercase leading-tight tracking-[0.07em] text-white/40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <SectionHeading
          eyebrow={t("journey.experience")}
          title={t("journey.timelineTitle")}
          accent={t("journey.timelineAccent")}
          description={t("journey.timelineDesc")}
          action={
            <span className="hidden items-center gap-1.5 rounded-[50px] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5 text-[9px] font-extrabold text-[var(--text-secondary)] sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> {t("journey.independent")}
            </span>
          }
        />
        <div className="card mt-3.5 overflow-hidden">
          {experience.map((role, index) => (
            <article
              key={role.title}
              className={`group relative grid gap-3 p-4 transition-colors hover:bg-[var(--card-soft)] sm:p-5 lg:grid-cols-12 ${
                index !== experience.length - 1 ? "border-b border-[var(--border)]" : ""
              }`}
            >
              <div className="flex items-center gap-2 lg:col-span-2 lg:block">
                <div className="flex items-center gap-2">
                  <span
                    className={`grid h-7 w-7 shrink-0 place-items-center rounded-[50px] text-[9px] font-extrabold ${
                      role.current ? "bg-[var(--gold-accent)] text-[var(--deep-purple)]" : "border border-[var(--border)] bg-[var(--card-soft)] text-[var(--primary)]"
                    }`}
                  >
                    {String(experience.length - index).padStart(2, "0")}
                  </span>
                  <p className="text-[10px] font-extrabold uppercase tracking-[0.04em] text-[var(--text)]">{role.period}</p>
                </div>
                <span className="mt-1.5 inline-flex rounded-[50px] border border-[var(--border)] bg-[var(--card-soft)] px-2 py-0.5 text-[8px] font-bold uppercase tracking-[0.07em] text-[var(--muted)] lg:mt-2">
                  {role.type}
                </span>
              </div>

              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-[clamp(1.2rem,1.8vw,1.5rem)] leading-none">{roleTitles ? roleTitles[index] : role.title}</h3>
                  {role.current && <span className="pill pill-green !text-[8px]">Current</span>}
                </div>
                <p className="mt-1 text-[10.5px] font-extrabold text-[var(--primary)]">
                  {role.company} <span className="font-semibold text-[var(--muted)]">· {role.location}</span>
                </p>
                <p className="mt-1.5 max-w-[540px] text-[11px] leading-relaxed text-[var(--text-secondary)]">{role.summary}</p>
                <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1">
                  {role.highlights.map((highlight) => (
                    <span key={highlight} className="inline-flex items-center gap-1 text-[9px] font-semibold text-[var(--text-secondary)]">
                      <Check size={9} className="shrink-0 text-[var(--primary)]" /> {highlight}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-start justify-end lg:col-span-3">
                <span className="grid h-8 w-8 place-items-center rounded-[5px] border border-[var(--border)] bg-[var(--card)] text-[var(--muted)] transition-colors group-hover:border-[var(--primary)] group-hover:text-[var(--primary)]">
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-12">
        <div className="card p-5 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <GraduationCap size={15} className="text-[var(--primary)]" />
              <p className="eyebrow text-[var(--text-secondary)]">{t("journey.learning")}</p>
            </div>
            <span className="pill pill-dark !text-[8.5px]">Always a student</span>
          </div>
          <h2 className="mt-1.5 font-display text-[clamp(1.5rem,2.3vw,1.9rem)] leading-tight">
            {t("journey.education")} <span className="serif-accent text-[var(--primary)]">{t("journey.educationAccent")}</span>
          </h2>
          <div className="mt-3 space-y-2">
            {education.map((item) => (
              <div key={item.title} className="flex items-start justify-between gap-3 rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-3">
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold leading-tight">{item.title}</p>
                  <p className="mt-0.5 text-[9.5px] font-semibold text-[var(--primary)]">{item.company}</p>
                  <p className="mt-0.5 text-[8.5px] text-[var(--muted)]">{item.note}</p>
                </div>
                <span className="shrink-0 rounded-[50px] border border-[var(--border)] bg-[var(--card)] px-2 py-0.5 text-[8px] font-extrabold text-[var(--text-secondary)]">
                  {item.period}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-start gap-1.5 border-t border-[var(--border)] pt-2.5 text-[9px] leading-relaxed text-[var(--muted)]">
            <StarMark size={9} className="mt-0.5 shrink-0 text-[var(--gold-accent)]" />
            Also: 11 mentored creatives, a film-first reading list and a very patient guitar.
          </p>
        </div>

        <div className="dark-surface relative overflow-hidden rounded-[5px] p-5 lg:col-span-5">
          <StarMark size={100} className="pointer-events-none absolute -bottom-5 -right-4 text-white/[.05]" />
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Award size={15} className="text-[#FFD36A]" />
              <p className="eyebrow text-[9px] text-white/45">{t("journey.recognition")}</p>
            </div>
            <span className="pill border-[#FFD36A]/25 bg-[#FFD36A]/10 !text-[8.5px] text-[#FFD36A]">12 total</span>
          </div>
          <h2 className="mt-1.5 font-display text-[clamp(1.5rem,2.3vw,1.9rem)] leading-tight text-white">
            {t("journey.recognitionTitle")} <span className="serif-accent text-[#FFD36A]">{t("journey.recognitionAccent")}</span>
          </h2>
          <div className="mt-3 space-y-1.5">
            {awards.map((award) => {
              const Icon = awardIcons[award.icon] || Award;
              return (
                <div key={award.title} className="flex items-center gap-2.5 rounded-[5px] border border-white/10 bg-white/[.04] p-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-[#FFD36A]/20 bg-[#FFD36A]/10 text-[#FFD36A]">
                    <Icon size={12} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10px] font-extrabold leading-tight text-white">{award.title}</p>
                    <p className="truncate text-[8px] text-white/40">{award.org}</p>
                  </div>
                  <span className="shrink-0 text-[8.5px] font-extrabold text-white/40">{award.year}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
            <span className="text-[8.5px] font-bold text-white/35">Awards are nice. Repeat clients are nicer.</span>
            <span className="inline-flex items-center gap-1 text-[8.5px] font-extrabold uppercase tracking-[0.08em] text-[#FFD36A]">
              <Star size={9} /> 4.9 / 5
            </span>
          </div>
        </div>
      </section>

      <section className="gold-surface relative overflow-hidden rounded-[5px] p-5 sm:p-6">
        <StarMark size={140} className="pointer-events-none absolute -bottom-8 -right-5 text-[#24002F]/10" />
        <div className="relative grid items-center gap-4 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow text-[9px] text-[#24002F]/55">{t("journey.recruiter")}</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.7rem,3vw,2.5rem)] leading-[1.02] text-[#24002F]">
              {t("journey.onePager")} <span className="serif-accent text-[#6A0DAD]">{t("journey.onePagerAccent")}</span>
            </h2>
            <p className="mt-1.5 max-w-[520px] text-[10.5px] font-semibold leading-relaxed text-[#24002F]/65">
              {t("journey.cvDesc")}
            </p>
          </div>
          <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
            <button type="button" onClick={onCv} className="btn btn-primary btn-sm">
              {t("common.downloadCv")} <Download size={12} />
            </button>
            <a href={`mailto:${profile.email}?subject=CV%20request`} className="btn btn-outline btn-sm !border-[#24002F]/25 !text-[#24002F]">
              {t("journey.requestPdf")} <ArrowUpRight size={12} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
