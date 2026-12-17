// All privacy-notice copy lives here as structured data, so it can be edited
// without touching app/privacy/page.tsx. Anything we don't know yet is a
// placeholder in the shape "[[ LIKE THIS ]]" — the page renders those in
// brass with a dotted underline, and the warning at the bottom of this file
// lists every one left, at build time and in dev.

const PH = {
  legalEntity: "[[ LEGAL ENTITY NAME ]]",
  address: "[[ REGISTERED ADDRESS ]]",
  registrationNumber: "[[ REGISTRATION NUMBER ]]",
  privacyEmail: "[[ PRIVACY EMAIL ]]",
  hosting: "[[ HOSTING PROVIDER AND REGION ]]",
  euRep: "[[ EU ARTICLE 27 REPRESENTATIVE ]]",
  ukRep: "[[ UK REPRESENTATIVE ]]",
  bookingTool: "[[ BOOKING TOOL ]]",
  emailProvider: "[[ EMAIL PROVIDER ]]",
  voiceProvider: "[[ VOICE AI PROVIDER ]]",
  modelProvider: "[[ MODEL PROVIDER ]]",
  retention: "[[ RETENTION PERIOD ]]",
  effectiveDate: "[[ EFFECTIVE DATE ]]",
} as const;

export const EFFECTIVE_DATE = PH.effectiveDate;

export const PAGE_SUMMARY =
  "How we collect, use and protect personal data: for people who visit this site, and for the clients whose business data we run dashboards and automations on.";

export const SHORT_VERSION: string[] = [
  `We collect the basics: what you send us when you email or book a call, plus standard web server logs. Nothing else, from site visitors, today.`,
  `We never sell personal data, and we run no third-party analytics, ad tracking or tracking cookies. Fonts and video are served from our own server, not Google, YouTube or an ad network.`,
  `For clients: your business data and your customers' data stay yours. We process it only on your instructions, to run your dashboard and automations.`,
  `We keep client data only for the length of the engagement, then delete or return it within ${PH.retention} of it ending.`,
  `You can ask what we hold, correct it, or have it deleted. Email ${PH.privacyEmail}.`,
  `No automated system makes a legally significant decision about you on its own.`,
  `The site sets no non-essential cookies. If that ever changes, tracking only loads after you opt in.`,
  `Anyone talking to our Voice AI or automations is told it's an assistant, not a person.`,
];

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "h3"; text: string }
  | { type: "note"; text: string }
  | { type: "table"; caption?: string; columns: string[]; rows: string[][] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: LegalBlock[];
};

