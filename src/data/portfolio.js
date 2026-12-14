export const profile = {
  name: "JITENDRA VERMA",
  firstName: "Jitendra Verma",
  initials: "AM",
  role: "Co-Founder & CDXO",
  shortRole: "Co-Founder & CDXO",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  email: "hello@jitendraverma.design",
  availability: "Available for select projects",
  availabilityDetail: "Booking brand, UI/UX & motion for Q3 2026",
  experience: "8+ years",
  tagline: "Design, video & technology — built to convert.",
  intro:
    "Co-Founder & CDXO blending design, video and technology to craft high-converting digital experiences that captivate and convert. I lead creative teams and build the systems that make the work ship.",
  shortIntro:
    "I'm a creative leader blending design, video and technology to craft high-converting digital experiences that captivate and convert.",
  currentFocus: "Brand-led growth design & motion systems",
  reading: "The Creative Act — Rick Rubin",
  listening: "Film scores, ambient electronica & Bombay jazz",
  heroHeading: "Bold brands. Moving stories. Experiences that convert.",
  aboutHeading: "Creative leadership across design, video and technology.",
  skills: ["UI/UX", "Branding", "Motion Design", "Video Editing", "+2"],
};

export const socials = [
  { label: "Dribbble", handle: "@jitendraverma", url: "https://dribbble.com", icon: "dribbble" },
  { label: "LinkedIn", handle: "in/jitendraverma", url: "https://linkedin.com", icon: "linkedin" },
  { label: "GitHub", handle: "@jitendrabuilds", url: "https://github.com", icon: "github" },
  { label: "Behance", handle: "@jitendraverma", url: "https://behance.net", icon: "behance" },
];

export const navItems = [
  { id: "overview", label: "Overview", icon: "grid", eyebrow: "The big picture" },
  { id: "work", label: "Selected work", icon: "briefcase", eyebrow: "Projects & case studies", count: "06" },
  { id: "about", label: "About", icon: "user", eyebrow: "Skills, story & services" },
  { id: "journey", label: "Journey", icon: "route", eyebrow: "Experience & recognition" },
  { id: "contact", label: "Contact", icon: "mail", eyebrow: "Let's work together" },
];

export const stats = [
  {
    label: "Years of craft",
    value: "08",
    suffix: "+",
    note: "Creating since 2018",
    meta: "+1 this year",
    tone: "gold",
    icon: "sparkles",
  },
  {
    label: "Launches shipped",
    value: "46",
    suffix: "",
    note: "Brands, products & films",
    meta: "8 in 2026",
    tone: "light",
    icon: "rocket",
  },
  {
    label: "Client love",
    value: "98",
    suffix: "%",
    note: "Would collaborate again",
    meta: "32 partners",
    tone: "lavender",
    icon: "heart",
  },
  {
    label: "Awards",
    value: "12",
    suffix: "",
    note: "Design & film recognition",
    meta: "4 × Awwwards",
    tone: "dark",
    icon: "award",
  },
];

export const featuredServices = [
  { title: "UI/UX", detail: "Research-led interfaces designed to convert." },
  { title: "Branding", detail: "Identity systems with a point of view." },
  { title: "Motion & video", detail: "Stories edited to stop the scroll." },
];

