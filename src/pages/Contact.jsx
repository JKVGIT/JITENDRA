import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageSquare,
  Minus,
  Plus,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { faqs, profile } from "../data/portfolio.js";
import { AvatarStack, SocialLinks, StarMark } from "../components/ui.jsx";
import { LocalClock } from "../components/Layout.jsx";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const projectTypeKeys = ["uiux", "branding", "motion", "direction", "other"];
const budgets = ["₹50k — ₹1L", "₹1L — ₹2.5L", "₹2.5L — ₹5L", "₹5L+", "Let's discuss"];

const initialForm = { name: "", email: "", company: "", type: "uiux", budget: "", message: "" };

function FormCard({ notify }) {
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = t("contact.errName");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = t("contact.errEmail");
    if (form.message.trim().length < 12) next.message = t("contact.errMessage");
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    timer.current = setTimeout(() => {
      setReference(`AM-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 9000) + 1000)}`);
      setStatus("success");
      notify(t("contact.successDesc"));
    }, 900);
  };

  if (status === "success") {
    return (
      <div className="card relative flex min-h-[420px] flex-col items-start justify-center overflow-hidden p-6 sm:p-8">
        <StarMark size={180} className="pointer-events-none absolute -bottom-10 -right-8 text-[var(--secondary)]/20" />
        <span className="grid h-[52px] w-[52px] place-items-center rounded-[50px] bg-[var(--gold-accent)] text-[var(--deep-purple)]">
          <CheckCircle2 size={26} />
        </span>
        <p className="eyebrow mt-5 text-[var(--primary)]">{t("contact.successEyebrow")} · {reference}</p>
        <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3rem)] leading-[0.98]">
          {t("contact.successTitle", { name: form.name.split(" ")[0] })}{" "}
          <span className="serif-accent text-[var(--primary)]">{t("contact.successAccent")}</span>
        </h2>
        <p className="mt-3 max-w-[420px] text-[12px] leading-relaxed text-[var(--text-secondary)]">
          {t("contact.successDesc")} <span className="font-bold text-[var(--text)]">{form.email}</span>
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button type="button" onClick={() => { setForm(initialForm); setStatus("idle"); }} className="btn btn-primary btn-sm">
            {t("contact.sendAnother")} <ArrowRight size={12} />
          </button>
          <a href={`mailto:${profile.email}?subject=Project%20enquiry&body=Hi%20Jitendra%2C%0A%0A${encodeURIComponent(form.message)}`} className="btn btn-outline btn-sm">
            <Mail size={12} /> {t("common.email")}
          </a>
        </div>
        <div className="mt-5 flex items-center gap-2 border-t border-[var(--border)] pt-3">
          <AvatarStack people={["NR", "SK", "MF"]} size={24} />
          <p className="text-[9px] font-semibold text-[var(--muted)]">{t("contact.reply")}</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="card relative overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[var(--border)] p-4 sm:p-5">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <MessageSquare size={12} className="text-[var(--primary)]" />
            <p className="eyebrow text-[9px] text-[var(--text-secondary)]">{t("contact.formEyebrow")}</p>
          </div>
          <h2 className="font-display text-[clamp(1.5rem,2.4vw,1.9rem)] leading-tight">
            {t("contact.formTitle")} <span className="serif-accent text-[var(--primary)]">{t("contact.formAccent")}</span>
          </h2>
        </div>
        <span className="pill pill-green !text-[8.5px]">
          <span className="h-1.5 w-1.5 rounded-[50px] bg-[#2FA46C]" /> {t("common.slots")}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t("contact.name")} <span className="text-[var(--primary)]">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              value={form.name}
              onChange={(event) => update("name", event.target.value)}
              placeholder={t("contact.namePh")}
              className={`field ${errors.name ? "field-error" : ""}`}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && <p id="name-error" className="mt-1 text-[9px] font-bold text-[#c43858]">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t("contact.email")} <span className="text-[var(--primary)]">*</span>
            </label>
            <input
              id="contact-email"
              type="email"
              value={form.email}
              onChange={(event) => update("email", event.target.value)}
              placeholder={t("contact.emailPh")}
              className={`field ${errors.email ? "field-error" : ""}`}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && <p id="email-error" className="mt-1 text-[9px] font-bold text-[#c43858]">{errors.email}</p>}
          </div>
        </div>

        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-company" className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t("contact.company")} <span className="font-semibold normal-case tracking-normal text-[var(--muted)]">{t("contact.optional")}</span>
            </label>
            <input
              id="contact-company"
              type="text"
              value={form.company}
              onChange={(event) => update("company", event.target.value)}
              placeholder={t("contact.companyPh")}
              className="field"
            />
          </div>
          <div>
            <label htmlFor="contact-budget" className="mb-1.5 block text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
              {t("contact.budget")}
            </label>
            <div className="relative">
              <select
                id="contact-budget"
                value={form.budget}
                onChange={(event) => update("budget", event.target.value)}
                className="field appearance-none pr-8"
              >
                <option value="">{t("contact.selectBudget")}</option>
                {budgets.map((budget) => (
                  <option key={budget} value={budget}>{budget}</option>
                ))}
              </select>
              <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            </div>
          </div>
        </div>

        <div className="mt-3">
          <p className="mb-1.5 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">{t("contact.need")}</p>
          <div className="flex flex-wrap gap-1.5">
            {projectTypeKeys.map((typeKey) => (
              <button
                key={typeKey}
                type="button"
                onClick={() => update("type", typeKey)}
                aria-pressed={form.type === typeKey}
                className={`rounded-[50px] border px-3 py-1.5 text-[10px] font-extrabold transition-colors ${
                  form.type === typeKey
                    ? "border-[var(--deep-purple)] bg-[var(--deep-purple)] text-white"
                    : "border-[var(--border)] bg-[var(--card-soft)] text-[var(--text-secondary)] hover:border-[var(--secondary)]"
                }`}
              >
                {form.type === typeKey && <Check size={9} className="mr-1 inline text-[#FFD36A]" />}
                {t(`contact.type.${typeKey}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3">
          <label htmlFor="contact-message" className="mb-1.5 flex items-center justify-between gap-2 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[var(--muted)]">
            <span>{t("contact.message")} <span className="text-[var(--primary)]">*</span></span>
            <span className="font-semibold normal-case tracking-normal">{form.message.length}/600</span>
          </label>
          <textarea
            id="contact-message"
            rows={4}
            maxLength={600}
            value={form.message}
            onChange={(event) => update("message", event.target.value)}
            placeholder={t("contact.messagePh")}
            className={`field resize-none ${errors.message ? "field-error" : ""}`}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && <p id="message-error" className="mt-1 text-[9px] font-bold text-[#c43858]">{errors.message}</p>}
        </div>

        <div className="mt-4 flex flex-col gap-2 border-t border-[var(--border)] pt-3.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-1.5 text-[9px] leading-snug text-[var(--muted)]">
            <ShieldCheck size={11} className="mt-0.5 shrink-0 text-[var(--primary)]" />
            {t("contact.secure")}
          </p>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
            {status === "sending" ? (
              <>
                <span className="h-3 w-3 animate-spin rounded-[50px] border-2 border-white/40 border-t-white" /> {t("contact.sending")}
              </>
            ) : (
              <>
                {t("contact.send")} <Send size={13} />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}

function DirectLine({ notify }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      notify("Email copied to clipboard.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      notify(`Email: ${profile.email}`);
    }
  };

  return (
    <div className="dark-surface relative overflow-hidden rounded-[5px] p-5">
      <StarMark size={110} className="pointer-events-none absolute -bottom-6 -right-4 text-white/[.06]" />
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="eyebrow text-[9px] text-white/45">{t("contact.direct")}</p>
          <h3 className="mt-1 font-display text-[clamp(1.5rem,2.3vw,1.9rem)] leading-tight text-white">
            {t("contact.directTitle")} <span className="serif-accent text-[#FFD36A]">{t("contact.directAccent")}</span>
          </h3>
        </div>
        <StarMark size={15} className="text-[#FFD36A]" />
      </div>

      <button
        type="button"
        onClick={copyEmail}
        className="mt-3.5 flex w-full items-center justify-between gap-2 rounded-[5px] border border-white/15 bg-white/[.06] p-3 text-left transition-colors hover:border-[#FFD36A]/40"
      >
        <span className="min-w-0">
          <span className="block text-[8px] font-extrabold uppercase tracking-[0.12em] text-white/35">{t("contact.directEmail")}</span>
          <span className="mt-0.5 block truncate text-[12px] font-extrabold text-white">{profile.email}</span>
        </span>
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-white/15 bg-white/10 text-[#FFD36A]">
          {copied ? <Check size={13} /> : <Copy size={12} />}
        </span>
      </button>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <a
          href={`mailto:${profile.email}?subject=20-min%20intro%20call`}
          className="btn btn-gold btn-sm w-full"
        >
          <CalendarClock size={12} /> {t("common.bookIntro")}
        </a>
        <a href={`mailto:${profile.email}`} className="btn btn-ghost-light btn-sm w-full">
          <Mail size={12} /> {t("common.sayHello")}
        </a>
      </div>

      <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3">
        {[
          { icon: Clock, label: t("contact.replyTime"), value: t("contact.replyValue") },
          { icon: MapPin, label: t("contact.based"), value: `${t("common.mumbai")}, India · IST` },
          { icon: CalendarClock, label: t("contact.availability"), value: t("availability.detail") },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[5px] border border-white/10 bg-white/[.05] text-[#FFD36A]">
              <item.icon size={11} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[8px] font-extrabold uppercase tracking-[0.1em] text-white/30">{item.label}</p>
              <p className="truncate text-[10px] font-bold text-white/75">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
        <LocalClock light />
        <span className="inline-flex items-center gap-1 text-[8.5px] font-bold text-white/35">
          <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" /> {t("contact.online")}
        </span>
      </div>

      <div className="mt-3">
        <SocialLinks light />
      </div>
    </div>
  );
}

function GoodFit() {
  const { t } = useLanguage();
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles size={13} className="text-[var(--primary)]" />
          <p className="eyebrow text-[var(--text-secondary)]">{t("contact.goodFit")}</p>
        </div>
        <span className="pill pill-lavender !text-[8.5px]">{t("contact.honestFilter")}</span>
      </div>
      <div className="mt-3 grid gap-2">
        <div className="fit-good rounded-[5px] p-2.5">
          <p className="fit-good-title mb-1.5 flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em]">
            <CheckCircle2 size={11} /> {t("contact.fitTitle")}
          </p>
          {[t("contact.fit1"), t("contact.fit2"), t("contact.fit3")].map((item) => (
            <p key={item} className="fit-good-text flex items-start gap-1.5 py-0.5 text-[10px] font-semibold leading-snug">
              <Check size={9} className="mt-0.5 shrink-0" /> {item}
            </p>
          ))}
        </div>
        <div className="rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] p-2.5">
          <p className="mb-1.5 flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.1em] text-[var(--muted)]">
            <X size={11} /> {t("contact.notFitTitle")}
          </p>
          {[t("contact.notFit1"), t("contact.notFit2"), t("contact.notFit3")].map((item) => (
            <p key={item} className="flex items-start gap-1.5 py-0.5 text-[10px] font-semibold leading-snug text-[var(--text-secondary)]">
              <X size={9} className="mt-0.5 shrink-0 text-[var(--muted)]" /> {item}
            </p>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
        <div className="flex items-center gap-2">
          <AvatarStack people={["NR", "SK"]} size={22} />
          <p className="text-[8.5px] font-bold leading-tight text-[var(--muted)]">{t("contact.reply")}</p>
        </div>
        <a href={`mailto:${profile.email}?subject=Quick%20question`} className="inline-flex items-center gap-1 text-[9px] font-extrabold text-[var(--primary)] hover:underline">
          {t("common.ask")} <ArrowUpRight size={10} />
        </a>
      </div>
    </div>
  );
}

function Faqs() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(0);
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] p-4">
        <div>
          <p className="eyebrow text-[var(--text-secondary)]">{t("contact.faqEyebrow")}</p>
          <h2 className="mt-1 font-display text-[clamp(1.4rem,2.2vw,1.8rem)] leading-tight">
            {t("contact.faqTitle")} <span className="serif-accent text-[var(--primary)]">{t("contact.faqAccent")}</span>
          </h2>
        </div>
        <StarMark size={22} className="text-[var(--gold-accent)]" />
      </div>
      <div>
        {faqs.map((faq, index) => {
          const isOpen = open === index;
          return (
            <div key={faq.q} className={`border-b border-[var(--border)] last:border-0 ${isOpen ? "bg-[var(--card-soft)]" : ""}`}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
              >
                <span className="text-[11px] font-extrabold leading-snug">{faq.q}</span>
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-[50px] border ${isOpen ? "border-[var(--primary)] bg-[var(--primary)] text-white" : "border-[var(--border)] text-[var(--muted)]"}`}>
                  {isOpen ? <Minus size={10} /> : <Plus size={10} />}
                </span>
              </button>
              {isOpen && <p className="px-4 pb-3.5 pr-10 text-[10.5px] leading-relaxed text-[var(--text-secondary)]">{faq.a}</p>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function TimezoneCard() {
  const { t } = useLanguage();
  return (
    <div className="gold-surface relative overflow-hidden rounded-[5px] p-5">
      <StarMark size={110} className="pointer-events-none absolute -bottom-6 -right-4 text-[#24002F]/10" />
      <p className="eyebrow text-[9px] text-[#24002F]/55">{t("contact.timezones")}</p>
      <h3 className="mt-1.5 font-display text-[clamp(1.4rem,2.2vw,1.8rem)] leading-tight text-[#24002F]">
        {t("contact.tzTitle")}
      </h3>
      <p className="mt-1.5 text-[10.5px] font-semibold leading-relaxed text-[#24002F]/65">
        {t("contact.tzDesc")}
      </p>
      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[
          { city: "Mumbai", zone: "IST", offset: "+5:30" },
          { city: "London", zone: "GMT", offset: "−5:30" },
          { city: "New York", zone: "EST", offset: "−10:30" },
        ].map((zone, index) => (
          <div key={zone.city} className="rounded-[5px] border border-[#24002F]/15 bg-white/25 p-2">
            <p className="flex items-center gap-1 text-[8px] font-extrabold uppercase tracking-[0.08em] text-[#24002F]/55">
              {index === 0 && <Clock size={8} />} {zone.city}
            </p>
            <p className="mt-0.5 font-display text-[17px] leading-none text-[#24002F]">{zone.zone}</p>
            <p className="text-[7.5px] font-bold text-[#24002F]/50">{zone.offset}</p>
          </div>
        ))}
      </div>
      <div className="relative mt-3 flex items-center justify-between gap-2 border-t border-[#24002F]/15 pt-2.5">
        <span className="text-[9px] font-bold text-[#24002F]/60">{t("contact.localTime")}</span>
        <LocalClock onGold />
      </div>
    </div>
  );
}

export default function Contact({ notify }) {
  const { t } = useLanguage();
  return (
    <div className="page-in space-y-4 sm:space-y-5">
      <section className="grid gap-4 lg:grid-cols-12">
        <div className="card relative overflow-hidden p-5 sm:p-7 lg:col-span-8">
          <div className="pointer-events-none absolute -right-14 -top-16 h-48 w-48 rounded-[50px] border border-[var(--secondary)]/30" />
          <StarMark size={120} className="pointer-events-none absolute -bottom-8 right-3 text-[var(--secondary)]/20" />
          <div className="relative">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              <span className="pill pill-gold">
                <span className="h-1.5 w-1.5 rounded-[50px] bg-[#24794d]" /> {t("contact.open")}
              </span>
              <span className="pill pill-dark">{t("contact.slots")}</span>
            </div>
            <p className="eyebrow text-[var(--text-secondary)]">{t("contact.eyebrow")}</p>
            <h1 className="display-page mt-2 max-w-[680px]">
              {t("contact.headlineA")}
              <br />
              {t("contact.headlineB")} <span className="serif-accent text-[var(--primary)]">{t("contact.headlineAccent")}</span>
            </h1>
            <p className="mt-3 max-w-[520px] text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {t("contact.desc")}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
                <Clock size={11} className="text-[var(--primary)]" /> {t("contact.reply")}
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
                <MapPin size={11} className="text-[var(--primary)]" /> {t("common.mumbai")}, India
              </span>
              <span className="inline-flex items-center gap-1.5 text-[9.5px] font-bold text-[var(--text-secondary)]">
                <Star size={11} className="fill-[var(--gold-accent)] text-[var(--gold-accent)]" /> {t("contact.happy")}
              </span>
            </div>

            <div className="relative mt-6 grid gap-2 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
              {[
                { step: "01", title: "You send the brief", text: "Even three messy sentences work." },
                { step: "02", title: "We talk for 20 minutes", text: "No pressure, no pitch deck." },
                { step: "03", title: "You get a clear scope", text: "One number, timeline and a plan." },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-2">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-[50px] bg-[var(--card-soft)] text-[9px] font-extrabold text-[var(--primary)] ring-1 ring-[var(--border)]">
                    {item.step}
                  </span>
                  <div>
                    <p className="text-[10px] font-extrabold leading-tight">{item.title}</p>
                    <p className="mt-0.5 text-[9px] leading-snug text-[var(--muted)]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4">
          <DirectLine notify={notify} />
        </div>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <FormCard notify={notify} />
        </div>
        <div className="space-y-3.5 lg:col-span-5">
          <GoodFit />
          <TimezoneCard />
        </div>
      </section>

      <section className="grid gap-3.5 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Faqs />
        </div>
        <div className="dark-surface relative flex flex-col justify-between overflow-hidden rounded-[5px] p-5 lg:col-span-5">
          <StarMark size={120} className="pointer-events-none absolute -bottom-8 -right-6 text-white/[.05]" />
          <div>
            <p className="eyebrow text-[9px] text-white/45">{t("contact.nudge")}</p>
            <h2 className="mt-1.5 font-display text-[clamp(1.6rem,2.6vw,2.1rem)] leading-tight text-white">
              {t("contact.nudgeTitle")} <span className="serif-accent text-[#FFD36A]">{t("contact.nudgeAccent")}</span>
            </h2>
            <p className="mt-2 max-w-[340px] text-[10.5px] leading-relaxed text-white/50">
              {t("contact.nudgeDesc")}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a href={`mailto:${profile.email}`} className="btn btn-gold btn-sm">
              <Mail size={12} /> {t("contact.emailjitendra")}
            </a>
            <button
              type="button"
              onClick={() => document.getElementById("contact-name")?.focus()}
              className="btn btn-ghost-light btn-sm"
            >
              {t("contact.goForm")} <ArrowUpRight size={12} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
