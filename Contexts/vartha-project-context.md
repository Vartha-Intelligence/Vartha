# Vartha: project context

Working document for the agency Rudra Pratap Yadav is building. Covers what the business is, the offer stack, the naming work, the brand direction, and what is still undecided.

Last updated: 12 September 2026

---

## 1. What this is

An agency, India-based, selling to small businesses abroad. Two-stage model:

1. **Get in the door with a dashboard.** A paid, useful, low-risk first purchase.
2. **Become their revenue operations.** Once trust exists, sell the automation retainers that are the actual business.

The category name that fits best for US and European buyers is **revenue operations agency**. Alternatives considered: business intelligence and automation agency, AI systems agency, AI automation agency. "Revenue operations" wins because it names a business outcome rather than a technology, which is how the buyer thinks.

The one-line description, written for a form field asking what Vartha sells:

> Done-for-you revenue dashboards for small businesses (clinics, trades, gyms, small firms) in the US, Europe and the Gulf. Their Stripe, QuickBooks and HubSpot data flows into one live screen they save to their phone. After that we run their follow-up: missed-call voice agents, lead reactivation, review collection, WhatsApp, ads.

"Done-for-you" is load-bearing. It signals service, not software, which is the distinction buyers need immediately.

---

## 2. The name

**Vartha**, from Sanskrit *vārttā*.

In Kautilya's *Arthashastra*, *vārttā* is one of the four branches of knowledge (alongside *ānvīkṣikī*, *trayī* and *daṇḍanīti*). It covers agriculture, cattle-rearing and trade: the economic machinery that keeps a state solvent. Reasonable fit for a company whose job is showing owners where their money is and making more of it appear.

### Known risks with the name

- **Regional meaning.** In Malayalam, Telugu and Kannada, *vartha* reads as "news". Newspapers use the name. Not fatal, and "news about your business" is arguably on-theme, but Indian audiences will hear media before economics.
- **European collision.** VARTA is a large German battery manufacturer. Searching "varta" in Europe returns them. This matters because Europe is a target market.
- **Misspelling.** People will drop the h. Relevant when clients type the domain from a card or an email signature. Setting the wordmark in caps (VARTHA) mitigates this.

### Still to do on the name

- Domain availability check
- Trademark search in target jurisdictions
- Decide whether to pair with a descriptor (Vartha Systems, Vartha Labs, Vartha Analytics) so it carries meaning outside India

---

## 3. The product

### Dashboard (the entry offer)

- Client's data flows automatically from **Stripe, QuickBooks and HubSpot** into a Google Sheet.
- The dashboard reads that sheet fresh on **every page load** and renders revenue, sales and leads as graphs.
- Hosted on **Netlify** or similar. Claude connected to Google Drive and Netlify via connectors.
- Responsive for desktop and Android.
- Includes notifications.
- **Six templates** planned, to keep delivery repeatable.

**Critical delivery detail:** the dashboard is meant to live on the client's **phone home screen** as a saved browser link that opens like an app. Not a native app. This has a real consequence for branding, covered in section 5.

**Pricing:** $500 to $2,000 setup depending on business size, plus $100 to $150 per month maintenance.

### The upsell stack (the actual business)

Offered after a successful first month, once the relationship exists. A free website is given first, unpaid, to deepen trust before selling anything else.

| Service | Trigger | Price |
|---|---|---|
| Voice AI | Calls missed on weekends and after hours | $800/mo |
| Speed to Lead | Leads pile up unanswered | $500 to $2,500/mo |
| Lead Reactivation | Large untouched contact database | $1,500 |
| Google Review Agent | Reaches past and present clients for reviews | TBD |
| WhatsApp AI | Channel DMs | $500/mo |
| Website Widget | High traffic, low conversion | $300/mo |
| Meta / Google Ads | Needs more leads entirely | TBD |

Intent is to bundle these into monthly packages rather than sell individually.

---

## 4. Markets and customers

**Targets:** United States, western Europe, Middle East (Abu Dhabi and the wider Gulf). Acknowledged that each needs a different go-to-market approach, which is not yet worked out.

**Customer profile:** owner-operated small businesses. Dental clinics, plumbing and trades, gyms, small law practices. They are competent at their trade and have no visibility on their numbers. Data is scattered across Stripe, QuickBooks and a spreadsheet nobody opens. They discover a bad month from the bank balance.

**Problem being solved, stated plainly:** owners cannot see their business, and they lose leads because nobody follows up fast enough. Vartha sells visibility first, then speed.

---

## 5. Brand direction

### The governing constraint

Because the dashboard is saved to the client's home screen, the logo's real job is **being a 32px icon in a grid next to WhatsApp**, not looking good in a website header. Any mark that needs 200px to read is disqualified. All concepts below were built inside a 64pt square and tested at 60, 44 and 32px on light and dark.

### Palette

| Role | Hex | Notes |
|---|---|---|
| Ink | `#1B2A4A` | Deep ledger navy. Primary. |
| Brass | `#B3893F` | Muted gold. Carries the wealth idea without tipping into gold-rush yellow. Reads well in the Gulf and Europe. |
| Slate | `#5A6880` | Secondary text. |
| Paper | `#FFFFFF` | Ground. |