export const projects = [
  {
    id: "vaani",
    title: "Vaani",
    subtitle: "An AI voice journal that actually listens",
    category: "Product",
    client: "Vaani Labs",
    year: "2026",
    role: "UI/UX, brand & motion",
    duration: "14 weeks",
    art: "vaani",
    featured: true,
    summary:
      "A voice-first journaling app for people who think better out loud. I shaped the brand story, designed the core loops and directed the launch film and motion system.",
    description:
      "Vaani turns messy voice notes into a calm, searchable record of your inner life. The challenge was making AI feel quiet and personal instead of loud and technical.",
    challenge:
      "Early testers loved recording but abandoned the app when it came time to review their thoughts. The archive felt like a folder, not a companion.",
    approach:
      "We redesigned the review experience around daily 'echoes' — one meaningful insight surfaced from each recording. A warm, editorial visual language and a one-thumb voice dock replaced the usual dashboard clutter.",
    outcome:
      "Onboarding completion rose 68%, and weekly retention doubled in the first month after launch. The product now sits at 4.8 on the App Store.",
    tags: ["UI/UX", "Brand system", "Motion", "AI interaction"],
    metrics: [
      { value: "68%", label: "onboarding completion" },
      { value: "2.1×", label: "weekly retention" },
      { value: "4.8", label: "App Store rating" },
    ],
    accent: "#FFD36A",
  },
  {
    id: "bloom",
    title: "Bloom",
    subtitle: "A calmer wellness platform for busy minds",
    category: "Web",
    client: "Bloom Studio",
    year: "2025",
    role: "Brand identity & art direction",
    duration: "9 weeks",
    art: "bloom",
    featured: true,
    summary:
      "Brand identity, high-converting marketing site and a motion system for a wellness studio helping people build softer routines.",
    description:
      "Bloom needed to stand out in a crowded wellness market without shouting. We built a warm, grown-up identity and a booking experience that feels like a deep breath.",
    challenge:
      "The old site had a 61% bounce rate and an overloaded booking flow that lost people on the third step.",
    approach:
      "A content-first site built around one promise: small rituals, real change. We paired an oversized editorial type system with a three-step booking flow and moved the class preview up where it mattered.",
    outcome:
      "Bookings grew 32% in eight weeks, and the team now ships new landing pages in hours rather than days.",
    tags: ["Branding", "UI/UX", "Motion", "Web design"],
    metrics: [
      { value: "32%", label: "more bookings" },
      { value: "−47%", label: "bounce rate" },
      { value: "9.1", label: "brand recall" },
    ],
    accent: "#6A0DAD",
  },
  {
    id: "kite",
    title: "Kite",
    subtitle: "Money clarity for first-time investors",
    category: "Product",
    client: "Kite Finance",
    year: "2025",
    role: "Creative direction & product design",
    duration: "18 weeks",
    art: "kite",
    featured: true,
    summary:
      "A friendlier investing dashboard that translates market noise into one clear next step for people starting out.",
    description:
      "Kite's users were smart but not finance people. The dashboard spoke in charts and jargon. We rebuilt it around plain-language decisions and calm defaults.",
    challenge:
      "New investors froze at the portfolio screen. Support tickets asking 'is this good?' made up 31% of the queue.",
    approach:
      "We introduced a guided portfolio summary, progressive disclosure for advanced data and a distinctive warm palette to soften the seriousness of money. Every metric got a plain-English explanation.",
    outcome:
      "Weekly active investors grew to 12k, and the 'what should I do next?' support tickets fell by half.",
    tags: ["UI/UX", "Fintech", "Data visualisation", "Motion"],
    metrics: [
      { value: "12k", label: "weekly actives" },
      { value: "−51%", label: "support tickets" },
      { value: "4.7", label: "product rating" },
    ],
    accent: "#FFD36A",
  },
  {
    id: "masala",
    title: "Masala House",
    subtitle: "A 90-year-old kitchen, freshly plated",
    category: "Brand",
    client: "Masala House",
    year: "2024",
    role: "Brand identity, packaging & film",
    duration: "11 weeks",
    art: "masala",
    featured: false,
    summary:
      "A heritage spice house gets a spicy-but-sophisticated identity, packaging suite, brand film and a small-batch e-commerce shop.",
    description:
      "Three generations of family recipes deserved more than clip-art labels. The new system balances Bombay nostalgia with an ingredient-first modern kitchen.",
    challenge:
      "The brand was invisible on retail shelves and online orders were growing without a coherent experience.",
    approach:
      "We built a flexible 'spice stamp' system, commissioned tiny ingredient illustrations and wrote labels that teach you how to cook, not just what you're buying.",
    outcome:
      "Online revenue grew 44% in the first quarter and Masala House landed in 38 new retail stores.",
    tags: ["Branding", "Packaging", "Brand film", "Art direction"],
    metrics: [
      { value: "44%", label: "online revenue" },
      { value: "38", label: "new retailers" },
      { value: "2", label: "design awards" },
    ],
    accent: "#FFD36A",
  },
  {
    id: "orbit",
    title: "Orbit",
    subtitle: "Analytics that creators actually read",
    category: "Product",
    client: "Orbit HQ",
    year: "2024",
    role: "UI/UX lead & motion direction",
    duration: "16 weeks",
    art: "orbit",
    featured: false,
    summary:
      "A creator analytics workspace with clear data visualisation and product motion — turning platform chaos into a weekly rhythm of signal and ideas.",
    description:
      "Orbit brings every platform into one place. The product needed to feel like a smart studio assistant, not a spreadsheet with a dark mode.",
    challenge:
      "Creators checked numbers constantly but rarely acted on them. Dashboards showed everything and said nothing.",
    approach:
      "We organised information around weekly reviews and 'experiments', added a focused growth score and built a component library the team could extend without a designer.",
    outcome:
      "The beta converted 24% of its waitlist and the team cut design ticket time by 60%.",
    tags: ["UI/UX", "Data viz", "Motion", "Creator tools"],
    metrics: [
      { value: "24%", label: "waitlist conversion" },
      { value: "−60%", label: "design ticket time" },
      { value: "3.4k", label: "beta creators" },
    ],
    accent: "#C9A0FF",
  },
  {
    id: "edit",
    title: "The Daily Edit",
    subtitle: "A slow newsletter for fast lives",
    category: "Web",
    client: "The Daily Edit",
    year: "2023",
    role: "Editorial design & interactive",
    duration: "6 weeks",
    art: "edit",
    featured: false,
    summary:
      "A self-publishing editorial platform with a typographic identity and a reading experience that makes ten minutes feel like a weekend.",
    description:
      "A design-led newsletter needed a home on the web. We built a typographic identity and a fast, accessible React reading experience with generous white space.",
    challenge:
      "Long reads were being consumed inside crowded inboxes. The web version was an afterthought with no identity.",
    approach:
      "We designed around reading rhythm: a fluid serif type scale, unhurried margins, inline notes and a 'read later' shelf that works beautifully offline.",
    outcome:
      "Average reading time jumped to 6m 40s and the site became their top subscriber acquisition channel.",
    tags: ["Editorial design", "Branding", "Interactive", "PWA"],
    metrics: [
      { value: "6m 40s", label: "avg. read time" },
      { value: "2.3×", label: "subscriptions" },
      { value: "100", label: "Lighthouse a11y" },
    ],
    accent: "#6A0DAD",
  },
];

