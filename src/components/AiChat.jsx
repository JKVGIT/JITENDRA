import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  CornerDownLeft,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Star,
  Trash2,
  UserRound,
  Wrench,
  X,
} from "lucide-react";
import { profile, projects, skills, tools } from "../data/portfolio.js";
import { useLanguage } from "../i18n/LanguageContext.jsx";
import { StarMark } from "./ui.jsx";

const STORE_KEY = "JITENDRA-ai-chat-v1";
const MAX_MESSAGES = 48;

const enPrompts = [
  { label: "Best work?", prompt: "Show me JITENDRA's best work" },
  { label: "Available?", prompt: "Is JITENDRA available for a new project?" },
  { label: "Services", prompt: "What services do you offer?" },
  { label: "Pricing", prompt: "How much does a project cost?" },
  { label: "Contact", prompt: "How can I contact JITENDRA?" },
];

const hiPrompts = [
  { label: "सबसे अच्छा काम?", prompt: "जितेंद्र का सबसे अच्छा काम दिखाइए" },
  { label: "उपलब्ध?", prompt: "क्या जितेंद्र नए प्रोजेक्ट के लिए उपलब्ध हैं?" },
  { label: "सेवाएँ", prompt: "आप कौन सी सेवाएँ देते हैं?" },
  { label: "कीमत", prompt: "एक प्रोजेक्ट की कीमत कितनी है?" },
  { label: "संपर्क", prompt: "जितेंद्र से संपर्क कैसे करें?" },
];

const fallbackCareers = [
  { label: "Open the work page", type: "page", page: "work" },
  { label: "Start a project", type: "page", page: "contact" },
];

function timeNow() {
  return new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit" }).format(new Date());
}

function localTime() {
  return new Intl.DateTimeFormat("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Kolkata",
  }).format(new Date());
}

function welcomeMessage(t, lang) {
  return {
    id: "ai-welcome",
    role: "ai",
    text: t("ai.welcome"),
    actions: [
      { label: lang === "hi" ? "चुनिंदा काम देखें" : "Explore selected work", type: "page", page: "work" },
      { label: lang === "hi" ? "उपलब्धता देखें" : "Check availability", type: "page", page: "contact" },
    ],
    time: timeNow(),
  };
}

