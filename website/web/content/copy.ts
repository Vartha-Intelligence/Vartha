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