export const SECTIONS: LegalSection[] = [
  {
    id: "who-we-are",
    title: "Who we are",
    blocks: [
      {
        type: "p",
        text: `Vartha is ${PH.legalEntity}, registered in India at ${PH.address}, registration number ${PH.registrationNumber}. We're an India-based agency selling business intelligence and automation to owner-run businesses in the United States, Europe (the EU and the UK) and the Middle East (the UAE, Saudi Arabia and the wider Gulf).`,
      },
      {
        type: "p",
        text: `For anything to do with privacy, write to ${PH.privacyEmail}. That inbox reaches the people responsible for this notice.`,
      },
      {
        type: "note",
        text: `A company outside the EU and UK that offers services to people there usually has to appoint a local representative. We haven't appointed one yet: ${PH.euRep} for the EU under Article 27 of the GDPR, and ${PH.ukRep} for the UK under the UK GDPR. Both are in progress.`,
      },
    ],
  },
  {
    id: "scope-and-roles",
    title: "Scope and our two roles",
    blocks: [
      {
        type: "p",
        text: "This notice covers two different relationships, and different sections apply to each.",
      },
      { type: "h3", text: "When we're the controller" },
      {
        type: "p",
        text: "If you visit this site, book a call, or email us, we decide why and how that data is used. We're the controller for that data. The sections on cookies, your rights and marketing mostly concern this relationship.",
      },
      { type: "h3", text: "When we're the processor" },
      {
        type: "p",
        text: "If you're a client, you decide why and how your business data and your customers' data are used, and we act on your instructions. We're the processor. Your Stripe, QuickBooks, HubSpot and Google Sheets data, and the data our automations create about your customers (calls, messages, bookings, reviews), fall here. The section “For our clients: how we handle your data” covers this specifically. Security, sub-processors, international transfers and retention apply to both roles.",
      },
    ],
  },
  {
    id: "what-we-collect",
    title: "What we collect",
    blocks: [
      {
        type: "p",
        text: "The first three tables are about people we deal with directly, where we're the controller. The last is about client systems we process on a client's instructions, where we're the processor.",
      },
      { type: "h3", text: "Site visitors" },
      {
        type: "table",
        columns: ["Data", "Where it comes from", "Why", "How long we keep it"],
        rows: [
          [
            "Standard server log data: IP address, browser type, pages requested, timestamps",
            "Automatically, from your browser, when you load the site",
            "To run the site and investigate abuse or technical faults",
            `Set by ${PH.hosting}, our hosting provider`,
          ],
        ],
      },
      { type: "h3", text: "People who book a call or email us" },
      {
        type: "table",
        columns: ["Data", "Where it comes from", "Why", "How long we keep it"],
        rows: [
          [
            "Name, email address, and anything else you tell us",
            "Typed by you, in an email or a booking request",
            "To reply, schedule the call, and follow up",
            `${PH.retention}, or until you ask us to delete it`,
          ],
          [
            "Booking details (date, time of a call)",
            `Entered by you into ${PH.bookingTool}, our booking tool, once we use one`,
            "To hold the call",
            `Set by ${PH.bookingTool}, or ${PH.retention}`,
          ],
        ],
      },
      { type: "h3", text: "Client staff" },
      {
        type: "table",
        columns: ["Data", "Where it comes from", "Why", "How long we keep it"],
        rows: [
          [
            "Name, work email, phone number, role",
            "Given to us by the client, or by the staff member directly, to set up and run the service",
            "To deliver the dashboard and automations, and to support the account",
            `For the length of the engagement, then deleted or returned within ${PH.retention}`,
          ],
          [
            "Access to tools we're given on the client's behalf (Stripe, QuickBooks, HubSpot, Google Sheets)",
            "Shared by the client",
            "To connect the client's data to their dashboard",
            "For the length of the engagement",
          ],
        ],
      },
      { type: "h3", text: "Personal data inside a client's systems, that we process for them" },
      {
        type: "table",
        columns: ["Data", "Where it comes from", "Why", "How long we keep it"],
        rows: [
          [
            "Business data: revenue, invoices, jobs, leads (from Stripe, QuickBooks, HubSpot, Google Sheets)",
            "The client's own systems, connected on their instruction",
            "To build and run the dashboard",
            "For the length of the engagement, then deleted or returned",
          ],
          [
            "Customer data an automation creates: call recordings and transcripts, WhatsApp and DM messages, booking details, review requests and responses",
            "Generated when an automation runs (Voice AI, fast lead reply, lead reactivation, review requests, ads)",
            "To answer, book, reply to or follow up with the client's customer, on the client's instruction",
            `${PH.retention}, or the client's own retention setting where we offer one`,
          ],
        ],
      },
    ],
  },
  {
    id: "legal-basis",
    title: "Why we use it, and on what legal basis",
    blocks: [
      {
        type: "p",
        text: "We rely on different legal bases depending on the relationship and the region.",
      },
      {
        type: "list",
        items: [
          "Performing a contract: to deliver what we've agreed with a client, or to handle a call or email from you.",
          "Legitimate interests: to keep the site secure, to reply to enquiries, and to follow up with people who've shown interest, weighed each time against your right to privacy so it doesn't override it.",
          "Consent: where the law specifically requires it, for example marketing email to someone who isn't already a client, or non-essential cookies if we ever add them.",
        ],
      },
      {
        type: "p",
        text: "Those are the GDPR and UK GDPR bases. In the UAE and Saudi Arabia we rely on the equivalent bases under the UAE Personal Data Protection Law (PDPL) and the Saudi PDPL, which follow a similar pattern: contract, legitimate interest, consent and legal obligation.",
      },
      {
        type: "p",
        text: "We try not to collect special category data (health, biometric, religious, political or similar sensitive information) at all. If a client's dashboard or systems would put this kind of data in front of us, tell us before you connect them, so we can agree how to handle it.",
      },
    ],
  },
  {
    id: "cookies",
    title: "Cookies, storage and tracking",
    blocks: [
      {
        type: "p",
        text: "This site sets no non-essential cookies, runs no third-party analytics, and uses no ad or tracking pixels. Fonts and video are served from our own server, not from Google Fonts, YouTube, Vimeo or similar.",
      },
      {
        type: "table",
        caption: "Anything set today",
        columns: ["Name", "Purpose", "Lifetime"],
        rows: [["—", "No cookies, analytics or tracking scripts are set by this site.", "—"]],
      },
      {
        type: "p",
        text: "We link out to our booking tool rather than embedding it on this page, so its scripts and cookies don't load until you choose to leave this site and use it.",
      },
      { type: "h3", text: "If that changes" },
      {
        type: "list",
        items: [
          "Non-essential cookies and analytics load only after you opt in.",
          "Refusing is as easy as accepting.",
          "Nothing is pre-ticked.",
          "You can withdraw consent at any time from a link in the footer.",
          "No content is held hostage behind consent: the site works the same either way.",
        ],
      },
      {
        type: "p",
        text: "No such settings exist today, because there's nothing to configure.",
      },
    ],
  },
  {
    id: "who-we-share",
    title: "Who we share data with",
    blocks: [
      {
        type: "table",
        columns: ["Name", "What they do", "Where they process", "Safeguard"],
        rows: [
          [PH.hosting, "Hosts the website and its infrastructure", PH.hosting, "Depends on the provider and region"],
          [PH.bookingTool, "Schedules calls", "Depends on the provider", "Depends on the provider"],
          [PH.emailProvider, "Sends and receives email", "Depends on the provider", "Depends on the provider"],
          [
            PH.voiceProvider,
            "Powers the Voice AI that answers missed calls for clients",
            "Depends on the provider",
            "Depends on the provider",
          ],
          [
            PH.modelProvider,
            "Powers the AI used in automations, such as drafting lead replies and reactivation messages",
            "Depends on the provider",
            "Depends on the provider",
          ],
        ],
      },
      {
        type: "p",
        text: "We're not necessarily using every provider in that table yet; some rows are placeholders for services we expect to add. We'll update this table, and tell clients directly, before we add a new sub-processor that touches their data.",
      },
    ],
  },
  {
    id: "transfers",
    title: "International transfers",
    blocks: [
      {
        type: "p",
        text: "We operate from India. Our clients, and their customers, are mostly in the United States, Europe (the EU and UK) and the Gulf (the UAE, Saudi Arabia and neighbouring countries). Personal data often crosses borders as a result.",
      },
      {
        type: "list",
        items: [
          "From the EU or UK to India: we rely on the EU Standard Contractual Clauses, and the UK's International Data Transfer Addendum or an equivalent IDTA, backed by a transfer impact assessment. We're not aware of any adequacy decision covering India, and we don't claim one.",
          "From the UAE: transfers follow the UAE PDPL's rules on cross-border transfer, which generally call for an adequate level of protection at the destination, standard contractual clauses, or the individual's consent.",
          "From Saudi Arabia: transfers follow the Saudi PDPL, which sets its own conditions for sending personal data outside the Kingdom, including regulator approval in some cases.",
          "If a client needs their data to stay in a particular region, we can discuss hosting it there.",
        ],
      },
      {
        type: "note",
        text: "The underlying transfer paperwork (the SCCs, the UK addendum, and the transfer impact assessment) is in progress and isn't all signed yet.",
      },
    ],
  },
  {
    id: "retention",
    title: "How long we keep things",
    blocks: [
      {
        type: "table",
        columns: ["Data type", "Retention"],
        rows: [
          ["Enquiry and booking details (not yet a client)", `${PH.retention}, or until you ask us to delete it`],
          ["Client account and staff contact details", "For the length of the engagement"],
          [
            "Client business data (Stripe, QuickBooks, HubSpot, Google Sheets)",
            `For the length of the engagement, deleted or returned within ${PH.retention} of it ending`,
          ],
          [
            "Customer data an automation creates (call recordings, transcripts, messages, bookings, reviews)",
            `${PH.retention}, or the client's own retention setting where we offer one`,
          ],
          ["Server logs", `${PH.retention}, set by ${PH.hosting}`],
          ["Marketing email list", `Until you unsubscribe, or ${PH.retention} of inactivity`],
        ],
      },
      {
        type: "p",
        text: `When an engagement with a client ends, we delete or return their data within ${PH.retention}.`,
      },
    ],
  },
  {
    id: "security",
    title: "Security",
    blocks: [
      {
        type: "list",
        items: [
          "Data is encrypted in transit (HTTPS, TLS) between your browser, our site and our systems.",
          "Access to client data and to this site's infrastructure is limited to the people who need it to do their job.",
          "Multi-factor authentication is required on the accounts that hold client data.",
          "Where a client connects their own Google Sheet, the underlying data stays in the client's own Google account. We work with it through the access they grant, not a separate copy we hold by default.",
        ],
      },
      { type: "h3", text: "If something goes wrong" },
      {
        type: "p",
        text: "If we discover a personal data breach, we tell the people affected and, where the law requires it, the relevant regulator, as fast as we reasonably can. Under the GDPR that means notifying the supervisory authority within 72 hours of becoming aware, where the breach is likely to be a risk to people. The UAE, Saudi Arabia and US state laws each set their own timelines; we follow whichever applies to the data and the people involved.",
      },
    ],
  },
  {
    id: "your-rights",
    title: "Your rights",
    blocks: [
      { type: "h3", text: "Europe and the UK" },
      {
        type: "p",
        text: "Under the GDPR and the UK GDPR, you can ask us to:",
      },
      {
        type: "list",
        items: [
          "give you access to the personal data we hold about you",
          "correct it if it's wrong",
          "delete it",
          "restrict how we use it",
          "object to us using it",
          "give it to you, or someone else, in a portable format",
          "let you withdraw consent at any time, where consent is the basis we're relying on",
        ],
      },
      { type: "p", text: "You can also complain to your national supervisory authority." },
      { type: "h3", text: "United States" },
      {
        type: "p",
        text: "Most US states with a comprehensive privacy law give you the right to:",
      },
      {
        type: "list",
        items: [
          "know what we collect about you",
          "access it",
          "delete it",
          "correct it",
          "get it in a portable format",
          "opt out of sale, sharing, and targeted advertising",
          "limit the use of sensitive personal information",
          "not be retaliated against for exercising any of these rights",
        ],
      },
      {
        type: "p",
        text: "We do not sell or share personal information, and we do not use it for cross-context behavioural advertising. We honour the Global Privacy Control browser signal as an opt-out request where it applies.",
      },
      {
        type: "p",
        text: `If we refuse a request, you can appeal: write to ${PH.privacyEmail} and say so. You can also use an authorised agent to make a request on your behalf.`,
      },
      {
        type: "p",
        text: "About twenty US states now have a comprehensive privacy law, with Indiana, Kentucky and Rhode Island taking effect on 1 January 2026. Rather than work out which state applies to you, we apply the same rights to everyone in the US.",
      },
      { type: "h3", text: "The Gulf" },
      {
        type: "p",
        text: "The UAE PDPL and the Saudi PDPL give broadly similar rights: to be informed, to access your data, to have it corrected or deleted, and to object to certain processing. If you're a client in the DIFC or ADGM free zones, their own data protection regimes may also apply to you.",
      },
      { type: "h3", text: "Making a request" },
      {
        type: "p",
        text: `Write to ${PH.privacyEmail}. We may ask for information to verify it's really you asking. We aim to respond within one month under the GDPR and UK GDPR, and within 45 days under US state rules; where another region's law sets a different deadline, we follow that one.`,
      },
    ],
  },
  {
    id: "ai-and-automation",
    title: "AI, call recording and automated decisions",
    blocks: [
      {
        type: "list",
        items: [
          "Voice AI answers missed calls for clients. Anyone who reaches it is told they're speaking to an assistant, not a person.",
          `Calls handled by the Voice AI are recorded and transcribed so the automation can work and so the client can review what happened. ${PH.voiceProvider} processes the audio. Recordings and transcripts are kept for ${PH.retention} and are accessible to the client and to the people on our side who support their account.`,
          "WhatsApp, DM and other message automations similarly log the conversation so it can be followed up and reviewed.",
        ],
      },
      {
        type: "p",
        text: "Recording and messaging consent rules differ by region. Several US states require every party's consent before a call can be recorded. Europe requires a lawful basis and a clear notice at the point of the call. The UAE and Saudi Arabia have their own rules on recording and consent. The client's customers are the client's, so the client is responsible for giving them the right notice; we help set that notice up as part of the automation.",
      },
      {
        type: "p",
        text: `We do not use client data to train any AI model. ${PH.modelProvider}'s terms back this; we'll name the specific commitment here once the provider and terms are confirmed.`,
      },
      {
        type: "p",
        text: "No automated system makes a decision with a legal or similarly significant effect about anyone on its own. A missed-call booking or a lead reply drafted by AI still runs through the client's own process; nothing life-changing is decided by a machine acting alone.",
      },
    ],
  },
  {
    id: "marketing",
    title: "Marketing",
    blocks: [
      {
        type: "p",
        text: "We send email about our own services to people who've asked to hear from us, or who are already talking to us about a project. Every email has a one-click unsubscribe. We follow the marketing rules of the recipient's own country, including opt-in requirements where they apply.",
      },
    ],
  },
  {
    id: "children",
    title: "Children",
    blocks: [
      {
        type: "p",
        text: "Vartha is a business service, not aimed at anyone under 18. We don't knowingly collect personal data from children, and if we learn we have, we'll delete it.",
      },
    ],
  },
  {
    id: "for-clients",
    title: "For our clients: how we handle your data",
    blocks: [
      {
        type: "list",
        items: [
          "A data processing agreement is available and forms part of our contract with you.",
          "We act only on your documented instructions.",
          "The sub-processors we use are listed above; we tell you before adding a new one.",
          `When the engagement ends, we delete or return your data within ${PH.retention}.`,
          "If one of your customers contacts us directly about their data, we pass the request to you rather than act on it ourselves, since you're the controller for it.",
          "Access to your account, on our side, is limited to the people who work on it.",
        ],
      },
    ],
  },
  {
    id: "changes",
    title: "Changes",
    blocks: [
      {
        type: "p",
        text: "If we change this notice in a way that matters, we'll update the date at the top and, for significant changes, tell clients directly.",
      },
      {
        type: "table",
        columns: ["Date", "Change"],
        rows: [[PH.effectiveDate, "First published."]],
      },
    ],
  },
  {
    id: "contact",
    title: "Contact and complaints",
    blocks: [
      { type: "p", text: `Questions, requests or complaints about privacy: ${PH.privacyEmail}.` },
      { type: "p", text: `EU representative: ${PH.euRep}. UK representative: ${PH.ukRep}.` },
      {
        type: "list",
        items: [
          "People in the EU can complain to their national data protection authority.",
          "People in the UK can complain to the Information Commissioner's Office (ICO).",
          "People in the UAE can complain to the UAE Data Office.",
          "People in Saudi Arabia can complain to the Saudi Data & AI Authority (SDAIA).",
        ],
      },
    ],
  },
];

const PLACEHOLDER_RE = /\[\[[^\]]+\]\]/g;

function collectText(blocks: LegalBlock[]): string[] {
  return blocks.flatMap((b) => {
    switch (b.type) {
      case "p":
      case "h3":
      case "note":
        return [b.text];
      case "list":
        return b.items;
      case "table":
        return b.rows.flat();
    }
  });
}

export const LEGAL_PLACEHOLDERS: string[] = Array.from(
  new Set(
    [PAGE_SUMMARY, ...SHORT_VERSION, ...SECTIONS.flatMap((s) => collectText(s.blocks))]
      .flatMap((text) => text.match(PLACEHOLDER_RE) ?? []),
  ),
).sort();

/** Logs the placeholders still in the text. The privacy page calls this at build time. */
export function warnLegalPlaceholders() {
  if (LEGAL_PLACEHOLDERS.length === 0) return;
  console.warn(
    `[legal] ${LEGAL_PLACEHOLDERS.length} placeholder(s) still in content/legal.ts: ${LEGAL_PLACEHOLDERS.join(", ")}`,
  );
}