function buildHindiReply(rawInput) {
  const input = rawInput.toLowerCase();
  const has = (...terms) => terms.some((term) => input.includes(term));
  const named = projects.find((project) => input.includes(project.title.toLowerCase()));
  const hiActions = {
    work: { label: "सारा काम देखें", type: "page", page: "work" },
    services: { label: "सेवाएँ और दाम देखें", type: "page", page: "about" },
    contact: { label: "संपर्क फ़ॉर्म खोलें", type: "page", page: "contact" },
    email: { label: "सीधे ईमेल करें", type: "email" },
    journey: { label: "सफ़र देखें", type: "page", page: "journey" },
  };

  if (named) {
    return {
      text: `${named.title} — ${named.subtitle}\n\nजितेंद्र की भूमिका: ${named.role} · ${named.duration}. ${named.summary}\n\nनतीजे: ${named.metrics.map((m) => `${m.value} ${m.label}`).join(" · ")}.`,
      actions: [{ label: `${named.title} केस स्टडी खोलें`, type: "project", projectId: named.id }, hiActions.work],
    };
  }
  if (has("कीमत", "दाम", "बजट", "कितना", "चार्ज", "फ़ीस", "pricing")) {
    return {
      text: "हर प्रोजेक्ट साफ़ स्कोप के साथ शुरू होता है:\n\n• UI/UX डिज़ाइन — ₹1,20,000 से\n• ब्रांडिंग — ₹90,000 से\n• मोशन और वीडियो — ₹80,000 से\n• क्रिएटिव डायरेक्शन पार्टनरशिप — ₹1,00,000 / महीना से\n\n20 मिनट की बातचीत के बाद एक साफ़ स्कोप, टाइमलाइन और एक ही नंबर मिलता है।",
      actions: [hiActions.services, hiActions.contact],
    };
  }
  if (has("सेवा", "सर्विस", "क्या करते", "ऑफर", "service")) {
    return {
      text: "काम करने के चार तरीके:\n\n• UI/UX — रिसर्च, फ़्लो और कन्वर्ट करने वाले इंटरफ़ेस\n• ब्रांडिंग — रणनीति, आइडेंटिटी और गाइडलाइंस\n• मोशन और वीडियो — फ़िल्में, रील्स, एडिट और कलर\n• क्रिएटिव डायरेक्शन — हर महीने की साझेदारी\n\nज़्यादातर प्रोजेक्ट ₹80,000 से शुरू होते हैं।",
      actions: [hiActions.services, hiActions.contact],
    };
  }
  if (has("उपलब्ध", "फ्री", "हायर", "काम शुरू", "स्लॉट", "वक्त", "available", "hire")) {
    return {
      text: "हाँ — जितेंद्र चुनिंदा प्रोजेक्ट के लिए उपलब्ध हैं। Q3 2026 के लिए दो प्रोजेक्ट स्लॉट और एक फोकस्ड स्प्रिंट का स्लॉट खुला है।\n\nज़्यादातर काम एक छोटे डिस्कवरी हफ़्ते से शुरू होता है, फिर साप्ताहिक रिव्यू के साथ दो से छह हफ़्ते का फ़ेज़।",
      actions: [hiActions.contact, hiActions.email],
    };
  }
  if (has("काम", "प्रोजेक्ट", "पोर्टफोलियो", "केस", "क्या बनाया", "work", "project")) {
    return {
      text: "हाल का चुनिंदा काम:\n\n• Vaani — AI वॉइस जर्नल, UI/UX + ब्रांड + मोशन\n• Bloom — वेलनेस ब्रांड और साइट (+32% बुकिंग्स)\n• Kite — शांत इन्वेस्टिंग डैशबोर्ड\n• Masala House — ब्रांड आइडेंटिटी, पैकेजिंग और ब्रांड फ़िल्म (+44% रेवेन्यू)\n• Orbit — क्रिएटर एनालिटिक्स\n• The Daily Edit — एडिटोरियल प्लेटफ़ॉर्म\n\nहर प्रोजेक्ट में पूरी चुनौती → अप्रोच → नतीजे की कहानी है।",
      actions: [hiActions.work, { label: "Vaani खोलें", type: "project", projectId: "vaani" }],
    };
  }
  if (has("संपर्क", "ईमेल", "बात", "मीटिंग", "कॉल", "contact", "email")) {
    return {
      text: `संपर्क फ़ॉर्म भरना सबसे आसान रास्ता है — संदेश सीधे जितेंद्र के पास ${profile.email} पर पहुँचता है।\n\nआमतौर पर एक कार्यदिवस (IST) में जवाब मिलता है। पूरी ब्रीफ़ ज़रूरी नहीं; समस्या के बारे में तीन ईमानदार वाक्य काफ़ी हैं।`,
      actions: [hiActions.contact, hiActions.email],
    };
  }
  if (has("कहाँ", "लोकेशन", "मुंबई", "समय", "टाइमज़ोन", "location", "time")) {
    return {
      text: `जितेंद्र मुंबई, भारत में हैं — IST (GMT+5:30)। वहाँ अभी ${localTime()} बजे हैं।\n\nयूरोपीय टीमों के लिए दो ओवरलैप विंडो और अमेरिकी पश्चिमी तट के लिए एक सुबह की विंडो रहती है। फ़ैसले लिखित में दर्ज होते हैं।`,
      actions: [hiActions.contact, hiActions.journey],
    };
  }
  if (has("जितेंद्र कौन", "परिचय", "कौन हैं", "बारे", "about", "who")) {
    return {
      text: "जितेंद्र वर्मा मुंबई के एक क्रिएटिव स्टूडियो के को-फ़ाउंडर और CDXO हैं। डिज़ाइन, वीडियो और टेक्नोलॉजी मिलाकर वे ऐसे डिजिटल अनुभव बनाते हैं जो जोड़ते हैं और कन्वर्ट करते हैं।\n\nउनका सफ़र मोशन और वीडियो एडिटिंग से ब्रांडिंग और UI/UX तक, फिर क्रिएटिव डायरेक्शन तक गया।",
      actions: [{ label: "लंबी कहानी पढ़ें", type: "page", page: "about" }, hiActions.journey],
    };
  }
  return {
    text: "मुझे यह सवाल पूरी तरह समझ नहीं आया।\n\nमैं जितेंद्र के चुनिंदा काम, सेवाओं, स्किल्स, कीमत, प्रोसेस और उपलब्धता के बारे में सबसे अच्छा जवाब दे सकता हूँ। अपने प्रोजेक्ट के लिए सीधा संदेश भेजना सबसे ईमानदार रास्ता है।",
    actions: [hiActions.work, hiActions.contact, hiActions.email],
  };
}

