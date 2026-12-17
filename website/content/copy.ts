// All site copy in one place. Edit words here, not in components.

export const BOOKING_URL = "https://calendly.com/vartha/20min";

export const NAV = [
  { href: "#see-it", label: "Demos" },
  { href: "#services", label: "Services" },
  { href: "#how", label: "How it works" },
  { href: "#faq", label: "FAQ" },
];

export const FOOTER_LINKS = [
  ...NAV,
  { href: "/privacy", label: "Privacy" },
];

export const MEDIA = {
  heroBg: "/media/hero-bg.webp",
  dashboard: "/media/vartha-demo-dashboard",
  automation: "/media/vartha-demo-automation",
  cards: [1, 2, 3, 4, 5, 6].map(
    (n) => `/media/card-${n}-${["revenue", "leads", "alert", "automation", "reply", "home-screen"][n - 1]}.webp`,
  ),
};

export const SERVICES = [
  {
    icon: "phone",
    title: "Answer every call",
    body: "Voice AI picks up after hours and on weekends, then books the job.",
    when: "Calls missed after 6pm",
  },
  {
    icon: "zap",
    title: "Reply in seconds",
    body: "New leads from forms, WhatsApp and DMs get an answer while they're still looking.",
    when: "Leads waiting hours",
  },
  {
    icon: "refresh",
    title: "Wake up old leads",
    body: "Past quotes and lapsed customers get a friendly nudge that brings some back.",
    when: "A big list nobody calls",
  },
  {
    icon: "star",
    title: "Collect reviews",
    body: "Every finished job gets a review request at the right moment.",
    when: "Happy clients, few reviews",
  },
  {
    icon: "target",
    title: "Fill the pipeline",
    body: "Meta and Google ads, measured on the same dashboard.",
    when: "Not enough leads",
  },
] as const;

export const STEPS = [
  {
    n: "01",
    title: "We connect your tools",
    body: "Stripe, QuickBooks and HubSpot feed one private Google Sheet. You don't set anything up.",
  },
  {
    n: "02",
    title: "We build your dashboard",
    body: "Revenue, leads, jobs and alerts on one screen, tuned to the numbers you check.",
  },
  {
    n: "03",
    title: "It lives on your phone",
    body: "Saved to your home screen. Opens like an app, next to WhatsApp.",
  },
  {
    n: "04",
    title: "We automate the leaks",
    body: "When the dashboard shows money slipping, we switch on the fix and keep it running.",
  },
];

export const FAQ = [
  {
    q: "Do I need to install anything?",
    a: "No. It's a web link you save to your home screen. Works on iPhone, Android and desktop.",
  },
  {
    q: "What if I don't use Stripe or HubSpot?",
    a: "We work with what you have. If your numbers live in a spreadsheet, we start there.",
  },
  {
    q: "Who can see my numbers?",
    a: "You and anyone you share the link with. The data sits in your own Google Sheet.",
  },
  {
    q: "How long does setup take?",
    a: "Usually about a week from our first call.",
  },
];

// Page copy. A heading with a highlighted word is split into lead, accent and tail.

export const HERO = {
  titleLead: "Know your numbers",
  titleAccent: "before",
  titleTail: " your bank does.",
  kicker: "Live from your tools",
  scrollHint: "Scroll to open the dashboard",
  skip: "Skip intro",
  videoLabel: "Demo: a live business dashboard",
  intro:
    "Done-for-you business intelligence and automation for owner-run businesses. Your Stripe, QuickBooks and HubSpot numbers on one live screen, then the automations that fix what it shows.",
  primaryCta: "Book a 20-minute call",
  secondaryCta: "Watch the automation demo",
};

export const SEE_IT = {
  eyebrow: "Business intelligence + automation",
  text: "See it. Fix it.",
  note: "Dashboards that show where money slips. Automations that stop it.",
  demosCta: "Watch the demos",
  bookCta: "Book a call",
};

export const FIX_IT = {
  eyebrow: "Demo 2 · Automation",
  headingLead: "Then it ",
  headingAccent: "fixes",
  headingTail: " what it finds.",
  sub: "A missed call at 9:42 pm gets answered, booked and confirmed on WhatsApp before anyone wakes up. Your dashboard updates itself.",
  cta: "Set this up for me",
  imageAlt: "Automation steps: missed call, Voice AI answers, job booked, confirmed",
  videoLabel: "Demo: an after-hours call handled automatically",
  captionLeft: "After-hours calls · live run",
  captionRight: "0:14 loop",
};

export const SERVICES_INTRO = {
  eyebrow: "Automation",
  titleLead: "The dashboard finds the leak. ",
  titleAccent: "We fix it.",
  sub: "Monthly plans, no long contracts. Each one shows its results on your dashboard.",
  whenLabel: "When",
  moreTitle: "Not sure which one you need?",
  moreBody: "The dashboard will tell us. Book a call.",
};

export const STEPS_INTRO = { eyebrow: "How it works", title: "Set up once. Check it with your coffee." };

export const FAQ_INTRO = { eyebrow: "Questions", title: "Short answers." };

export const GROW = {
  eyebrow: "Every lead, every branch, followed up",
  title: "Grow what you can see.",
  body: "Vartha comes from vārttā, the old Sanskrit word for economics.",
  cta: "Book a 20-minute call",
};

export const NAV_CTA = { short: "Book", long: "a call", menuLabel: "Menu", homeLabel: "Vartha home" };

export const FOOTER = {
  wordmark: "VARTHA",
  tagline: "Business intelligence and automation, done for you.",
  cta: "Book a call",
  copyright: "© 2026 Vartha",
};

export const PRIVACY_PAGE = {
  eyebrow: "Legal",
  title: "Privacy",
  lastUpdated: "Last updated",
  shortVersion: "Short version",
  contents: "Contents",
  bookCta: "Book a call",
};

export const NOT_FOUND_PAGE = {
  eyebrow: "404",
  title: "Page not found",
  body: "This page does not exist or has moved.",
  cta: "Go to the Vartha home page",
};