export const projectFilters = ["All", "Product", "Brand", "Web"];

export const skills = [
  { name: "UI/UX design", value: 95, note: "Research-led interfaces that convert" },
  { name: "Creative direction", value: 93, note: "One clear vision across every surface" },
  { name: "Branding & identity", value: 92, note: "Strategy, systems & visual language" },
  { name: "Motion design", value: 90, note: "Product motion, titles & transitions" },
  { name: "Video editing", value: 88, note: "Brand films, reels, sound & colour" },
  { name: "Web & interactive", value: 86, note: "High-converting sites & prototypes" },
];

export const tools = [
  "Figma",
  "After Effects",
  "Premiere Pro",
  "DaVinci Resolve",
  "Illustrator",
  "Photoshop",
  "Cinema 4D",
  "Blender",
  "Framer",
  "Webflow",
  "React",
  "Lightroom",
  "Audition",
  "Notion",
];

export const services = [
  {
    number: "01",
    title: "UI/UX design",
    description:
      "Research, flows and high-fidelity interfaces for websites and products that need to look sharp and perform sharper. I design the journey, not just the screen.",
    deliverables: ["Discovery & audits", "Wireframes & flows", "High-fidelity UI", "Prototypes & testing"],
    from: "From ₹1,20,000",
  },
  {
    number: "02",
    title: "Branding",
    description:
      "Identity systems with a point of view — positioning, naming direction, typography, colour and the guidelines that keep it consistent as the team grows.",
    deliverables: ["Brand strategy", "Visual identity", "Brand guidelines", "Launch assets"],
    from: "From ₹90,000",
  },
  {
    number: "03",
    title: "Motion & video",
    description:
      "Brand films, campaign reels, product motion and social edits with sound and colour handled. Built to stop the scroll, not just fill a feed.",
    deliverables: ["Brand films", "Product motion", "Social reels", "Edit & colour grade"],
    from: "From ₹80,000",
  },
  {
    number: "04",
    title: "Creative direction",
    description:
      "A monthly partnership for founders who need a senior creative lead across design, video and web without a full-time hire. Two partners at a time.",
    deliverables: ["Creative strategy", "Design reviews", "Motion direction", "Team coaching"],
    from: "From ₹1,00,000 / mo",
  },
];