function readStoredMessages() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return null;
    const valid = parsed.filter(
      (message) => message && typeof message.text === "string" && (message.role === "ai" || message.role === "user")
    );
    return valid.length ? valid.slice(-MAX_MESSAGES) : null;
  } catch {
    return null;
  }
}

function projectReply(project) {
  const others = projects.filter((item) => item.id !== project.id).slice(0, 2);
  return {
    text: `${project.title} — ${project.subtitle}\n\nHis role: ${project.role} — ${project.duration}. ${project.summary}\n\nOutcome: ${project.metrics
      .map((metric) => `${metric.value} ${metric.label}`)
      .join(" · ")}.`,
    actions: [
      { label: `Open ${project.title} case study`, type: "project", projectId: project.id },
      { label: "Browse all six projects", type: "page", page: "work" },
      ...(others.length ? [{ label: `What about ${others[0].title}?`, type: "ask", prompt: `Tell me about ${others[0].title}` }] : []),
    ],
  };
}

function buildReply(rawInput, lang = "en") {
  if (lang === "hi") return buildHindiReply(rawInput);
  const input = rawInput.toLowerCase().trim();
  const has = (...terms) => terms.some((term) => input.includes(term));
  const namedProject = projects.find(
    (project) => input.includes(project.title.toLowerCase()) || input.includes(project.id)
  );
  const askedAboutAi = has("you are", "who are you", "are you ai", "your name", "this chat", "chatbot", "bot");

  if (askedAboutAi) {
    return {
      text:
        "I'm JITENDRA's AI twin — a small local assistant built into this portfolio. I know his selected projects, services, process, rates and availability. I'm not the real JITENDRA, so anything I can't answer ends up in a real email to him.",
      actions: [
        { label: "About the real JITENDRA", type: "page", page: "about" },
        { label: "Email him directly", type: "email" },
      ],
    };
  }

  if (/^(hi|hey|hello|namaste|hola|yo|good (morning|afternoon|evening))\b[!. ]*$/.test(input) || has("namaste JITENDRA", "hey JITENDRA", "hi JITENDRA")) {
    return {
      text: `Hello! Nice to meet you.\n\nI can help you explore JITENDRA's work, understand his process, check whether he's free for a new project, or connect you with him. What brings you here?`,
      actions: [
        { label: "Show the best work", type: "ask", prompt: "Show me the best work" },
        { label: "Is he available?", type: "ask", prompt: "Are you available for a project?" },
      ],
    };
  }

  if (has("service", "offer", "what do you do", "help with", "capabilit", "specialise", "specialize")) {
    return {
      text: `Four ways to work together:\n\n• UI/UX design — research, flows and interfaces that convert\n• Branding — strategy, identity systems and guidelines\n• Motion & video — brand films, reels, product motion, edit and colour\n• Creative direction — a monthly partnership across all of the above\n\nMost projects start at ₹80,000 and are scoped after a short intro call.`,
      actions: [
        { label: "See services & rates", type: "page", page: "about" },
        { label: "Start a project", type: "page", page: "contact" },
      ],
    };
  }

  if (has("price", "pricing", "cost", "budget", "rate", "fee", "charge", "how much", "kitna", "paisa", "quote", "pakka")) {
    return {
      text: `Every engagement is scoped clearly. Current starting points:\n\n• UI/UX design — from ₹1,20,000\n• Branding & identity — from ₹90,000\n• Motion & video — from ₹80,000\n• Creative direction partnership — from ₹1,00,000 / month\n\nAfter a 20-minute intro call you get one clear scope, timeline and number — no opaque hourly maths.`,
      actions: [
        { label: "See services on About", type: "page", page: "about" },
        { label: "Request a quote", type: "page", page: "contact" },
      ],
    };
  }

  if (has("hire", "available", "availability", "freelance", "collab", "book", "slot", "start a project", "kaam", "kaam karna", "free ho")) {
    return {
      text: `${profile.availability}. ${profile.availabilityDetail}.\n\nHe takes on two new partners each quarter and keeps one slot for a focused sprint. Most projects start with a short discovery week, then weekly demos — async first, no mystery meetings.`,
      actions: [
        { label: "Start a project", type: "page", page: "contact" },
        { label: "Email JITENDRA", type: "email" },
        { label: "Check his experience", type: "page", page: "journey" },
      ],
    };
  }

  if (namedProject) return projectReply(namedProject);

  if (has("best work", "show me work", "projects", "portfolio", "case stud", "what have you built", "selected work", "kaam dikha", "samples")) {
    return {
      text: `His selected work spans brand, UI/UX and motion:\n\n• Vaani — AI voice journal, UI/UX + brand + motion (retention 2.1×)\n• Bloom — wellness brand, identity + digital + art direction (+32% bookings)\n• Kite — a calmer investing dashboard (12k weekly actives)\n• Masala House — heritage spice identity, packaging + brand film (+44% revenue)\n• Orbit — creator analytics with data-viz motion\n• The Daily Edit — an editorial platform built for reading\n\nEach one has a full challenge → approach → outcome story.`,
      actions: [
        { label: "Browse all work", type: "page", page: "work" },
        { label: "Open Vaani", type: "project", projectId: "vaani" },
        { label: "Open Kite", type: "project", projectId: "kite" },
      ],
    };
  }

  if (has("skill", "stack", "tech", "tool", "react", "figma", "code", "frontend", "design system", "what do you do", "capabilit")) {
    return {
      text: `JITENDRA is a Co-Founder & CDXO — a creative leader working across design, video and technology.\n\nCore skills: ${skills
        .map((skill) => `${skill.name} (${skill.value}%)`)
        .join(", ")}.\n\nDaily toolkit: ${tools.slice(0, 9).join(", ")}. He leads the creative vision and stays hands-on — from Figma systems to After Effects and Premiere timelines, plus production web builds when needed.`,
      actions: [
        { label: "See the toolkit", type: "page", page: "about" },
        { label: "View proof in the work", type: "page", page: "work" },
      ],
    };
  }

  if (has("experience", "journey", "career", "years", "background", "resume", "cv", "worked at", "professional")) {
    return {
      text:
        "Eight years across motion, branding, UI/UX and creative leadership. Currently Co-Founder & CDXO of an independent studio (2024 → now), after creative-directing at Studio Bloom and leading UI/UX & brand at Kite Finance. He started as a motion designer and video editor at Paperplane Digital.\n\n14 launches independently, 4 retained creative partners, 12 awards.",
      actions: [
        { label: "Download his CV", type: "cv" },
        { label: "Walk the timeline", type: "page", page: "journey" },
      ],
    };
  }

  if (has("contact", "email", "mail", "reach", "call", "talk", "meeting", "reply", "connect", "baat")) {
    return {
      text: `The easiest way is a short brief through the contact page — it reaches JITENDRA directly at ${profile.email}.\n\nReplies usually land within one working day (IST). You don't need a finished deck; three honest sentences about the problem are enough.`,
      actions: [
        { label: "Open the contact form", type: "page", page: "contact" },
        { label: "Email directly", type: "email" },
      ],
    };
  }

  if (has("where", "location", "based", "mumbai", "city", "timezone", "time zone", "istan", "time")) {
    return {
      text: `JITENDRA is based in Mumbai, India — IST (GMT+5:30). It's about ${localTime()} there right now.\n\nHe keeps overlap windows for European teams and one early window for the US west coast, with decisions documented in writing.`,
      actions: [
        { label: "Say hello", type: "page", page: "contact" },
        { label: "About the studio", type: "page", page: "about" },
      ],
    };
  }

  if (has("who is", "about JITENDRA", "background story", "your story", "about him", "kon ho", "kon hai")) {
    return {
      text:
        "JITENDRA VERMA is Co-Founder & CDXO of a Mumbai-based creative studio. He blends design, video and technology to craft high-converting digital experiences that captivate and convert.\n\nHis path ran from motion design and video editing into branding and UI/UX, then creative direction. Today he leads a small studio and stays hands-on across brand systems, interfaces, motion and launch films.",
      actions: [
        { label: "Read the longer story", type: "page", page: "about" },
        { label: "See the timeline", type: "page", page: "journey" },
      ],
    };
  }

  if (has("process", "how do you work", "steps", "work together", "timeline", "how long", "duration")) {
    return {
      text:
        "Four simple steps: Listen → Shape → Make → Hand over.\n\nDiscovery and strategy come first, then a two-to-six week design, brand or motion phase with a weekly review. Video work includes scripting, edit, sound and colour. You always know what's next and where decisions live — async-first, with recorded walkthroughs.",
      actions: [
        { label: "See the process", type: "page", page: "work" },
        { label: "Start a project", type: "page", page: "contact" },
      ],
    };
  }

  if (has("thank", "thanks", "great", "cool", "nice", "awesome", "shukriya", "dhanyavad")) {
    return {
      text:
        "Anytime! If you'd like the real JITENDRA's take on your project, the contact form lands straight in his inbox. He's genuinely good at the messy first conversation.",
      actions: [
        { label: "Start a conversation", type: "page", page: "contact" },
        { label: "Email him", type: "email" },
      ],
    };
  }

  if (has("dark mode", "theme", "light mode", "install", "app", "offline", "pwa")) {
    return {
      text:
        "This portfolio is a full PWA. Use the sun/moon icon in the navbar to switch themes, and the download icon to install it. Once installed, the service worker keeps the latest pages available even when you're offline.",
      actions: fallbackCareers,
    };
  }

  return {
    text: `I'm not certain I got that one right.\n\nI'm best at questions about JITENDRA's selected work, services, skills, pricing, process and availability. For anything specific to your project, a direct message is the honest answer — he replies within a working day.`,
    actions: [
      { label: "Browse the work", type: "page", page: "work" },
      { label: "Ask JITENDRA directly", type: "page", page: "contact" },
      { label: "Email him", type: "email" },
    ],
  };
}

