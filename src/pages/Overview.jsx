import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarClock,
  Coffee,
  Download,
  Heart,
  Mail,
  Rocket,
  Sparkles,
  Star,
} from "lucide-react";
import {
  chartData,
  credibilityLogos,
  featuredServices,
  profile,
  projects,
  quickActions,
  skills,
  stats,
  testimonials,
  tools,
} from "../data/portfolio.js";
import {
  Avatar,
  AvatarStack,
  AvailabilityPill,
  FeatureChip,
  MiniLink,
  ProgressBar,
  Rating,
  SectionHeading,
  StarBadge,
  StarMark,
} from "../components/ui.jsx";
import ProjectArt from "../components/ProjectArt.jsx";
import MomentumChart from "../components/MomentumChart.jsx";
import portrait from "../assets/jitendra-off.png";
import { LocalClock } from "../components/Layout.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const statIcons = { sparkles: Sparkles, rocket: Rocket, heart: Heart, award: Award };

function Hero({ navigate }) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
      <section className="dark-surface relative order-2 flex min-h-[360px] flex-col overflow-hidden rounded-[5px] p-5 sm:p-7 lg:order-1 lg:col-span-7">
        <div className="pointer-events-none absolute inset-0 line-grid opacity-50" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-[290px] w-[290px] rounded-[50px] border border-white/10" />
        <div className="pointer-events-none absolute -right-10 -top-10 h-[180px] w-[180px] rounded-[50px] border border-[#FFD36A]/15" />
        <StarMark size={150} className="pointer-events-none absolute -bottom-12 -right-6 text-white/[.045]" />

        <div className="relative flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <StarMark size={13} className="text-[#FFD36A]" />
            <span className="eyebrow text-[9px] text-white/55">Portfolio 2026 · {t("common.mumbai")}</span>
          </div>
          <AvailabilityPill light label={t("common.availableShort")} />
        </div>

        <div className="relative mt-7 flex-1">
          <p className="mb-2.5 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.02em] text-white/55">
            {t("hero.greeting")}
            <span className="inline-flex items-center gap-1 rounded-[50px] border border-white/15 bg-white/5 px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#FFD36A]">
              <Star size={7} className="fill-current" /> {t("hero.badge")}
            </span>
          </p>
          <h1 className="display-hero max-w-[600px] text-white">
            {t("hero.headlineA")}{" "}
            <span className="serif-accent relative mt-1 block w-fit text-[#FFD36A]">
              {t("hero.headlineB")}
              <svg viewBox="0 0 200 12" className="absolute -bottom-2 left-0 w-full text-[#FFD36A]/45" aria-hidden="true">
                <path d="M2 8c40-6 92-7 196-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-4 max-w-[455px] text-[12.5px] leading-relaxed text-white/62">
            {t("hero.desc")}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {["hero.skill1", "hero.skill2", "hero.skill3", "hero.skill4"].map((skillKey) => (
              <span
                key={skillKey}
                className="inline-flex items-center gap-1 rounded-[50px] border border-white/12 bg-white/[.05] px-2 py-1 text-[8.5px] font-extrabold uppercase tracking-[0.06em] text-white/60"
              >
                <span className="h-1 w-1 rounded-[50px] bg-[#FFD36A]" /> {t(skillKey)}
              </span>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={() => navigate("work")} className="btn btn-gold">
              {t("common.exploreWork")} <ArrowUpRight size={14} />
            </button>
            <button type="button" onClick={() => navigate("contact")} className="btn btn-ghost-light">
              {t("common.talk")} <ArrowRight size={13} />
            </button>
          </div>
        </div>

        <div className="relative mt-6 flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-white/12 pt-4">
          {[
            { value: "08+", label: t("hero.years") },
            { value: "46", label: t("hero.launches") },
            { value: "98%", label: t("hero.happiness") },
          ].map((fact) => (
            <div key={fact.label}>
              <p className="font-display text-[22px] leading-none text-white">{fact.value}</p>
              <p className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-white/40">{fact.label}</p>
            </div>
          ))}
          <div className="ml-auto hidden items-center gap-1.5 rounded-[50px] border border-white/15 bg-white/5 px-2.5 py-1 sm:flex">
            <span className="h-1.5 w-1.5 rounded-[50px] bg-[#FFD36A] pulse-dot" />
            <span className="text-[9px] font-bold text-white/65">{t("hero.booking")}</span>
          </div>
        </div>
      </section>

      <aside className="relative order-1 lg:order-2 lg:col-span-5">
        <div className="card group relative h-full min-h-[330px] overflow-hidden sm:min-h-[480px] lg:min-h-[360px]">
          <img
            src={portrait}
            alt={`${profile.name}, Co-Founder and CDXO`}
            className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_24%] transition-transform duration-700 group-hover:scale-[1.03] sm:object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#24002F]/90 via-[#24002F]/10 to-transparent" />
          <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4">
            <span className="pill border-white/25 bg-white/15 text-white backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> In the studio
            </span>
            <span className="rounded-[5px] border border-white/20 bg-white/10 px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-white/75 backdrop-blur">
              {t("hero.est")}
            </span>
          </div>

          <div className="absolute inset-x-3 bottom-3">
            <div className="glass rounded-[5px] p-3.5 text-white">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-display text-[24px] leading-none">{profile.name}</p>
                  <p className="mt-1 text-[9.5px] font-bold uppercase tracking-[0.1em] text-white/55">
                    Co-Founder &amp; CDXO
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate("about")}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-[5px] bg-[#FFD36A] text-[#24002F] transition-transform hover:-translate-y-0.5"
                  aria-label="Read more about Jitendra"
                >
                  <ArrowUpRight size={16} />
                </button>
              </div>
              <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2">
                <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-white/55">
                  <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> Available for select projects
                </span>
                <LocalClock light />
              </div>
            </div>
          </div>
        </div>

        <StarBadge className="float-slow absolute -left-7 top-16 z-10 hidden !h-[100px] !w-[100px] lg:grid" label={t("common.available")} />
      </aside>
    </div>
  );
}

function StatsRow() {
  const { t } = useLanguage();
  const statKeys = ["years", "launches", "love", "awards"];
  const spans = ["lg:col-span-4", "lg:col-span-3", "lg:col-span-3", "lg:col-span-2"];
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-12">
      {stats.map((stat, index) => {
        const Icon = statIcons[stat.icon] || Sparkles;
        const isDark = stat.tone === "dark";
        const isGold = stat.tone === "gold";
        const surface = isDark ? "dark-surface" : isGold ? "gold-surface" : stat.tone === "lavender" ? "kpi-surface" : "card";
        return (
          <div key={stat.label} className={`${surface} relative overflow-hidden rounded-[5px] p-3.5 ${spans[index]}`}>
            {isDark && <StarMark size={84} className="pointer-events-none absolute -bottom-5 -right-4 text-white/[.06]" />}
            {isGold && <StarMark size={70} className="pointer-events-none absolute -bottom-4 -right-3 text-[#24002F]/10" />}
            <div className="relative flex items-start justify-between gap-2">
                <p
                  className={`text-[8.5px] font-extrabold uppercase leading-tight tracking-[0.12em] ${
                    isDark ? "text-white/50" : isGold ? "text-[#24002F]/55" : "text-[var(--muted)]"
                  }`}
                  style={isGold ? { color: "rgba(36,0,47,.58)" } : undefined}
                >
                  {t(`stats.${statKeys[index]}`)}
                </p>
              <span
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-[5px] border ${
                  isDark
                    ? "border-white/15 bg-white/10 text-[#FFD36A]"
                    : isGold
                    ? "border-[#24002F]/15 bg-white/30 text-[#24002F]"
                    : "border-[var(--border)] bg-white/60 text-[var(--primary)]"
                }`}
              >
                <Icon size={12} />
              </span>
            </div>
            <p
              className={`relative mt-2 font-display text-[clamp(1.8rem,2.4vw,2.4rem)] leading-none ${
                isDark ? "text-white" : isGold ? "text-[#24002F]" : "text-[var(--text)]"
              }`}
            >
              {stat.value}
              <span
                className={`text-[16px] ${
                  isDark ? "text-[#FFD36A]" : isGold ? "text-[#6A0DAD]" : "text-[var(--primary)]"
                }`}
              >
                {stat.suffix}
              </span>
            </p>
            <p
              className={`relative mt-1.5 text-[9.5px] font-semibold leading-tight ${
                isDark ? "text-white/45" : isGold ? "text-[#24002F]/65" : "text-[var(--text-secondary)]"
              }`}
            >
              {t(`stats.${statKeys[index]}Note`)}
            </p>
            <div className="relative mt-2.5">
              {index === 0 && (
                <div className="flex items-end gap-[3px]">
                  {[38, 52, 44, 64, 58, 78, 92].map((height, barIndex) => (
                    <span
                      key={barIndex}
                      className="flex-1 rounded-t-[2px] bg-[#24002F]/70"
                      style={{ height: `${height / 3}px`, opacity: 0.35 + barIndex * 0.08 }}
                    />
                  ))}
                </div>
              )}
              {index === 1 && (
                <div className="flex items-center gap-[3px]">
                  {Array.from({ length: 12 }).map((_, dot) => (
                    <span key={dot} className={`h-1.5 flex-1 rounded-[50px] ${dot < 8 ? "bg-[var(--primary)]" : "bg-[var(--border)]"}`} />
                  ))}
                </div>
              )}
              {index === 2 && (
                <div className="flex items-center justify-between gap-1">
                  <span className="inline-flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                    <span className="h-1.5 w-1.5 rounded-[50px] bg-[#3FA874]" /> {t("stats.partners")}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} size={7} className="fill-[var(--gold-accent)] text-[var(--gold-accent)]" />
                    ))}
                  </div>
                </div>
              )}
              {index === 3 && (
                <div className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#FFD36A]">
                  <Award size={10} /> {stat.meta}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CredibilityStrip() {
  const { t } = useLanguage();
  return (
    <div className="card flex items-center overflow-hidden">
      <div className="flex shrink-0 items-center gap-2 border-r border-[var(--border)] px-3 py-3 sm:px-4">
        <StarMark size={11} className="text-[var(--gold-accent)]" />
        <span className="whitespace-nowrap text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[var(--text-secondary)]">
          {t("overview.trusted")}
        </span>
      </div>
      <div className="marquee relative flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="marquee-track items-center gap-7 py-3">
          {[...credibilityLogos, ...credibilityLogos].map((logo, index) => (
            <span key={`${logo}-${index}`} className="inline-flex shrink-0 items-center gap-2.5">
              <span className="font-display text-[16px] text-[var(--text)] opacity-70">{logo}</span>
              <span className="h-1 w-1 rounded-[50px] bg-[var(--secondary)]" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen, tall = false }) {
  const { t } = useLanguage();
  return (
    <article
      className="card project-card group cursor-pointer"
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
      <div className={`relative overflow-hidden ${tall ? "h-[200px] sm:h-[230px]" : "h-[160px] sm:h-[190px]"}`}>
        <ProjectArt type={project.art} title={project.title} className="transition-transform duration-500" />
        <span className="project-arrow absolute right-3 top-3 z-10 grid h-8 w-8 rotate-45 place-items-center rounded-[5px] border border-white/30 bg-[#12001B]/35 text-white backdrop-blur transition-transform">
          <ArrowUpRight size={14} />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
            {project.client} · {project.year}
          </p>
          <span className="pill pill-lavender !px-2 !py-[2px] !text-[8px]">{t(`work.${project.category.toLowerCase()}`)}</span>
        </div>
        <h3 className="mt-1.5 font-display text-[clamp(1.25rem,1.8vw,1.65rem)] leading-none">
          {project.title}
          <span className="serif-accent text-[var(--primary)]">.</span>
        </h3>
        <p className="clamp-2 mt-1.5 text-[10.5px] leading-relaxed text-[var(--text-secondary)]">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-1.5 pt-2.5">
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="tag !py-[3px] !text-[9px]">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

function SkillCard() {
  const { t } = useLanguage();
  return (
    <div className="card flex h-full flex-col p-4 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <Sparkles size={12} className="text-[var(--primary)]" />
            <span className="eyebrow text-[var(--text-secondary)]">{t("skills.eyebrow")}</span>
          </div>
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight">
            {t("skills.title")} <span className="serif-accent text-[var(--primary)]">{t("skills.titleAccent")}</span>
          </h3>
        </div>
        <span className="pill pill-dark !text-[9px]">2026</span>
      </div>

      <div className="mt-4 space-y-3.5">
        {skills.map((skill, index) => (
          <div key={skill.name}>
            <div className="mb-1.5 flex items-end justify-between gap-2">
              <div>
                <p className="text-[11px] font-extrabold leading-tight">{skill.name}</p>
                <p className="text-[9px] text-[var(--muted)]">{skill.note}</p>
              </div>
              <span className="font-display text-[15px] leading-none text-[var(--primary)]">{skill.value}%</span>
            </div>
            <ProgressBar value={skill.value} delay={index * 90} />
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-[var(--border)] pt-3">
        <p className="mb-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">{t("skills.toolbox")}</p>
        <div className="flex flex-wrap gap-1.5">
          {tools.slice(0, 9).map((tool) => (
            <span key={tool} className="tag !text-[9px]">
              {tool}
            </span>
          ))}
          <span className="tag !border-[var(--primary)] !bg-[rgba(201,160,255,.18)] !text-[9px] !text-[var(--primary)]">{t("skills.more")}</span>
        </div>
      </div>

      <div className="mt-auto grid grid-cols-3 gap-1.5 pt-4">
        {featuredServices.map((service) => (
          <div key={service.title} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] px-2 py-2">
            <p className="text-[9px] font-extrabold leading-tight">{service.title}</p>
            <p className="mt-0.5 text-[8px] leading-snug text-[var(--muted)]">{service.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TestimonialCard() {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];
  return (
    <div className="card relative flex h-full flex-col overflow-hidden p-4 sm:p-5">
      <StarMark size={70} className="pointer-events-none absolute -right-3 -top-3 text-[var(--secondary)]/20" />
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-[5px] bg-[var(--gold-accent)] font-display text-[16px] leading-none text-[#24002F]">
            &ldquo;
          </span>
          <span className="eyebrow text-[var(--text-secondary)]">{t("words.eyebrow")}</span>
        </div>
        <Rating />
      </div>

      <blockquote className="relative mt-4 flex-1">
        <p className="font-display text-[clamp(1.25rem,2vw,1.7rem)] leading-[1.25] text-[var(--text)]">
          “{testimonial.quote}”
        </p>
      </blockquote>

      <div className="mt-4 grid grid-cols-3 gap-1.5">
        {[
          { value: index === 0 ? "6 wks" : index === 1 ? "3 yrs" : "4.9", label: index === 2 ? "studio rating" : index === 0 ? "idea → launch" : "working together" },
          { value: index === 0 ? "1 app" : index === 1 ? "2 systems" : "3 launches", label: "shipped with love" },
          { value: "100%", label: "would repeat" },
        ].map((item) => (
          <div key={item.label} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] px-2 py-1.5">
            <p className="font-display text-[17px] leading-none text-[var(--primary)]">{item.value}</p>
            <p className="mt-0.5 text-[7.5px] font-extrabold uppercase tracking-[0.05em] leading-tight text-[var(--muted)]">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
        <div className="flex items-center gap-2.5">
          <Avatar initials={testimonial.initials} tone={testimonial.tone} size={32} />
          <div>
            <p className="text-[11px] font-extrabold leading-tight">{testimonial.name}</p>
            <p className="text-[9px] text-[var(--muted)]">{testimonial.role}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {testimonials.map((_, dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setIndex(dot)}
              className={`h-1.5 rounded-[50px] transition-all ${
                index === dot ? "w-4 bg-[var(--primary)]" : "w-1.5 bg-[var(--border-strong)] hover:bg-[var(--secondary)]"
              }`}
              aria-label={`Show testimonial ${dot + 1}`}
              aria-pressed={index === dot}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function QuickActions({ navigate, onCv }) {
  const { t } = useLanguage();
  const runAction = (action) => {
    if (action.page) {
      navigate(action.page);
      return;
    }
    if (action.action === "cv") {
      onCv();
      return;
    }
    if (action.action === "call") {
      window.location.href = `mailto:${profile.email}?subject=20-min%20intro%20call%20with%20Jitendra&body=Hi%20Jitendra%2C%0A%0AI'd%20love%20to%20book%20a%20short%20intro%20call.%0A%0AWhat%20I'm%20building%3A%20`;
      return;
    }
    if (action.action === "email") {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const icons = { sparkles: Sparkles, download: Download, calendar: CalendarClock, mail: Mail };

  return (
    <div className="dark-surface relative flex h-full flex-col overflow-hidden rounded-[5px] p-4 sm:p-5">
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-[50px] border border-white/10" />
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <StarMark size={11} className="text-[#FFD36A]" />
            <span className="eyebrow text-[9px] text-white/45">{t("quick.eyebrow")}</span>
          </div>
          <h3 className="font-display text-[clamp(1.35rem,2vw,1.7rem)] leading-tight text-white">
            {t("quick.title")} <span className="serif-accent text-[#FFD36A]">{t("quick.titleAccent")}</span>
          </h3>
        </div>
        <span className="pill border-white/15 bg-white/10 !text-[9px] text-white/70">{t("quick.slots")}</span>
      </div>

      <div className="mt-3.5 space-y-1.5">
        {quickActions.map((action, index) => {
          const Icon = icons[action.icon] || Sparkles;
          return (
            <button
              key={action.label}
              type="button"
              onClick={() => runAction(action)}
              className="group flex w-full items-center gap-2.5 rounded-[5px] border border-white/10 bg-white/[.045] p-2.5 text-left transition-colors hover:border-[#FFD36A]/40 hover:bg-white/[.09]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-white/10 bg-white/10 text-[#FFD36A]">
                <Icon size={13} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[10.5px] font-extrabold leading-tight text-white">
                  {t(`quick.${index + 1}`)}
                </span>
                <span className="block truncate text-[9px] text-white/40">{t(`quick.${index + 1}detail`)}</span>
              </span>
              <ArrowUpRight size={13} className="shrink-0 text-white/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FFD36A]" />
            </button>
          );
        })}
      </div>

      <div className="mt-auto flex items-center justify-between gap-2 border-t border-white/10 pt-3">
        <span className="inline-flex items-center gap-1.5 text-[9px] font-bold text-white/40">
          <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> {t("quick.reply")}
        </span>
        <Coffee size={12} className="text-white/30" />
      </div>
    </div>
  );
}

function CtaBanner({ navigate }) {
  const { t } = useLanguage();
  return (
    <section className="gold-surface relative overflow-hidden rounded-[5px] p-5 sm:p-7">
      <StarMark size={190} className="pointer-events-none absolute -bottom-16 -right-10 text-[#24002F]/10" />
      <div className="pointer-events-none absolute -left-10 -top-16 h-48 w-48 rounded-[50px] border border-[#24002F]/10" />
      <div className="relative grid items-center gap-5 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="eyebrow text-[9px] text-[#24002F]/55">{t("overview.nextChapter")}</span>
            <span className="h-px w-8 bg-[#24002F]/25" />
          </div>
          <h2 className="font-display text-[clamp(1.9rem,4vw,3.2rem)] leading-[0.98] text-[#24002F]">
            {t("overview.ctaTitleA")} <span className="serif-accent text-[#6A0DAD]">{t("overview.ctaTitleB")}</span>
          </h2>
          <p className="mt-2.5 max-w-[520px] text-[11.5px] font-semibold leading-relaxed text-[#24002F]/65">
            {t("overview.ctaDesc")}
          </p>
        </div>
        <div className="flex flex-col gap-2 lg:col-span-4 lg:items-end">
          <button type="button" onClick={() => navigate("contact")} className="btn btn-primary w-full lg:w-auto">
            {t("overview.ctaBtn")} <ArrowUpRight size={14} />
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-1.5 text-[10px] font-extrabold text-[#24002F]/70 transition-colors hover:text-[#6A0DAD]"
          >
            <Mail size={11} /> {profile.email}
          </a>
          <div className="mt-1 flex items-center gap-2">
            <AvatarStack people={["NR", "SK", "MF"]} size={22} />
            <span className="text-[8.5px] font-bold leading-tight text-[#24002F]/55">
              {t("overview.partners")}
              <br />
              {t("overview.partnersSub")}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Overview({ navigate, onOpenProject, onCv, dark = false }) {
  const { t } = useLanguage();
  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const yearTotal = chartData[2026].points.reduce((sum, point) => sum + point.projects, 0);

  return (
    <div className="page-in space-y-4 sm:space-y-5">
      <Hero navigate={navigate} />
      <StatsRow />
      <CredibilityStrip />

      <section className="pt-1">
        <SectionHeading
          eyebrow={t("overview.selectedEyebrow")}
          title={t("overview.selectedTitleA")}
          accent={t("overview.selectedTitleB")}
          description={t("overview.selectedDesc")}
          action={
            <button type="button" onClick={() => navigate("work")} className="btn btn-outline btn-sm">
              {t("overview.allProjects")} <ArrowRight size={13} />
            </button>
          }
        />
        <div className="mt-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ProjectCard project={featured[0]} onOpen={onOpenProject} tall />
          </div>
          <div className="lg:col-span-3">
            <ProjectCard project={featured[1]} onOpen={onOpenProject} />
          </div>
          <div className="lg:col-span-3">
            <ProjectCard project={featured[2]} onOpen={onOpenProject} />
          </div>
        </div>
      </section>

      <section>
        <div className="grid gap-3.5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <MomentumChart dark={dark} />
          </div>
          <div className="lg:col-span-5">
            <SkillCard />
          </div>
        </div>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <TestimonialCard />
        </div>
        <div className="lg:col-span-5">
          <QuickActions navigate={navigate} onCv={onCv} />
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <p className="text-[10px] font-semibold text-[var(--text-secondary)]">
          <span className="font-extrabold text-[var(--text)]">{yearTotal}</span> {t("overview.inProgress")}
        </p>
        <MiniLink onClick={() => navigate("journey")}>{t("overview.seeJourney")}</MiniLink>
      </div>

      <CtaBanner navigate={navigate} />
    </div>
  );
}