export const experience = [
  {
    period: "2024 — Now",
    title: "Co-Founder & CDXO",
    company: "JITENDRA VERMA Studio",
    location: "Mumbai / Remote",
    type: "Co-Founder",
    summary:
      "Leading creative direction across design, video and technology — building brand systems and high-converting digital experiences for growing teams.",
    highlights: [
      "Scaled a lean studio to 14 launches across brand, web and film",
      "Built an in-house motion and video pipeline",
      "Retained by 4 teams as an ongoing creative partner",
    ],
    current: true,
  },
  {
    period: "2022 — 2024",
    title: "Creative Director",
    company: "Studio Bloom",
    location: "Mumbai",
    type: "Full-time",
    summary:
      "Directed brand and campaign work across design and film, growing the visual system across web, social and motion.",
    highlights: [
      "Led a 9-person multidisciplinary creative team",
      "Unified brand and motion across 8 product teams",
      "Raised campaign engagement by 42% in one year",
    ],
  },
  {
    period: "2020 — 2022",
    title: "Senior UI/UX & Brand Designer",
    company: "Kite Finance",
    location: "Bengaluru",
    type: "Full-time",
    summary:
      "Designed onboarding, portfolio and brand experiences for first-time investors, pairing UI craft with conversion thinking.",
    highlights: [
      "Redesigned onboarding from 9 steps to 4",
      "Built the first mobile design system",
      "Shipped a brand refresh across product and social",
    ],
  },
  {
    period: "2018 — 2020",
    title: "Motion Designer & Video Editor",
    company: "Paperplane Digital",
    location: "Pune",
    type: "Full-time",
    summary:
      "Edited launch films and animated brand stories for culture and climate organisations — the foundation of my motion-first practice.",
    highlights: [
      "Delivered 60+ campaign films and social edits",
      "Won a Webby honourable mention with the team",
      "Built reusable motion and title systems",
    ],
  },
];

export const education = [
  {
    period: "2014 — 2018",
    title: "B.Des, Communication Design",
    company: "IIT Bombay",
    note: "Interaction design & film specialisation · First class",
  },
  {
    period: "2021",
    title: "Motion Graphics & Film Craft",
    company: "School of Motion",
    note: "Certificate · Advanced motion systems",
  },
  {
    period: "2023",
    title: "Design Leadership Lab",
    company: "Aarhus Design School",
    note: "Two-week residency, Denmark",
  },
];

export const awards = [
  { title: "Best Brand Film", org: "Kyoorius Creative Awards", year: "2026", icon: "award" },
  { title: "Site of the Day", org: "CSS Design Awards", year: "2025", icon: "globe" },
  { title: "Young Blood Winner", org: "Kyoorius Design Awards", year: "2024", icon: "sparkles" },
  { title: "Featured Portfolio", org: "Behance — Creative Direction", year: "2023", icon: "star" },
];

export const testimonials = [
  {
    quote:
      "jitendra has that rare mix of taste, motion and engineering. He shipped a complete product interface and launch film in six weeks and made our tiny team look enormous.",
    // eslint-disable-next-line no-irregular-whitespace
    name: "Nikhil Rao",
    role: "Co-founder, Vaani",
    initials: "NR",
    tone: "gold",
  },
  {
    quote:
      "He asked the questions our brief didn't. The new brand and design system are so clear that our developers stopped scheduling design reviews altogether.",
    name: "Sana Kapoor",
    role: "Head of Product, Kite",
    initials: "SK",
    tone: "lavender",
  },
  {
    quote:
      "Working with jitendra feels like adding a thoughtful co-founder. He cares about the last 5% — the part everyone else skips.",
    name: "Maya Fernandes",
    role: "Founder, Bloom Studio",
    initials: "MF",
    tone: "dark",
  },
];

export const principles = [
  {
    number: "01",
    title: "Clarity before cleverness",
    text: "The best interfaces and edits are usually the calm ones. I start by removing, not adding, until the message lands instantly.",
  },
  {
    number: "02",
    title: "Design in the real material",
    text: "Real type, real motion, real timelines. I prototype early and cut to the actual edit — a polished mockup can hide a fragile idea.",
  },
  {
    number: "03",
    title: "Warmth is a feature",
    text: "Wording, motion, sound, empty states, tiny surprises. Functional can still feel human — and human brands travel further.",
  },
  {
    number: "04",
    title: "Leave the system better",
    text: "Every engagement should make the next one easier. Brand files, templates, motion presets and clear documentation are part of the deliverable.",
  },
];