function AiAvatar({ size = 28 }) {
  return (
    <span
      className="relative grid shrink-0 place-items-center rounded-[50px] border border-[#FFD36A]/60 bg-[linear-gradient(145deg,#24002F,#6A0DAD)] text-[#FFD36A]"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <StarMark size={Math.round(size * 0.46)} />
    </span>
  );
}

function TypingIndicator() {
  const { t } = useLanguage();
  return (
    <div className="flex items-end gap-2">
      <AiAvatar size={26} />
      <div className="ai-bubble ai-bubble-ai flex items-center gap-1.5 px-3 py-2.5" aria-label="AI is typing">
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            className="ai-typing-dot h-1.5 w-1.5 rounded-[50px] bg-[var(--primary)]"
            style={{ animationDelay: `${dot * 160}ms` }}
          />
        ))}
        <span className="ml-1 text-[9px] font-bold text-[var(--muted)]">{t("ai.thinking")}</span>
      </div>
    </div>
  );
}

export default function AiChat({ open, onClose, navigate, onProject, onCv, notify }) {
  const { t, lang } = useLanguage();
  const starterPrompts = lang === "hi" ? hiPrompts : enPrompts;
  const [messages, setMessages] = useState(() => readStoredMessages() || [welcomeMessage(t, lang)]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => inputRef.current?.focus(), 180);
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, [open, onClose]);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    setMessages((current) => {
      if (current.length <= 1 && current[0]?.id === "ai-welcome") return [welcomeMessage(t, lang)];
      return current;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(messages.slice(-MAX_MESSAGES)));
    } catch {
      /* storage may be unavailable */
    }
  }, [messages]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, 80);
    return () => clearTimeout(timer);
  }, [messages, typing, open]);

  const runAction = (action) => {
    if (action.type === "page") {
      onClose();
      navigate(action.page);
      return;
    }
    if (action.type === "project") {
      const project = projects.find((item) => item.id === action.projectId);
      if (project) {
        onClose();
        onProject(project);
      }
      return;
    }
    if (action.type === "email") {
      window.location.href = `mailto:${profile.email}?subject=Project%20enquiry%20via%20AI%20Talk`;
      return;
    }
    if (action.type === "cv") {
      onCv();
      return;
    }
    if (action.type === "ask") {
      sendMessage(action.prompt);
    }
  };

  const sendMessage = (raw) => {
    const value = (raw ?? input).trim();
    if (!value || typing) return;
    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: value,
      time: timeNow(),
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setTyping(true);
    clearTimeout(timerRef.current);
    const reply = buildReply(value, lang);
    timerRef.current = setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          id: `ai-${Date.now()}`,
          role: "ai",
          text: reply.text,
          actions: reply.actions || [],
          time: timeNow(),
        },
      ]);
      setTyping(false);
    }, 680 + Math.random() * 540);
  };

  const resetChat = () => {
    clearTimeout(timerRef.current);
    setTyping(false);
    setMessages([welcomeMessage(t, lang)]);
    notify(t("ai.cleared"));
    inputRef.current?.focus();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage();
  };

  return (
    <div
      className={`ai-chat-root fixed inset-0 z-[95] ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={open ? undefined : true}
    >
      <button
        type="button"
        tabIndex={open ? 0 : -1}
        className={`ai-chat-overlay absolute inset-0 bg-[#12001B]/60 backdrop-blur-sm transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-label="Close AI Talk"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="ai-chat-title"
        className={`ai-chat-panel absolute inset-x-2 bottom-2 mx-auto flex w-auto max-w-[446px] flex-col overflow-hidden rounded-[5px] border border-[#59316B]/80 bg-[var(--card)] shadow-2xl transition-all duration-300 sm:inset-x-auto sm:bottom-5 sm:right-5 sm:mx-0 sm:h-[min(660px,86vh)] sm:w-[446px] ${
          open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
        style={{ height: "min(720px, calc(100dvh - 16px))" }}
      >
        <header className="relative overflow-hidden bg-[radial-gradient(circle_at_82%_0%,rgba(201,160,255,.32),transparent_55%),linear-gradient(135deg,#24002F,#3D0752_65%,#4A0C63)] px-3.5 pb-3 pt-3.5 text-white">
          <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-[50px] border border-white/10" />
          <div className="pointer-events-none absolute -bottom-8 right-8 h-20 w-20 rounded-[50px] border border-[#FFD36A]/15" />
          <div className="relative flex items-center gap-2.5">
            <div className="ai-header-avatar relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-[50px] border border-[#FFD36A]/50 bg-[#24002F]">
  <span className="ai-header-ring" aria-hidden="true" />

  <img
    src="/src/assets/jkverma.png"
    alt="Jitendra Verma"
    className="h-full w-full rounded-full object-cover"
  />

  <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-[50px] border-2 border-[#3D0752] bg-[#6BE3A2]" />
</div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 id="ai-chat-title" className="truncate font-display text-[21px] leading-none text-white">{t("ai.title")}</h2>
                <span className="pill border-[#FFD36A]/25 bg-[#FFD36A]/12 !px-1.5 !py-[2px] !text-[7px] !tracking-[0.1em] text-[#FFD36A]">
                  {t("ai.beta")}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-[9px] font-bold text-white/50">
                <span className="h-1.5 w-1.5 rounded-[50px] bg-[#6BE3A2]" />
                {t("ai.online")}
              </p>
            </div>
            <button
              type="button"
              onClick={resetChat}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-[5px] border border-white/15 bg-white/[.06] text-white/60 transition-colors hover:border-[#FFD36A]/50 hover:text-[#FFD36A]"
              aria-label={t("ai.clear")}
              title={t("ai.clear")}
            >
              <Trash2 size={13} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-[5px] border border-white/15 bg-white/[.06] text-white/70 transition-colors hover:border-white/40 hover:text-white"
              aria-label={t("ai.close")}
            >
              <X size={15} />
            </button>
          </div>
          <div className="relative mt-2.5 flex flex-wrap gap-1">
            {[
              { icon: BriefcaseBusiness, label: t("ai.projects") },
              { icon: Wrench, label: t("ai.skills") },
              { icon: MapPin, label: `${t("common.mumbai")} · IST` },
            ].map((chip) => (
              <span
                key={chip.label}
                className="inline-flex items-center gap-1 rounded-[50px] border border-white/12 bg-white/[.06] px-2 py-0.5 text-[8px] font-bold text-white/60"
              >
                <chip.icon size={8} className="text-[#C9A0FF]" /> {chip.label}
              </span>
            ))}
          </div>
        </header>

        <div
          ref={scrollRef}
          className="ai-chat-scroll flex-1 space-y-3 overflow-y-auto px-3 py-3.5"
          aria-live="polite"
        >
          <div className="flex items-center gap-2">
            <span className="h-px flex-1 bg-[var(--border)]" />
            <span className="text-[7.5px] font-extrabold uppercase tracking-[0.14em] text-[var(--muted)]">{t("ai.today")}</span>
            <span className="h-px flex-1 bg-[var(--border)]" />
          </div>

          {messages.map((message) => (
            <div key={message.id} className={`flex flex-col ${message.role === "user" ? "items-end" : "items-start"}`}>
              <div className={`flex max-w-[94%] items-end gap-2 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                {message.role === "ai" ? <AiAvatar size={26} /> : null}
                <div className={`ai-bubble ${message.role === "ai" ? "ai-bubble-ai" : "ai-bubble-user"}`}>
                  <p className="whitespace-pre-line text-[11.5px] leading-relaxed">{message.text}</p>
                  {message.role === "ai" && message.actions?.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-2">
                      {message.actions.map((action) => (
                        <button
                          key={`${action.label}-${action.type}`}
                          type="button"
                          onClick={() => runAction(action)}
                          className="ai-action inline-flex items-center gap-1 rounded-[5px] border border-[var(--border-strong)] bg-[var(--card-soft)] px-2 py-1 text-[9px] font-extrabold text-[var(--primary)] transition-colors"
                        >
                          {action.type === "email" ? (
                            <Mail size={9} />
                          ) : action.type === "cv" ? (
                            <Download size={9} />
                          ) : action.type === "project" ? (
                            <BriefcaseBusiness size={9} />
                          ) : action.type === "ask" ? (
                            <MessageCircle size={9} />
                          ) : (
                            <ArrowUpRight size={9} />
                          )}
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              <span className={`mt-1 flex items-center gap-1 px-1 text-[7.5px] font-bold text-[var(--muted)] ${message.role === "user" ? "mr-1" : "ml-8"}`}>
                {message.role === "user" ? <UserRound size={10} /> : <Sparkles size={10} />}
                {message.role === "user" ? t("ai.you") : t("ai.twin")} · {message.time}
                {message.role === "user" && <Check size={7} className="text-[#42a675]" />}
              </span>
            </div>
          ))}

          {typing && <TypingIndicator />}
          <div ref={endRef} />
        </div>

        <div className="shrink-0 border-t border-[var(--border)] bg-[var(--card)] px-2.5 pb-2 pt-2">
          <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto">
            {starterPrompts.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => sendMessage(item.prompt)}
                disabled={typing}
                className="shrink-0 rounded-[50px] border border-[var(--border)] bg-[var(--card-soft)] px-2.5 py-1 text-[9px] font-extrabold text-[var(--text-secondary)] transition-colors hover:border-[var(--primary)] hover:text-[var(--primary)] disabled:opacity-50"
              >
                {item.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="ai-composer flex items-end gap-1.5 rounded-[5px] border border-[var(--border)] bg-[var(--input)] p-1.5">
            <span className="mb-2 ml-1 hidden shrink-0 text-[var(--primary)] sm:block">
              <Sparkles size={12} />
            </span>
            <textarea
              ref={inputRef}
              value={input}
              onChange={(event) => setInput(event.target.value.slice(0, 320))}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  sendMessage();
                }
              }}
              rows={1}
              placeholder={t("ai.placeholder")}
              className="max-h-[76px] min-h-[30px] flex-1 resize-none bg-transparent px-1 py-1.5 text-[11.5px] font-medium leading-relaxed text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
              aria-label={t("ai.placeholder")}
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              className="grid h-8 w-8 shrink-0 place-items-center rounded-[50px] bg-[linear-gradient(135deg,#6A0DAD,#C9A0FF)] text-white shadow-[0_6px_14px_-8px_rgba(106,13,173,.9)] transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0"
              aria-label="Send message"
            >
              <Send size={13} />
            </button>
          </form>

          <div className="mt-1.5 flex items-center justify-between gap-2 px-1">
            <span className="inline-flex items-center gap-1 text-[7.5px] font-semibold text-[var(--muted)]">
              <CornerDownLeft size={8} /> {t("ai.enter")}
            </span>
            <span className="hidden items-center gap-1 text-[7.5px] font-bold text-[var(--muted)] min-[360px]:inline-flex">
              <Star size={8} className="fill-[var(--gold-accent)] text-[var(--gold-accent)]" /> {t("ai.local")}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
