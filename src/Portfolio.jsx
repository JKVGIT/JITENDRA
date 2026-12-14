import { useCallback, useEffect, useRef, useState } from "react";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { Star, WifiOff, X } from "lucide-react";
import { awards, education, experience, navItems, profile, projects, skills, tools } from "./data/portfolio.js";
import { legacyHashToPath, pageFromPath, pathFor } from "./routes.js";
import { CommandPalette, Footer, FuturisticNav, MobileDrawer, Sidebar, Topbar } from "./components/Layout.jsx";
import AiChat from "./components/AiChat.jsx";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import Overview from "./pages/Overview.jsx";
import Work from "./pages/Work.jsx";
import About from "./pages/About.jsx";
import Journey from "./pages/Journey.jsx";
import Contact from "./pages/Contact.jsx";

const validPages = new Set(navItems.map((item) => item.id));

function buildResumeHtml() {
  const roles = experience
    .map(
      (role) => `
      <div class="role">
        <div class="role-head">
          <div><h3>${role.title}</h3><p class="company">${role.company} · ${role.location}</p></div>
          <span class="period">${role.period}</span>
        </div>
        <p>${role.summary}</p>
        <ul>${role.highlights.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>`
    )
    .join("");

  const learning = education
    .map((item) => `<li><strong>${item.title}</strong> — ${item.company} <span class="muted">(${item.period})</span></li>`)
    .join("");

  const toolkit = tools.map((tool) => `<span class="chip">${tool}</span>`).join("");
  const awardsList = awards
    .map((award) => `<li>${award.title} — ${award.org}, ${award.year}</li>`)
    .join("");
  const skillsList = skills
    .map((skill) => `<li><strong>${skill.name}</strong> — ${skill.note}</li>`)
    .join("");

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"/><meta name="viewport" content="width=device-width,initial-scale=1"/>
<title>${profile.name} — ${profile.role}</title>
<style>
:root{--p:#24002F;--purple:#6A0DAD;--lav:#EBD9FF;--gold:#FFD36A;--muted:#6B5678}
*{box-sizing:border-box}body{margin:0;background:#F7F1FD;color:var(--p);font-family:'Poppins',sans-serif;font-size:12px;line-height:1.6}
.sheet{max-width:860px;margin:24px auto;background:#fff;border:1px solid #DCC4F5;border-radius:5px;padding:40px}
header{display:flex;justify-content:space-between;gap:20px;border-bottom:2px solid var(--p);padding-bottom:18px}
.name{font-family:Poppins,sans-serif;font-size:38px;line-height:1;letter-spacing:-1px;margin:0}
.role{color:var(--purple);font-weight:800;font-size:11px;text-transform:uppercase;letter-spacing:.14em;margin:8px 0 0}
.contact{text-align:right;font-size:11px;color:var(--muted)}.contact strong{display:block;color:var(--p);font-size:12px}
.badge{display:inline-block;background:var(--gold);border-radius:50px;padding:3px 10px;font-size:9px;font-weight:800;margin-top:8px}
h2{font-family:Poppins,sans-serif;font-size:20px;margin:24px 0 10px;letter-spacing:-.3px;display:flex;align-items:center;gap:8px}
h2:before{content:"";height:2px;width:16px;background:var(--gold)}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.card{border:1px solid #E7D7F7;border-radius:5px;padding:12px;background:#FBF7FF}
.role{padding:12px 0;border-bottom:1px solid #EADCF7}.role:last-child{border:0}
.role-head{display:flex;justify-content:space-between;gap:12px}.role h3{margin:0;font-size:13px}
.company{margin:2px 0 0;color:var(--purple);font-weight:800;font-size:10px}
.period{font-size:9px;font-weight:800;text-transform:uppercase;color:var(--muted);white-space:nowrap}
ul{margin:6px 0 0;padding-left:16px}li{margin:2px 0}
.chip{display:inline-block;border:1px solid #DCC4F5;background:#F7EEFF;border-radius:5px;padding:2px 7px;font-size:9px;font-weight:700;margin:2px}
footer{margin-top:24px;border-top:1px solid #DCC4F5;padding-top:10px;font-size:9px;color:var(--muted);display:flex;justify-content:space-between}
.print{position:fixed;right:18px;top:18px;background:#24002F;color:#fff;border:0;border-radius:5px;padding:10px 14px;font-weight:800;font-size:11px;cursor:pointer}
.muted{color:var(--muted)}
@media print{.print{display:none}body{background:#fff}.sheet{margin:0;border:0;padding:24px}}
</style></head>
<body>
<button class="print" onclick="window.print()">Print / Save as PDF</button>
<div class="sheet">
<header>
  <div>
    <h1 class="name">${profile.name}</h1>
    <p class="role">${profile.role}</p>
    <span class="badge">Available for select projects · Q3 2026</span>
  </div>
  <div class="contact">
    <strong>${profile.email}</strong>
    ${profile.location}<br/>${profile.timezone} · Portfolio 2026<br/>
    dribbble.com · linkedin.com · github.com
  </div>
</header>
<h2>Profile</h2>
<p>${profile.intro}</p>
<div class="card"><strong>Currently:</strong> ${profile.currentFocus} &nbsp;·&nbsp; <strong>Working style:</strong> Async first, weekly demos, documentation included.</div>
<h2>Experience</h2>
${roles}
<h2>Capabilities</h2>
<div class="grid">
  <div><ul>${skillsList}</ul></div>
  <div><div class="muted" style="font-weight:800;font-size:10px;text-transform:uppercase;letter-spacing:.1em;margin-bottom:5px">Tools</div>${toolkit}</div>
</div>
<div class="grid" style="margin-top:12px">
  <div class="card"><strong style="font-size:11px">Education</strong><ul>${learning}</ul></div>
  <div class="card"><strong style="font-size:11px">Recognition</strong><ul>${awardsList}</ul></div>
</div>
<footer><span>${profile.name} · ${profile.location}</span><span>Made with care · Updated 2026</span></footer>
</div>
</body></html>`;
}

function Toast({ toast, onClose }) {
  if (!toast) return null;
  return (
    <div className="toast-in fixed bottom-[124px] left-3 right-3 z-[75] sm:left-auto sm:right-5 sm:w-[350px] lg:right-5 lg:w-[360px] lg:bottom-5">
      <div className="dark-surface flex items-start gap-2.5 rounded-[5px] p-3 shadow-2xl">
        <span className="grid h-7 w-7 shrink-0 place-items-center rounded-[5px] bg-[#FFD36A] text-[#24002F]">
          <Star size={13} className="fill-current" />
        </span>
        <p className="flex-1 text-[11px] font-semibold leading-relaxed text-white">{toast.message}</p>
        <button type="button" onClick={onClose} className="grid h-5 w-5 shrink-0 place-items-center rounded-[5px] text-white/40 hover:text-white" aria-label="Dismiss notification">
          <X size={12} />
        </button>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const location = useLocation();
  const routerNavigate = useNavigate();
  const { lang } = useLanguage();
  const page = pageFromPath(location.pathname) || "overview";
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("jitendra-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [searchOpen, setSearchOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const [toast, setToast] = useState(null);
  const [online, setOnline] = useState(() => (typeof navigator === "undefined" ? true : navigator.onLine));
  const [installPrompt, setInstallPrompt] = useState(null);
  const toastTimer = useRef(null);

  const notify = useCallback((message) => {
    setToast({ message, id: Date.now() });
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  useEffect(() => () => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("jitendra-theme", theme);
    } catch {
      /* storage may be unavailable */
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#180020" : "#24002F");
  }, [theme]);

  // Real browser routes: old #page links and static-host 404 fallbacks resolve to clean paths.
  useEffect(() => {
    const upgradeLegacyRoute = () => {
      const legacyPath = legacyHashToPath(window.location.hash);
      const redirected = new URLSearchParams(window.location.search).get("redirect");
      const redirectedId = redirected ? pageFromPath(redirected.split("?")[0].split("#")[0]) : null;
      const target = redirectedId ? pathFor(redirectedId) : legacyPath;
      if (target) routerNavigate(target, { replace: true });
    };
    upgradeLegacyRoute();
    window.addEventListener("hashchange", upgradeLegacyRoute);
    return () => window.removeEventListener("hashchange", upgradeLegacyRoute);
  }, [routerNavigate]);

  // Every route change closes overlays, resets scroll and updates the document title.
  useEffect(() => {
    setActiveProject(null);
    setSearchOpen(false);
    setDrawerOpen(false);
    setAiOpen(false);
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  useEffect(() => {
    const labels = {
      overview: lang === "hi" ? "अवलोकन" : "Overview",
      work: lang === "hi" ? "चुनिंदा काम" : "Selected work",
      about: lang === "hi" ? "परिचय" : "About",
      journey: lang === "hi" ? "सफ़र" : "Journey",
      contact: lang === "hi" ? "संपर्क" : "Contact",
    };
    const brand = lang === "hi" ? "जितेंद्र वर्मा — को-फ़ाउंडर और CDXO" : "JITENDRA VERMA — Co-Founder & CDXO";
    document.title = page === "overview" ? brand : `${labels[page]} · ${lang === "hi" ? "जितेंद्र वर्मा" : "JITENDRA VERMA"}`;
  }, [page, lang]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    const goOnline = () => {
      setOnline(true);
      notify("Back online. Everything is synced.");
    };
    const goOffline = () => {
      setOnline(false);
      notify("You're offline — the app still works from your device.");
    };
    window.addEventListener("online", goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online", goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, [notify]);

  useEffect(() => {
    const promptHandler = (event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    const installedHandler = () => {
      setInstallPrompt(null);
      notify("Portfolio installed. It's yours now.");
    };
    window.addEventListener("beforeinstallprompt", promptHandler);
    window.addEventListener("appinstalled", installedHandler);
    if ("serviceWorker" in navigator && window.location.protocol.startsWith("http")) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        /* service worker is optional outside the deployed build */
      });
    }
    return () => {
      window.removeEventListener("beforeinstallprompt", promptHandler);
      window.removeEventListener("appinstalled", installedHandler);
    };
  }, [notify]);

  const navigate = useCallback(
    (id) => {
      const target = validPages.has(id) ? id : "overview";
      const path = pathFor(target);
      if (location.pathname !== path) {
        routerNavigate(path);
      }
      setActiveProject(null);
      setSearchOpen(false);
      setDrawerOpen(false);
      setAiOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [location.pathname, routerNavigate]
  );

  const installApp = useCallback(async () => {
    const standalone =
      window.matchMedia?.("(display-mode: standalone)")?.matches || window.navigator.standalone === true;
    if (standalone) {
      notify("You're already using the installed portfolio app.");
      return;
    }
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice?.outcome === "accepted") notify("Installing portfolio — see you on the home screen.");
      setInstallPrompt(null);
      return;
    }
    notify("To install: open your browser menu and choose “Add to Home screen” or “Install app”.");
  }, [installPrompt, notify]);

  const downloadCv = useCallback(() => {
    const blob = new Blob([buildResumeHtml()], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Jitendra-Verma-CV.html";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    notify("CV downloaded. It also prints beautifully as a PDF.");
  }, [notify]);

  const openProject = useCallback((project) => setActiveProject(project), []);
  const closeProject = useCallback(() => setActiveProject(null), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const openAi = useCallback(() => {
    setDrawerOpen(false);
    setSearchOpen(false);
    setActiveProject(null);
    setAiOpen(true);
  }, []);
  const closeAi = useCallback(() => setAiOpen(false), []);

  const nextProject = useCallback((project) => {
    const index = projects.findIndex((item) => item.id === project.id);
    setActiveProject(projects[(index + 1) % projects.length]);
  }, []);

  const pageProps = { navigate, onCv: downloadCv, notify, dark: theme === "dark" };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <Sidebar
        active={page}
        onInstall={installApp}
        online={online}
        currentProjectCount={String(projects.length).padStart(2, "0")}
      />

      <div className="min-h-screen lg:pl-[258px]">
        <Topbar
          active={page}
          theme={theme}
          toggleTheme={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
          onSearch={() => setSearchOpen(true)}
          onInstall={installApp}
          onAi={openAi}
          onMenu={() => setDrawerOpen(true)}
          online={online}
        />

        <main className="relative overflow-hidden px-3 pb-32 pt-3 sm:px-5 sm:pt-4 lg:px-6 lg:pb-5">
          <div className="page-glow pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-90" />
          <div className="relative mx-auto max-w-[1450px]">
            <Routes>
              <Route
                path="/"
                element={<Overview navigate={navigate} onOpenProject={openProject} onCv={downloadCv} dark={theme === "dark"} />}
              />
              <Route path="/work" element={<Work navigate={navigate} onOpenProject={openProject} />} />
              <Route path="/about" element={<About navigate={navigate} onCv={downloadCv} notify={notify} />} />
              <Route path="/journey" element={<Journey navigate={navigate} onCv={downloadCv} />} />
              <Route path="/contact" element={<Contact navigate={navigate} notify={notify} />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>

            <Footer notify={notify} />
          </div>
        </main>

        {!online && (
          <div className="fixed bottom-[122px] left-3 z-30 flex items-center gap-1.5 rounded-[5px] border border-[#f0c0cb] bg-[#fff0f3] px-2.5 py-1.5 text-[10px] font-extrabold text-[#b03a55] shadow-lg">
            <WifiOff size={11} /> Offline — cached & ready
          </div>
        )}
      </div>

      <FuturisticNav active={page} onAi={openAi} aiOpen={aiOpen} />

      <MobileDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        active={page}
        theme={theme}
        toggleTheme={() => setTheme((current) => (current === "light" ? "dark" : "light"))}
        onInstall={installApp}
        onAi={openAi}
        onCv={downloadCv}
        notify={notify}
        online={online}
      />
      <CommandPalette open={searchOpen} onClose={closeSearch} navigate={navigate} onProject={openProject} />
      <AiChat
        open={aiOpen}
        onClose={closeAi}
        navigate={navigate}
        onProject={openProject}
        onCv={downloadCv}
        notify={notify}
      />
      <ProjectModal
        project={activeProject}
        onClose={closeProject}
        onNext={nextProject}
        onContact={() => navigate("contact")}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