Dark-context variants: ink becomes `#F2F0EB`, brass becomes `#D6A957`.

### Typography

- **Archivo** for the wordmark and interface. Grotesque, slightly condensed, editorial and data-adjacent. Chosen over the Inter/Manrope default.
- **Newsreader** for scholarly or editorial notes, including anything referencing the etymology.

Wordmark options still open: Archivo 600 tight (sentence case), Archivo 700 tracked (caps), Newsreader 400 (serif). Caps buys authority and fixes the dropped-h misspelling; sentence case is warmer in a signature.

### Round one concepts

Four directions produced, each with its honest weakness.

**1. The turn.** A V made of two strokes, the heavy one falling and the light one recovering past the start height. Reads simultaneously as the letter, a trend line, and the before-and-after being sold. *Weakness: at a glance it reads as a checkmark, the most crowded shape in software. Easy to like, hard to own.*

**2. The glyph.** The Devanagari व reduced to three geometric parts: headline bar, stem, open brass bowl. Indian audiences read a letter; others read an abstract counter-form. *Weakness: the most visibly Indian option, which fights any positioning where the client shouldn't be thinking about where you're based.*

**3. The gateway.** A pointed arch with a brass doorway. The form belongs to the torana, the mihrab and the Gothic nave at once, which is unusually useful for a brand aimed at India, the Gulf and the West. Also matches the strategy: dashboard is the door, retainers are the building. *Weakness: arches read institutional, closer to a bank than a team shipping automations. Least obviously about data.*

**4. The step.** One baseline, one rise, one new level in brass. Nothing to explain, nothing to misread at any size. *Weakness: restraint this severe only reads as confidence if everything around it is immaculate.*

Recommendation given: the glyph is the only one nobody could arrive at by accident; the step is the safest and will never embarrass. SVG source for all four is in section 8.

### Round two

Five open-ended prompts were written for Claude Design, each foregrounding a different slice of context (the etymology, the customer, the three markets, the product mechanics, the business model) with no aesthetic direction given, so the outputs diverge. Run them in separate chats. If results cluster, append: *"Do not use charts, bars, upward arrows, checkmarks, or a letter V."*

Figma note: the Figma connector is authorised at account level and works in normal chat. Whether Claude Design's canvas exposes connectors is unconfirmed. Reliable route is to generate in Claude Design, then bring the chosen direction into a chat and push it to Figma from there.

---

## 6. Open questions

1. **Is the dashboard a strong enough hook?** Looker Studio does Google-Sheets-to-dashboard for free. Most owners have not heard of it, but their accountant or nephew might, after they have paid $500 to $2,000. The defensible framing is that they are buying setup and not having to think about it, which is a service sale, not a product sale. Worth deciding whether the dashboard is positioned on **time saved** or **insight they don't currently have**, because the two lead to different sales conversations and different pricing logic.
2. **Per-region go-to-market.** Acknowledged as needed, not yet designed.
3. **Pricing consistency.** Voice AI is listed at $800/mo here but was discussed as $800 setup plus $200/mo earlier. Needs resolving.
4. **Lead Reactivation at $1,500** is a one-off price in a table of monthly ones. Confirm which it is.
5. **Google Review Agent and Ads** have no pricing yet.
6. Name clearance: domain, trademark, and the VARTA collision.
7. Wordmark case decision.

---

## 7. Things worth remembering about this business

- The dashboard is a door, not a product. The economics only work if a meaningful share of dashboard clients convert to retainers. That conversion rate is the number that decides whether this works.
- The free website is a trust instrument, deliberately unpaid. Do not let it become a product.
- Six templates is the right instinct. Delivery has to be repeatable or the setup fee stops covering the labour.

---

## 8. Logo SVG source

```svg
<!-- 1. The turn -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <path d="M 10 14 L 30 46" fill="none" stroke="#1B2A4A" stroke-width="10" stroke-linecap="round"/>
  <path d="M 30 46 L 56 12" fill="none" stroke="#B3893F" stroke-width="6" stroke-linecap="round"/>
</svg>

<!-- 2. The glyph -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect x="8" y="10" width="48" height="6" rx="3" fill="#1B2A4A"/>
  <rect x="48" y="14" width="6" height="42" rx="3" fill="#1B2A4A"/>
  <path d="M 35.4 24 A 13 13 0 1 1 25.9 21.1 L 25.9 17" fill="none" stroke="#B3893F" stroke-width="6" stroke-linecap="round"/>
</svg>

<!-- 3. The gateway -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <path d="M 11 57 L 11 38 A 32 32 0 0 1 32 8 A 32 32 0 0 1 53 38 L 53 57" fill="none" stroke="#1B2A4A" stroke-width="6" stroke-linejoin="miter"/>
  <path d="M 28 57 L 28 34 A 4 4 0 0 1 36 34 L 36 57 Z" fill="#B3893F"/>
</svg>

<!-- 4. The step -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <path d="M 7 48 L 24 48" fill="none" stroke="#1B2A4A" stroke-width="8" stroke-linecap="round"/>
  <path d="M 27 45 L 37 26" fill="none" stroke="#1B2A4A" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M 40 22 L 57 22" fill="none" stroke="#B3893F" stroke-width="8" stroke-linecap="round"/>
</svg>
```
