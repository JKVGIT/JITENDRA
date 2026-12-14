import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Briefcase,
  Check,
  Clock,
  Coffee,
  Copy,
  Download,
  Languages,
  Mail,
  MapPin,
  Sparkles,
  Star,
  Wind,
} from "lucide-react";
import {
  offClock,
  principles,
  profile,
  services,
  skills,
  socials,
  testimonials,
  tools,
} from "../data/portfolio.js";
import {
  Avatar,
  AvailabilityPill,
  ProgressBar,
  Rating,
  SectionHeading,
  SocialLinks,
  StarBadge,
  StarMark,
} from "../components/ui.jsx";
import portrait from "../assets/jitendra-off.png";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const offClockIcons = { wind: Wind, coffee: Coffee, sparkles: Sparkles, book: BookOpen };

function HeaderCard({ navigate }) {
  const { t } = useLanguage();
  return (
    <section className="lg:col-span-7">
      <div className="card relative h-full overflow-hidden p-5 sm:p-7">
        <div className="pointer-events-none absolute -right-14 -top-16 h-44 w-44 rounded-[50px] border border-[var(--secondary)]/30" />
        <StarMark size={84} className="pointer-events-none absolute -bottom-4 right-2 text-[var(--secondary)]/20" />
        <div className="relative">
          <div className="flex flex-wrap items-center gap-2">
            <AvailabilityPill label={t("common.available")} />
            <span className="pill pill-dark">
              <MapPin size={10} /> Mumbai, IN
            </span>
          </div>
          <p className="eyebrow mt-5 text-[var(--text-secondary)]">{t("about.eyebrow")}</p>
          <h1 className="display-page mt-2 max-w-[590px]">
            {t("about.headlineA")}
            <br />
            {t("about.headlineB")} <span className="serif-accent text-[var(--primary)]">{t("about.headlineAccent")}</span>
          </h1>
          <p className="mt-4 max-w-[530px] text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
            {t("about.intro1")}
          </p>
          <p className="mt-2.5 max-w-[530px] text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
            {t("about.intro2")}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={() => navigate("contact")} className="btn btn-primary">
              {t("about.workWith")} <ArrowUpRight size={14} />
            </button>
            <button type="button" onClick={() => navigate("journey")} className="btn btn-outline">
              {t("about.myJourney")} <ArrowRight size={13} />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--border)] pt-3.5">
            {[
              { value: "08+", label: t("about.years") },
              { value: "3", label: t("about.languages") },
              { value: "∞", label: t("about.chai") },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-[24px] leading-none">{item.value}</p>
                <p className="mt-1 text-[8.5px] font-extrabold uppercase tracking-[0.1em] text-[var(--muted)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function PortraitCard() {
  const { t } = useLanguage();
  return (
    <section className="relative lg:col-span-5">
      <div className="card relative h-full min-h-[340px] overflow-hidden">
        <img
          src={portrait}
          alt={`${profile.name} in his Mumbai studio`}
          className="hero-photo absolute inset-0 h-full w-full object-cover object-[50%_15%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#24002F]/92 via-[#24002F]/10 to-[#24002F]/10" />
        <div className="absolute left-4 top-4 flex items-center gap-1.5 rounded-[50px] border border-white/20 bg-white/12 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.1em] text-white backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> Studio, Mumbai
        </div>
        <div className="absolute inset-x-3 bottom-3">
          <div className="glass rounded-[5px] p-3.5 text-white">
            <p className="eyebrow text-[8.5px] text-[#FFD36A]">{t("about.quickIntro")}</p>
            <p className="mt-1.5 font-display text-[20px] leading-tight">
              “{t("about.quote")}”
            </p>
            <div className="mt-2.5 flex items-center justify-between border-t border-white/15 pt-2.5">
              <span className="text-[9.5px] font-bold text-white/60">{t("about.since")}</span>
              <StarMark size={14} className="text-[#FFD36A]" />
            </div>
          </div>
        </div>
      </div>
      <StarBadge className="absolute -right-5 top-16 z-10 hidden !h-[92px] !w-[92px] lg:grid" label="Independent since 2024" />
    </section>
  );
}

function StoryAndFacts({ navigate, onCv, notify }) {
  const { t, isHindi } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      notify("Email copied — say hello whenever.");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      notify(`Email: ${profile.email}`);
    }
  };

  const facts = [
    { label: t("about.factBased"), value: t("common.mumbai") + ", India", icon: MapPin },
    { label: t("about.factExperience"), value: "8+ " + (isHindi ? "साल" : "years"), icon: Briefcase },
    { label: t("about.factFocus"), value: t("about.factFocusValue"), icon: Sparkles },
    { label: t("about.factLanguages"), value: "English · हिंदी · मराठी", icon: Languages },
    { label: t("about.factStyle"), value: t("about.factStyleValue"), icon: Clock },
  ];

  return (
    <section className="grid gap-3.5 lg:grid-cols-12">
      <div className="card p-5 lg:col-span-7 sm:p-6">
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-5 bg-[var(--gold-accent)]" />
          <p className="eyebrow text-[var(--text-secondary)]">{t("about.storyEyebrow")}</p>
        </div>
        <h2 className="mt-2 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-tight">
          {t("about.storyTitleA")} <span className="serif-accent text-[var(--primary)]">{t("about.storyTitleB")}</span>
        </h2>
        <div className="mt-3 space-y-2.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">
          <p>{t("about.storyP1")}</p>
        </div>

        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {[
            { label: "Currently reading", value: profile.reading, icon: BookOpen },
            { label: "On repeat", value: profile.listening, icon: Wind },
            { label: "Sharpening", value: profile.currentFocus, icon: Sparkles },
          ].map((item) => (
            <div key={item.label} className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-2.5">
              <p className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.1em] text-[var(--muted)]">
                <item.icon size={9} /> {item.label}
              </p>
              <p className="mt-1 text-[10px] font-bold leading-snug">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="dark-surface relative flex flex-col overflow-hidden rounded-[5px] p-5 lg:col-span-5">
        <StarMark size={90} className="pointer-events-none absolute -bottom-4 -right-3 text-white/[.05]" />
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="eyebrow text-[9px] text-white/45">{t("about.facts")}</p>
            <h3 className="mt-1 font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-white">
              {t("about.factsTitle")} <span className="serif-accent text-[#FFD36A]">{t("about.factsAccent")}</span>
            </h3>
          </div>
          <StarMark size={16} className="text-[#FFD36A]" />
        </div>

        <div className="mt-4 space-y-2.5">
          {facts.map((fact) => (
            <div key={fact.label} className="flex items-start gap-2.5 border-b border-white/10 pb-2.5 last:border-0 last:pb-0">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[5px] border border-white/10 bg-white/[.06] text-[#FFD36A]">
                <fact.icon size={12} />
              </span>
              <div className="min-w-0">
                <p className="text-[8px] font-extrabold uppercase tracking-[0.11em] text-white/35">{fact.label}</p>
                <p className="mt-0.5 text-[11px] font-bold leading-snug text-white">{fact.value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-auto border-t border-white/10 pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-white/55">
              <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> {t("common.available")}
            </span>
            <span className="pill border-[#FFD36A]/25 bg-[#FFD36A]/10 !text-[8.5px] text-[#FFD36A]">Q3 2026</span>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-2">
            <button type="button" onClick={onCv} className="btn btn-gold btn-sm">
              Download CV <Download size={12} />
            </button>
            <button type="button" onClick={copyEmail} className="btn btn-ghost-light btn-sm">
              {copied ? <Check size={12} /> : <Copy size={12} />} {copied ? t("common.copied") : t("common.copyEmail")}
            </button>
          </div>
          <div className="mt-2.5">
            <SocialLinks light />
          </div>
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  const { t } = useLanguage();
  return (
    <section>
      <SectionHeading
        eyebrow={t("about.capabilities")}
        title={t("about.capTitle")}
        accent={t("about.capAccent")}
        description={t("about.capDesc")}
      />
      <div className="mt-3.5 grid gap-3.5 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="card h-full p-5">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[var(--text-secondary)]">{t("about.skillScore")}</p>
              <span className="pill pill-lavender !text-[8.5px]">{t("about.no110")}</span>
            </div>
            <div className="mt-4 space-y-4">
              {skills.map((skill, index) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-end justify-between gap-2">
                    <div>
                      <p className="text-[11.5px] font-extrabold leading-tight">{skill.name}</p>
                      <p className="text-[9px] text-[var(--muted)]">{skill.note}</p>
                    </div>
                    <span className="font-display text-[17px] leading-none text-[var(--primary)]">{skill.value}</span>
                  </div>
                  <ProgressBar value={skill.value} delay={index * 100} />
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <p className="mb-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
                {t("about.fluency")}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {tools.map((tool) => (
                  <span key={tool} className="tag !text-[9px]">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:col-span-7">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`relative flex flex-col overflow-hidden rounded-[5px] border p-4 ${
                index === 0
                  ? "dark-surface border-transparent"
                  : "border-[var(--border)] bg-[var(--card)]"
              }`}
            >
              {index === 0 && <StarMark size={70} className="pointer-events-none absolute -bottom-4 -right-3 text-white/[.05]" />}
              <div className="relative flex items-start justify-between gap-2">
                <span className={`font-display text-[22px] leading-none ${index === 0 ? "text-[#FFD36A]" : "text-[var(--primary)]"}`}>
                  {service.number}
                </span>
                <span className={`pill !text-[8.5px] ${index === 0 ? "border-white/15 bg-white/10 text-white/70" : ""}`}>
                  {service.from}
                </span>
              </div>
              <h3 className={`relative mt-2 font-display text-[20px] leading-tight ${index === 0 ? "text-white" : ""}`}>
                {service.title}
              </h3>
              <p className={`relative mt-1 text-[10px] leading-relaxed ${index === 0 ? "text-white/55" : "text-[var(--text-secondary)]"}`}>
                {service.description}
              </p>
              <div className="relative mt-auto flex flex-wrap gap-1 pt-2.5">
                {service.deliverables.map((deliverable) => (
                  <span
                    key={deliverable}
                    className={`inline-flex items-center gap-1 rounded-[50px] px-2 py-0.5 text-[8px] font-bold ${
                      index === 0 ? "bg-white/10 text-white/65" : "bg-[var(--card-soft)] text-[var(--text-secondary)]"
                    }`}
                  >
                    <Check size={7} /> {deliverable}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Principles() {
  const { t } = useLanguage();
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <SectionHeading eyebrow={t("about.beliefs")} title={t("about.principlesTitle")} accent={t("about.principlesAccent")} />
        <span className="hidden items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[var(--muted)] sm:inline-flex">
          <StarMark size={10} className="text-[var(--gold-accent)]" /> Tested, not tattooed
        </span>
      </div>
      <div className="mt-3.5 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {principles.map((principle, index) => (
          <div
            key={principle.number}
            className={`relative overflow-hidden rounded-[5px] border p-4 ${
              index === 0
                ? "gold-surface border-[#f2c14f] lg:col-span-4"
                : index === 1
                ? "dark-surface border-transparent lg:col-span-4"
                : "card lg:col-span-4"
            }`}
          >
            <StarMark size={52} className={`pointer-events-none absolute -bottom-2 -right-2 ${index === 0 ? "text-[#24002F]/10" : index === 1 ? "text-white/[.06]" : "text-[var(--secondary)]/25"}`} />
            <p className={`eyebrow text-[9px] ${index === 1 ? "text-[#FFD36A]" : index === 0 ? "text-[#24002F]/50" : "text-[var(--muted)]"}`}>
              {principle.number}
            </p>
            <h3 className={`relative mt-1.5 font-display text-[22px] leading-tight ${index === 1 ? "text-white" : ""}`}>{principle.title}</h3>
            <p className={`relative mt-1.5 text-[10.5px] leading-relaxed ${index === 1 ? "text-white/55" : "text-[var(--text-secondary)]"}`}>
              {principle.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function KindWords() {
  const { t } = useLanguage();
  return (
    <section>
      <SectionHeading
        eyebrow={t("about.kindWords")}
        title={t("about.kindTitle")}
        accent={t("about.kindAccent")}
        action={
          <div className="flex items-center gap-1.5 rounded-[50px] border border-[var(--border)] bg-[var(--card)] px-3 py-1.5">
            <Rating />
            <span className="ml-1 text-[9px] font-extrabold text-[var(--text-secondary)]">4.9 / 5 across 32 projects</span>
          </div>
        }
      />
      <div className="mt-3.5 grid gap-3 lg:grid-cols-12">
        {testimonials.map((testimonial, index) => (
          <figure
            key={testimonial.name}
            className={`relative flex flex-col overflow-hidden rounded-[5px] border p-4 ${
              index === 0
                ? "dark-surface border-transparent lg:col-span-6"
                : index === 1
                ? "border-[var(--border)] bg-[var(--card)] lg:col-span-3"
                : "border-[var(--border)] bg-[var(--card-soft)] lg:col-span-3"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <Rating />
              <span className={`font-display text-[26px] leading-none ${index === 0 ? "text-[#FFD36A]/50" : "text-[var(--secondary)]/60"}`}>&ldquo;</span>
            </div>
            <blockquote className={`mt-2 flex-1 text-[11.5px] leading-relaxed ${index === 0 ? "text-white/75" : "text-[var(--text-secondary)]"}`}>
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-3 flex items-center gap-2 border-t pt-2.5" style={{ borderColor: index === 0 ? "rgba(255,255,255,.12)" : "var(--border)" }}>
              <Avatar initials={testimonial.initials} tone={testimonial.tone} size={28} />
              <div>
                <p className={`text-[10.5px] font-extrabold leading-tight ${index === 0 ? "text-white" : ""}`}>{testimonial.name}</p>
                <p className={`text-[8.5px] ${index === 0 ? "text-white/40" : "text-[var(--muted)]"}`}>{testimonial.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function OffClock({ navigate }) {
  const { t } = useLanguage();
  return (
    <section className="grid gap-3.5 lg:grid-cols-12">
      <div className="card p-5 lg:col-span-7">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="eyebrow text-[var(--text-secondary)]">{t("about.offClock")}</p>
            <h2 className="mt-1 font-display text-[clamp(1.5rem,2.3vw,2rem)] leading-tight">
              {t("about.personTitle")} <span className="serif-accent text-[var(--primary)]">{t("about.personAccent")}</span>
            </h2>
          </div>
          <Coffee size={18} className="text-[var(--primary)]" />
        </div>
        <div className="mt-3 grid gap-1.5 sm:grid-cols-2">
          {offClock.map((item) => {
            const Icon = offClockIcons[item.icon] || Sparkles;
            return (
              <div key={item.label} className="flex items-start gap-2 rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-2.5">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[5px] bg-[var(--card)] text-[var(--primary)]">
                  <Icon size={12} />
                </span>
                <p className="text-[10px] font-semibold leading-snug text-[var(--text-secondary)]">{item.label}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-[var(--border)] pt-2.5">
          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[var(--muted)]">
            <MapPin size={9} /> Marine Lines, Mumbai
          </span>
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1 text-[9px] font-bold text-[var(--primary)] hover:underline">
            <Mail size={9} /> {profile.email}
          </a>
          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-[var(--muted)]">
            <Languages size={9} /> Available across 3 timezones
          </span>
        </div>
      </div>

      <div className="gold-surface relative flex flex-col justify-between overflow-hidden rounded-[5px] p-5 lg:col-span-5">
        <StarMark size={120} className="pointer-events-none absolute -bottom-10 -right-6 text-[#24002F]/10" />
        <div>
          <p className="eyebrow text-[9px] text-[#24002F]/55">{t("about.nextChapter")}</p>
          <h2 className="relative mt-1.5 font-display text-[clamp(1.7rem,2.7vw,2.3rem)] leading-[1.02] text-[#24002F]">
            {t("about.nextTitle")}{" "}
            <span className="serif-accent text-[#6A0DAD]">{t("about.nextAccent")}</span>
          </h2>
          <p className="relative mt-2 max-w-[330px] text-[10.5px] font-semibold leading-relaxed text-[#24002F]/65">
            {t("about.nextDesc")}
          </p>
        </div>
        <div className="relative mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => navigate("contact")} className="btn btn-primary btn-sm">
            {t("overview.ctaBtn")} <ArrowUpRight size={13} />
          </button>
          <a href={`mailto:${profile.email}`} className="btn btn-outline btn-sm !border-[#24002F]/25 !text-[#24002F]">
            <Mail size={12} /> Email directly
          </a>
        </div>
      </div>
    </section>
  );
}

export default function About({ navigate, onCv, notify }) {
  return (
    <div className="page-in space-y-4 sm:space-y-5">
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <HeaderCard navigate={navigate} />
        <PortraitCard />
      </div>
      <StoryAndFacts navigate={navigate} onCv={onCv} notify={notify} />
      <Capabilities />
      <Principles />
      <KindWords />
      <OffClock navigate={navigate} />
    </div>
  );
}