export const offClock = [
  { label: "Running slow miles along Marine Drive", icon: "wind" },
  { label: "Hunting for the city's best filter coffee", icon: "coffee" },
  { label: "Tinkering with tiny generative art toys", icon: "sparkles" },
  { label: "Reading essays on cities, type & behaviour", icon: "book" },
];

export const faqs = [
  {
    q: "What does a typical project look like?",
    a: "Most engagements start with a one-week discovery sprint, then move into a two-to-six-week design, brand or motion phase with a weekly review. You always know what's happening, what's next and where the decisions live. For growing teams I also offer monthly creative direction.",
  },
  {
    q: "Do you work with early-stage founders?",
    a: "Very often. I'm comfortable with ambiguity, a not-quite-final brief and a fast-moving team. I can help turn a rough idea into a clear brand and a high-converting first version before you hire a full creative team.",
  },
  {
    q: "Can you handle design, video and the build?",
    a: "Yes — that's the point of a CDXO. I lead UI/UX, branding and motion, edit and colour brand films, and build production frontends in React when the project needs it. For complex backends I bring in a trusted engineering partner.",
  },
  {
    q: "How do you charge?",
    a: "Fixed-scope projects start at ₹90,000 for branding and ₹1,20,000 for UI/UX. Motion and video projects start at ₹80,000; creative direction partnerships start at ₹1,00,000 per month. After a short intro call you get one clear scope, timeline and number.",
  },
  {
    q: "What timezone are you in?",
    a: "Mumbai (IST, GMT+5:30). I keep two overlap windows each week for European teams and one early-morning window for the US west coast. Async-first, recorded walkthroughs, no mystery meetings.",
  },
];

export const chartData = {
  2026: {
    summary: "Launches delivered",
    comparison: "8 of 12 shaping up nicely",
    points: [
      { month: "Jan", projects: 3, hours: 24 },
      { month: "Feb", projects: 5, hours: 31 },
      { month: "Mar", projects: 4, hours: 28 },
      { month: "Apr", projects: 7, hours: 38 },
      { month: "May", projects: 6, hours: 35 },
      { month: "Jun", projects: 9, hours: 46 },
      { month: "Jul", projects: 8, hours: 42 },
      { month: "Aug", projects: 11, hours: 52 },
    ],
  },
  2025: {
    summary: "Launches delivered",
    comparison: "14 launched across 5 partners",
    points: [
      { month: "Jan", projects: 2, hours: 18 },
      { month: "Feb", projects: 4, hours: 23 },
      { month: "Mar", projects: 3, hours: 21 },
      { month: "Apr", projects: 5, hours: 27 },
      { month: "May", projects: 7, hours: 33 },
      { month: "Jun", projects: 6, hours: 30 },
      { month: "Jul", projects: 8, hours: 36 },
      { month: "Aug", projects: 9, hours: 39 },
    ],
  },
  2024: {
    summary: "Launches delivered",
    comparison: "A year of learning systems",
    points: [
      { month: "Jan", projects: 1, hours: 14 },
      { month: "Feb", projects: 2, hours: 17 },
      { month: "Mar", projects: 4, hours: 24 },
      { month: "Apr", projects: 3, hours: 19 },
      { month: "May", projects: 5, hours: 28 },
      { month: "Jun", projects: 4, hours: 25 },
      { month: "Jul", projects: 6, hours: 31 },
      { month: "Aug", projects: 5, hours: 29 },
    ],
  },
};

export const credibilityLogos = [
  "Vaani",
  "Kite",
  "Bloom Studio",
  "Masala House",
  "Orbit HQ",
  "The Daily Edit",
  "Paperplane",
];

export const quickActions = [
  { label: "Start a project", detail: "Tell me what you're building", icon: "sparkles", page: "contact" },
  { label: "Download CV", detail: "One page, no fluff", icon: "download", action: "cv" },
  { label: "Book a 20-min intro", detail: "Calm, no-pitch chat", icon: "calendar", action: "call" },
  { label: "Say hello", detail: profile.email, icon: "mail", action: "email" },
];
