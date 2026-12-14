import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  Command,
  Download,
  Grid2X2,
  Mail,
  MapPin,
  Menu,
  Moon,
  Route,
  Search,
  Sparkles,
  Sun,
  UserRound,
  WifiOff,
  X,
} from "lucide-react";
import { navItems, profile, projects, socials } from "../data/portfolio.js";
import { AvailabilityPill, Logo, SocialLinks, StarMark } from "./ui.jsx";
import { LanguageToggle, useLanguage } from "../i18n/LanguageContext.jsx";
import { pathFor } from "../routes.js";
import portrait from "../assets/jitendra-off.png";

const iconMap = {
  grid: Grid2X2,
  briefcase: BriefcaseBusiness,
  user: UserRound,
  route: Route,
  mail: Mail,
};

export function LocalClock({ light = false, onGold = false, compact = false }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "Asia/Kolkata",
      }).format(new Date());
    setTime(format());
    const interval = setInterval(() => setTime(format()), 30000);
    return () => clearInterval(interval);
  }, []);
  const base = light ? "text-white/55" : onGold ? "text-[#24002F]/60" : "text-[var(--muted)]";
  const strong = light ? "text-white/85" : onGold ? "text-[#24002F]" : "text-[var(--text-secondary)]";
  return (
    <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold ${base}`}>
      <MapPin size={10} />
      {compact ? "IST" : "Mumbai"} <span className={strong}>{time || "--:--"}</span> IST
    </span>
  );
}

export function Sidebar({ active, onInstall, online, currentProjectCount }) {
  const { t } = useLanguage();
  return (
    <aside className="sidebar-surface no-scrollbar fixed inset-y-0 left-0 z-40 hidden w-[258px] flex-col overflow-y-auto border-r border-white/10 lg:flex">
      <div className="flex items-center justify-between px-5 pb-4 pt-6">
        <Link to={pathFor("overview")} className="rounded-[5px]" aria-label={t("nav.overview")}>
          <Logo light />
        </Link>
        <span className="rounded-[50px] border border-white/15 bg-white/5 px-2 py-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-white/50">
          v1.0
        </span>
      </div>

      <div className="px-5">
        <AvailabilityPill light label={t("common.openProjects")} />
      </div>

      <div className="px-5 pt-7">
        <p className="eyebrow mb-2.5 text-[9px] text-white/35">{t("nav.yourSpace")}</p>
        <nav className="space-y-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const Icon = iconMap[item.icon] || Grid2X2;
            return (
              <Link
                key={item.id}
                to={pathFor(item.id)}
                className="nav-item group"
                data-active={active === item.id}
                aria-current={active === item.id ? "page" : undefined}
              >
                <Icon size={16} strokeWidth={1.9} className="shrink-0" />
                <span>{t(`nav.${item.id}`)}</span>
                {item.id === "work" && <span className="nav-count">{currentProjectCount}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="px-5 pt-7">
        <p className="eyebrow mb-2.5 text-[9px] text-white/35">{t("nav.currently")}</p>
        <div className="rounded-[5px] border border-white/10 bg-white/[.055] p-3">
          <div className="mb-2 flex items-center gap-2">
            <span className="relative flex h-4 w-4 items-center justify-center">
              <span className="absolute h-4 w-4 animate-ping rounded-[50px] bg-[#FFD36A]/20" />
              <span className="h-1.5 w-1.5 rounded-[50px] bg-[#FFD36A]" />
            </span>
            <span className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#FFD36A]">{t("sidebar.inStudio")}</span>
          </div>
          <p className="text-[11.5px] font-bold leading-snug text-white">{t("sidebar.studioProject")}</p>
          <p className="mt-1 text-[10px] leading-snug text-white/45">{t("sidebar.slotsOpen")}</p>
          <Link
            to={pathFor("contact")}
            className="mt-2.5 inline-flex items-center gap-1.5 text-[10px] font-extrabold text-white transition-colors hover:text-[#FFD36A]"
          >
            {t("sidebar.grabSlot")} <ArrowUpRight size={12} />
          </Link>
        </div>
      </div>

      <div className="px-5 pt-4">
        <div className="gold-surface relative overflow-hidden rounded-[5px] p-3.5">
          <StarMark size={42} className="absolute -right-2 -top-2 text-[#24002F]/10" />
          <p className="font-display text-[19px] leading-[1.05] text-[#24002F]">{t("sidebar.idea")}</p>
          <p className="mt-1 text-[10px] font-semibold leading-snug text-[#24002F]/65">{t("sidebar.ideaSub")}</p>
          <Link
            to={pathFor("contact")}
            className="mt-2.5 inline-flex items-center gap-1.5 rounded-[50px] bg-[#24002F] px-2.5 py-1.5 text-[9.5px] font-extrabold text-white transition-transform hover:-translate-y-0.5"
          >
            {t("common.startProject")} <ArrowRight size={11} />
          </Link>
        </div>
      </div>

      <div className="px-5 pt-4">
        <div className="sidebar-note rounded-[5px] border border-white/10 p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.12em] text-white/35">{t("common.studioNote")}</p>
            <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" />
          </div>
          <p className="mt-1.5 text-[10.5px] font-bold leading-snug text-white/80">{t("sidebar.note")}</p>
          <p className="mt-1 text-[9px] leading-snug text-white/35">{t("sidebar.noteSub")}</p>
        </div>
      </div>

      <div className="mt-auto px-5 pb-4 pt-5">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[8px] font-extrabold uppercase tracking-[0.1em] text-white/40">{t("lang.label")}</span>
          <LanguageToggle variant="dark" />
        </div>

        <button
          type="button"
          onClick={onInstall}
          className="mb-3 flex w-full items-center justify-between rounded-[5px] border border-dashed border-white/20 px-2.5 py-2 text-[10px] font-bold text-white/65 transition-colors hover:border-[#FFD36A]/60 hover:text-[#FFD36A]"
        >
          <span className="inline-flex items-center gap-1.5">
            <Download size={12} /> {t("common.installApp")}
          </span>
          <span className={`h-1.5 w-1.5 rounded-[50px] ${online ? "bg-[#6BE3A2]" : "bg-[#FF9A9A]"}`} />
        </button>

        <div className="flex items-center gap-2.5 border-t border-white/10 pt-3">
          <div className="relative">
            <img
              src={portrait}
              alt={profile.name}
              className="h-9 w-9 rounded-[50px] border border-white/25 object-cover object-top"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-[50px] border-2 border-[#24002F] bg-[#6BE3A2]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-extrabold leading-tight text-white">{profile.name}</p>
            <p className="truncate text-[9px] text-white/45">{t("brand.meta")}</p>
          </div>
          <Link
            to={pathFor("contact")}
            className="ml-auto grid h-6 w-6 shrink-0 place-items-center rounded-[5px] text-white/50 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={t("nav.contact")}
          >
            <ArrowUpRight size={13} />
          </Link>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <LocalClock light />
          <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-white/25">{t("common.pwaReady")}</span>
        </div>
      </div>
    </aside>
  );
}

export function Topbar({ active, theme, toggleTheme, onSearch, onInstall, onAi, online, onMenu }) {
  const { lang, t } = useLanguage();
  const [progress, setProgress] = useState(0);
  const current = navItems.find((item) => item.id === active) || navItems[0];

  useEffect(() => {
    const onScroll = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? Math.min((window.scrollY / height) * 100, 100) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="topbar-surface sticky top-0 z-30">
      <div className="mx-auto grid h-[62px] max-w-[1500px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 sm:px-5">
        {/* Left — drawer trigger on small screens, breadcrumb on desktop */}
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={onMenu}
            className="icon-btn h-9 w-9 shrink-0 lg:hidden"
            aria-label={t("common.menu")}
            aria-haspopup="dialog"
            title="Open menu"
          >
            <Menu size={16} />
          </button>
          <Link to={pathFor("overview")} className="hidden lg:block" aria-label={t("nav.overview")}>
            <Logo compact />
          </Link>
          <div className="hidden min-w-0 items-center gap-2 lg:flex">
            <p className="truncate text-[10.5px] font-bold text-[var(--muted)]">
              Portfolio <span className="mx-1 text-[var(--border-strong)]">/</span>{" "}
              <span className="font-extrabold text-[var(--text)]">{t(`nav.${current.id}`)}</span>
            </p>
          </div>
        </div>

        {/* Center — personal brand name, always centred */}
        <Link
          to={pathFor("overview")}
          className="group flex min-w-0 flex-col items-center justify-center px-1 text-center"
          aria-label={profile.name}
          title={`${profile.name} · ${profile.shortRole}`}
        >
          <span className="flex items-center gap-1.5">
            <StarMark size={11} className="hidden text-[var(--gold-accent)] min-[400px]:block" />
            <span className="truncate font-display text-[17px] leading-none tracking-[-0.02em] text-[var(--text)] transition-colors group-hover:text-[var(--primary)] min-[400px]:text-[19px] sm:text-[21px]">
              {profile.name}
            </span>
          </span>
          <span className="mt-1 hidden text-[7.5px] font-extrabold uppercase tracking-[0.18em] text-[var(--muted)] min-[400px]:block sm:text-[8px]">
            {t(`nav.${current.id}`)} <span className="text-[var(--gold-accent)]">·</span> {t("common.portfolio")}
          </span>
        </Link>

        {/* Right — actions */}
        <div className="flex items-center justify-end gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={onSearch}
            className="hidden h-9 items-center gap-2 rounded-[5px] border border-[var(--border)] bg-[var(--input)] px-3 text-left text-[11px] font-semibold text-[var(--muted)] transition-colors hover:border-[var(--secondary)] md:flex md:w-[150px] xl:w-[210px]"
            aria-label={t("common.searchAria")}
          >
            <Search size={13} />
            <span className="flex-1 truncate">{t("common.search")}</span>
            <span className="hidden items-center gap-0.5 rounded-[5px] border border-[var(--border)] bg-[var(--card)] px-1.5 py-0.5 text-[9px] font-extrabold xl:inline-flex">
              <Command size={8} /> K
            </span>
          </button>
          <button type="button" onClick={onSearch} className="icon-btn h-9 w-9 md:hidden" aria-label={t("common.searchAria")}>
            <Search size={15} />
          </button>

          <button
            type="button"
            onClick={onAi}
            className="btn btn-outline hidden h-9 min-h-0 gap-1.5 !border-[#E2BC58] !bg-[var(--card)] px-2.5 text-[10px] md:inline-flex"
            aria-label={t("common.aiTalk")}
            title={t("ai.title")}
          >
            <Sparkles size={13} className="text-[var(--primary)]" /> <span className="hidden xl:inline">{t("common.aiTalk")}</span><span className="xl:hidden">AI</span>
          </button>

          {!online && (
            <span
              className="hidden h-9 items-center gap-1.5 rounded-[5px] border border-[#f0c0cb] bg-[#fff0f3] px-2.5 text-[10px] font-extrabold text-[#b03a55] xl:flex"
              title="You're offline — the app still works"
            >
              <WifiOff size={12} /> {t("common.offline")}
            </span>
          )}

          <LanguageToggle className="shrink-0" />

          <button
            type="button"
            onClick={onInstall}
            className="icon-btn hidden h-9 w-9 sm:inline-flex"
            aria-label={t("common.install")}
            title={t("common.install")}
          >
            <ArrowDownToLine size={15} />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className="icon-btn h-9 w-9"
            aria-label={theme === "light" ? t("common.darkMode") : t("common.lightMode")}
            title={theme === "light" ? t("common.darkMode") : t("common.lightMode")}
          >
            {theme === "light" ? <Moon size={15} /> : <Sun size={15} />}
          </button>

          <Link
            to={pathFor("contact")}
            className="btn btn-primary ml-0.5 hidden h-9 min-h-0 px-3 sm:inline-flex"
          >
            <Sparkles size={13} /> <span className="hidden xl:inline">{t("common.hire")}</span>
            <span className="xl:hidden">{lang === "hi" ? "हायर" : "Hire"}</span>
          </Link>

          <Link
            to={pathFor("about")}
            className="relative ml-0.5 hidden rounded-[50px] min-[400px]:block"
            aria-label={t("nav.about")}
          >
            <img
              src={portrait}
              alt={profile.name}
              className="h-8 w-8 rounded-[50px] border border-[var(--border-strong)] object-cover object-top"
            />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-[50px] border-2 border-[var(--navbar)] bg-[#6BE3A2]" />
          </Link>
        </div>
      </div>
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-[linear-gradient(90deg,#6A0DAD,#C9A0FF,#FFD36A)] transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}

export function MobileDrawer({ open, onClose, active, theme, toggleTheme, onInstall, onAi, onCv, notify, online }) {
  const { t } = useLanguage();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusables = document.querySelectorAll(
          '[data-mobile-drawer] a[href], [data-mobile-drawer] button:not([disabled])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    const timer = setTimeout(() => closeRef.current?.focus(), 80);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
      <button
        type="button"
        className="drawer-overlay absolute inset-0 bg-[#12001B]/65 backdrop-blur-sm"
        onClick={onClose}
        aria-label={t("common.closeMenu")}
        tabIndex={-1}
      />
      <aside
        data-mobile-drawer
        className="drawer-panel sidebar-surface relative flex h-full w-[85%] max-w-[318px] flex-col overflow-y-auto border-r border-white/15 shadow-2xl"
      >
        <div className="pointer-events-none absolute -right-16 top-10 h-44 w-44 rounded-[50px] border border-white/8" />
        <div className="relative flex items-center justify-between px-5 pb-3 pt-5">
          <Link to={pathFor("overview")} onClick={onClose} aria-label={t("nav.overview")}>
            <Logo light />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-[5px] border border-white/15 bg-white/10 text-white transition-colors hover:border-[#FFD36A]/60 hover:text-[#FFD36A]"
            aria-label={t("common.closeMenu")}
          >
            <X size={15} />
          </button>
        </div>

        <div className="relative px-5">
          <AvailabilityPill light label={t("common.openProjects")} />
          <button
            type="button"
            onClick={() => {
              onClose();
              onAi();
            }}
            className="mt-3 flex w-full items-center gap-2.5 rounded-[5px] border border-[#FFD36A]/35 bg-[#FFD36A]/10 p-2.5 text-left transition-colors hover:border-[#FFD36A]/70 hover:bg-[#FFD36A]/15"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[50px] border border-[#FFD36A]/50 bg-[#24002F] text-[#FFD36A]">
              <Sparkles size={15} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[10.5px] font-extrabold leading-tight text-white">{t("ai.askJitendra")}</span>
              <span className="block truncate text-[8.5px] text-white/45">{t("ai.askSub")}</span>
            </span>
            <ArrowUpRight size={13} className="shrink-0 text-[#FFD36A]" />
          </button>
        </div>

        <div className="relative px-4 pt-5">
          <p className="eyebrow mb-2 px-1.5 text-[9px] text-white/35">{t("nav.yourSpace")}</p>
          <nav className="space-y-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const Icon = iconMap[item.icon] || Grid2X2;
              return (
                <Link
                  key={item.id}
                  to={pathFor(item.id)}
                  className="nav-item"
                  data-active={active === item.id}
                  onClick={onClose}
                  aria-current={active === item.id ? "page" : undefined}
                >
                  <Icon size={16} strokeWidth={1.9} className="shrink-0" />
                  <span>{t(`nav.${item.id}`)}</span>
                  {item.id === "work" && <span className="nav-count">{String(projects.length).padStart(2, "0")}</span>}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="relative px-4 pt-4">
          <div className="gold-surface relative overflow-hidden rounded-[5px] p-3.5">
            <StarMark size={46} className="pointer-events-none absolute -right-2 -top-2 text-[#24002F]/10" />
            <p className="font-display text-[19px] leading-[1.05] text-[#24002F]">{t("sidebar.idea")}</p>
            <p className="mt-1 text-[10px] font-semibold leading-snug text-[#24002F]/65">{t("contact.slots")} · Q3 2026</p>
            <Link
              to={pathFor("contact")}
              onClick={onClose}
              className="mt-2.5 inline-flex items-center gap-1.5 rounded-[50px] bg-[#24002F] px-2.5 py-1.5 text-[9.5px] font-extrabold text-white"
            >
              {t("common.startProject")} <ArrowRight size={11} />
            </Link>
          </div>
        </div>

        <div className="relative px-5 pt-4">
          <p className="eyebrow mb-2 text-[9px] text-white/35">{t("common.makeItYours")}</p>
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={onCv}
              className="inline-flex items-center justify-center gap-1.5 rounded-[5px] border border-white/15 bg-white/[.06] px-2 py-2 text-[9.5px] font-extrabold text-white/80 transition-colors hover:border-[#FFD36A]/50 hover:text-[#FFD36A]"
            >
              <Download size={11} /> {t("common.downloadCv")}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center justify-center gap-1.5 rounded-[5px] border border-white/15 bg-white/[.06] px-2 py-2 text-[9.5px] font-extrabold text-white/80 transition-colors hover:border-[#FFD36A]/50 hover:text-[#FFD36A]"
            >
              {theme === "light" ? <Moon size={11} /> : <Sun size={11} />}
              {theme === "light" ? t("common.darkMode") : t("common.lightMode")}
            </button>
          </div>
          <button
            type="button"
            onClick={onInstall}
            className="mt-1.5 flex w-full items-center justify-between rounded-[5px] border border-dashed border-white/20 px-2.5 py-2 text-[9.5px] font-bold text-white/60 transition-colors hover:border-[#FFD36A]/60 hover:text-[#FFD36A]"
          >
            <span className="inline-flex items-center gap-1.5">
              <ArrowDownToLine size={11} /> {t("common.installApp")}
            </span>
            <span className={`h-1.5 w-1.5 rounded-[50px] ${online ? "bg-[#6BE3A2]" : "bg-[#FF9A9A]"}`} />
          </button>
        </div>

        <div className="relative mt-auto px-4 pb-4 pt-5">
          <div className="flex items-center gap-2.5 border-t border-white/10 pt-3">
            <img
              src={portrait}
              alt={profile.name}
              className="h-9 w-9 rounded-[50px] border border-white/25 object-cover object-top"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[11.5px] font-extrabold leading-tight text-white">{profile.name}</p>
              <p className="truncate text-[9px] text-white/45">{t("brand.meta")}</p>
            </div>
            <Link
              to={pathFor("contact")}
              onClick={onClose}
              className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-white/15 bg-white/[.06] text-white/70"
              aria-label={t("nav.contact")}
            >
              <Mail size={12} />
            </Link>
          </div>
          <div className="mt-2.5 flex items-center justify-between">
            <LocalClock light compact />
            <span className="text-[8px] font-bold uppercase tracking-[0.1em] text-white/25">{t("common.pwaReady")}</span>
          </div>
          <div className="mt-2.5 flex items-center justify-between gap-2">
            <span className="text-[8px] font-extrabold uppercase tracking-[0.1em] text-white/35">{t("lang.label")}</span>
            <LanguageToggle variant="dark" />
          </div>
          <div className="mt-2.5">
            <SocialLinks light compact />
          </div>
        </div>
      </aside>
    </div>
  );
}

function NewsletterFooter({ notify }) {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [saved, setSaved] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      notify(t("footer.invalidEmail"));
      return;
    }
    setSaved(true);
    setEmail("");
    notify(t("footer.subscribed"));
  };
  return (
    <form onSubmit={submit} className="relative">
      <label htmlFor="footer-email" className="mb-2 block text-[9px] font-extrabold uppercase tracking-[0.14em] text-white/40">
        {t("footer.notes")}
      </label>
      <div className="flex gap-2">
        <input
          id="footer-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder={t("footer.emailPh")}
          className="min-w-0 flex-1 rounded-[5px] border border-white/15 bg-white/[.06] px-2.5 py-2 text-[11px] font-semibold text-white placeholder:text-white/35 focus:border-[#FFD36A]/60 focus:outline-none"
        />
        <button
          type="submit"
          className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-[5px] bg-[#FFD36A] text-[#24002F] transition-transform hover:-translate-y-0.5"
          aria-label="Subscribe to notes"
        >
          {saved ? <Check size={14} /> : <ArrowRight size={14} />}
        </button>
      </div>
    </form>
  );
}

export function Footer({ notify }) {
  const { t } = useLanguage();
  return (
    <footer className="dark-surface relative mt-5 overflow-hidden rounded-[5px] px-5 pb-4 pt-7 sm:px-7" aria-label="Footer">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-[50px] border border-white/5" />
      <div className="pointer-events-none absolute -right-6 -top-6 h-40 w-40 rounded-[50px] border border-[#FFD36A]/10" />
      <StarMark size={120} className="pointer-events-none absolute -bottom-8 right-4 text-white/[.035]" />
      <div className="relative grid gap-7 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-3 max-w-[270px] text-[11.5px] leading-relaxed text-white/55">
            {t("footer.about")}
          </p>
          <div className="mt-4 flex items-center gap-2">
            <AvailabilityPill light label={t("footer.available")} />
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="mb-2.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-white/35">{t("footer.explore")}</p>
          <ul className="space-y-1.5">
            {navItems.map((item) => (
              <li key={item.id}>
                <Link
                  to={pathFor(item.id)}
                  className="text-[11.5px] font-semibold text-white/65 transition-colors hover:text-[#FFD36A]"
                >
                  {t(`nav.${item.id}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="mb-2.5 text-[9px] font-extrabold uppercase tracking-[0.15em] text-white/35">{t("footer.elsewhere")}</p>
          <ul className="space-y-1.5">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-white/65 transition-colors hover:text-[#FFD36A]"
                >
                  {social.label}
                  <ArrowUpRight size={10} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="sm:col-span-2 lg:col-span-4">
          <NewsletterFooter notify={notify} />
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 rounded-[5px] border border-white/15 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-white/80 transition-colors hover:border-[#FFD36A]/50 hover:text-[#FFD36A]"
            >
              <Mail size={11} /> {profile.email}
            </a>
          </div>
        </div>
      </div>

      <div className="relative mt-7 flex flex-col gap-2 border-t border-white/10 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[9.5px] font-semibold text-white/35">
          © 2026 {profile.name}. {t("footer.rights")} · {profile.location}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <LocalClock light />
          <span className="hidden h-3 w-px bg-white/15 sm:block" />
          <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-[0.08em] text-white/35">
            <Download size={10} /> {t("footer.installable")}
          </span>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 text-[9px] font-extrabold uppercase tracking-[0.08em] text-white/50 transition-colors hover:text-[#FFD36A]"
          >
            {t("footer.backTop")} <ArrowUp size={10} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export function FuturisticNav({ active, onAi, aiOpen = false }) {
  const { lang, t } = useLanguage();
  const dockItems = navItems.filter((item) => ["overview", "work", "about", "contact"].includes(item.id));
  const leftItems = dockItems.slice(0, 2);
  const rightItems = dockItems.slice(2);
  const shortLabel = (item) =>
    item.id === "overview" ? t("nav.home") : item.id === "work" ? t("nav.work") : item.id === "about" ? t("nav.about") : t("nav.contact");

  const renderItem = (item) => {
    const Icon = iconMap[item.icon] || Grid2X2;
    const isActive = active === item.id;
    return (
      <Link
        key={item.id}
        to={pathFor(item.id)}
        aria-current={isActive ? "page" : undefined}
        className="future-item"
        data-active={isActive}
      >
        <span className="future-icon">
          <Icon size={18} strokeWidth={isActive ? 2.2 : 1.8} />
        </span>
        <span className="future-label">{shortLabel(item)}</span>
        {isActive && <span className="future-active-bar" aria-hidden="true" />}
      </Link>
    );
  };

  return (
    <nav className="future-dock-wrap lg:hidden" aria-label="Quick navigation">
      <div className="future-dock">
        <span className="future-dock-grain" aria-hidden="true" />
        <span className="future-dock-shine" aria-hidden="true" />
        <div className="future-group">{leftItems.map(renderItem)}</div>

        <div className="future-ai-slot">
          <span className="future-ai-halo" aria-hidden="true" />
          <button
            type="button"
            onClick={onAi}
            className="future-ai-orb"
            aria-label="Open AI Talk — chat with Jitendra's AI twin"
            aria-haspopup="dialog"
            aria-expanded={aiOpen}
          >
            <span className="future-ai-ring" aria-hidden="true" />
            <span className="future-ai-inner">
              <Sparkles size={22} strokeWidth={1.8} />
            </span>
            <span className="future-ai-dot" aria-hidden="true" />
          </button>
          <span className="future-ai-label">
            AI <span>{lang === "hi" ? "बात" : "Talk"}</span>
          </span>
        </div>

        <div className="future-group">{rightItems.map(renderItem)}</div>
      </div>
    </nav>
  );
}

export function CommandPalette({ open, onClose, navigate, onProject }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const pageResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    return navItems
      .filter((item) => !term || `${item.label} ${item.eyebrow}`.toLowerCase().includes(term))
      .map((item) => ({ type: "page", ...item }));
  }, [query]);

  const projectResults = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return [];
    return projects
      .filter((project) => `${project.title} ${project.category} ${project.tags.join(" ")}`.toLowerCase().includes(term))
      .slice(0, 4)
      .map((project) => ({ type: "project", id: project.id, label: project.title, eyebrow: `${project.category} · ${project.year}`, project }));
  }, [query]);

  const results = [...pageResults, ...projectResults];
  const safeIndex = Math.min(activeIndex, Math.max(results.length - 1, 0));

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActiveIndex(0);
    const timeout = setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      clearTimeout(timeout);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const activate = (result) => {
    onClose();
    if (result.type === "project") {
      navigate("work");
      setTimeout(() => onProject(result.project), 80);
    } else {
      navigate(result.id);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, results.length - 1));
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    }
    if (event.key === "Enter" && results[safeIndex]) {
      event.preventDefault();
      activate(results[safeIndex]);
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center bg-[#12001B]/60 px-3 pt-[10vh] backdrop-blur-sm" role="dialog" aria-modal="true" aria-label={t("common.searchAria")}>
      <button type="button" className="absolute inset-0 cursor-default" onClick={onClose} aria-label={t("common.close")} tabIndex={-1} />
      <div className="card relative z-10 w-full max-w-[560px] overflow-hidden !bg-[var(--card)] shadow-2xl">
        <div className="flex items-center gap-2.5 border-b border-[var(--border)] px-4">
          <Search size={16} className="shrink-0 text-[var(--primary)]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t("common.searchAria")}
            className="h-12 min-w-0 flex-1 bg-transparent text-[13px] font-semibold text-[var(--text)] outline-none placeholder:font-medium placeholder:text-[var(--muted)]"
            aria-label="Search"
          />
          <button type="button" onClick={onClose} className="grid h-6 w-6 place-items-center rounded-[5px] border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)]" aria-label={t("common.close")}>
            <X size={12} />
          </button>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <div className="px-3 py-7 text-center">
              <p className="font-display text-[20px]">Nothing here yet.</p>
              <p className="mt-1 text-[11px] text-[var(--text-secondary)]">Try “Vaani”, “brand” or “contact”.</p>
            </div>
          )}

          {pageResults.length > 0 && (
            <div>
              <p className="px-2.5 py-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)]">{t("nav.yourSpace")}</p>
              {pageResults.map((result) => {
                const globalIndex = results.findIndex((item) => item.type === "page" && item.id === result.id);
                const Icon = iconMap[result.icon] || Grid2X2;
                return (
                  <button
                    key={result.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(globalIndex)}
                    onClick={() => activate(result)}
                    className={`flex w-full items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-left transition-colors ${
                      safeIndex === globalIndex ? "bg-[var(--card-soft)]" : ""
                    }`}
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] border border-[var(--border)] bg-[var(--card)] text-[var(--primary)]">
                      <Icon size={13} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-extrabold">{t(`nav.${result.id}`)}</span>
                      <span className="block truncate text-[9.5px] text-[var(--muted)]">{result.eyebrow}</span>
                    </span>
                    <ArrowRight size={13} className="ml-auto text-[var(--muted)]" />
                  </button>
                );
              })}
            </div>
          )}

          {projectResults.length > 0 && (
            <div className="mt-1">
              <p className="px-2.5 py-1.5 text-[8.5px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)]">Projects</p>
              {projectResults.map((result) => {
                const globalIndex = results.findIndex((item) => item.type === "project" && item.id === result.id);
                return (
                  <button
                    key={result.id}
                    type="button"
                    onMouseEnter={() => setActiveIndex(globalIndex)}
                    onClick={() => activate(result)}
                    className={`flex w-full items-center gap-2.5 rounded-[5px] px-2.5 py-2 text-left transition-colors ${
                      safeIndex === globalIndex ? "bg-[var(--card-soft)]" : ""
                    }`}
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-[var(--deep-purple)] text-[var(--gold-accent)]">
                      <BriefcaseBusiness size={12} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-[12px] font-extrabold">{t(`nav.${result.id}`)}</span>
                      <span className="block truncate text-[9.5px] text-[var(--muted)]">{result.eyebrow}</span>
                    </span>
                    <ArrowUpRight size={13} className="ml-auto text-[var(--muted)]" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border)] px-3 py-2">
          <span className="text-[9px] font-bold text-[var(--muted)]">↑↓ to move · ↵ to open · esc to close</span>
          <span className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--border)] bg-[var(--card-soft)] px-1.5 py-0.5 text-[8.5px] font-extrabold text-[var(--text-secondary)]">
            <Command size={8} /> K
          </span>
        </div>
      </div>
    </div>
  );
}

export function MobileMenuButton({ onClick }) {
  return (
    <button type="button" onClick={onClick} className="icon-btn h-9 w-9" aria-label="Open menu">
      <Menu size={16} />
    </button>
  );
}

export function CalendarIcon({ className = "" }) {
  return <CalendarClock size={16} className={className} />;
}
