# Legal to-do, before /privacy goes live for real

The `/privacy` page renders from `lib/legal.ts`. Everything below is either a
placeholder in that file (marked `[[ LIKE THIS ]]`) or a decision that needs
a lawyer, not code. Fill in `lib/legal.ts` and the warning that prints at
`npm run build` / `npm run dev` will tell you when every placeholder is gone.

## Needs a decision

- [ ] **Legal entity name, registered address, registration number.** Which
      entity is actually contracting with clients? (`[[ LEGAL ENTITY NAME ]]`,
      `[[ REGISTERED ADDRESS ]]`, `[[ REGISTRATION NUMBER ]]`)
- [ ] **Privacy contact inbox.** A real, monitored address for
      `[[ PRIVACY EMAIL ]]`.
- [ ] **EU Article 27 representative.** Required for a non-EU company
      offering services to people in the EU, unless an exemption applies
      (occasional, low-risk processing — worth checking with a lawyer rather
      than assuming). (`[[ EU ARTICLE 27 REPRESENTATIVE ]]`)
- [ ] **UK representative.** Same question, under the UK GDPR.
      (`[[ UK REPRESENTATIVE ]]`)
- [ ] **Whether a DPO is legally required.** Depends on processing volume
      and type once the client base is larger; not assumed either way in the
      current copy.
- [ ] **Hosting provider and region.** Wherever the site and any client data
      actually end up hosted. (`[[ HOSTING PROVIDER AND REGION ]]`)
- [ ] **Booking tool.** Cal.com, Calendly, or similar — `BOOKING_URL` in
      `lib/content.ts` is currently a dead anchor (`#book-a-call`), not a real
      link. (`[[ BOOKING TOOL ]]`)
- [ ] **Email provider** used for client and marketing email.
      (`[[ EMAIL PROVIDER ]]`)
- [ ] **Voice AI provider** powering the missed-call automation.
      (`[[ VOICE AI PROVIDER ]]`)
- [ ] **AI model provider(s)** behind the automations (lead replies,
      reactivation messages), and their no-training-on-customer-data
      commitment, quoted or linked precisely rather than paraphrased.
      (`[[ MODEL PROVIDER ]]`)
- [ ] **Retention periods**, per data type in the "How long we keep things"
      table. Right now every row is a single placeholder
      (`[[ RETENTION PERIOD ]]`); these can differ per data type once
      decided.
- [ ] **Effective date** for first publication. (`[[ EFFECTIVE DATE ]]`)

## Paperwork to put in place

- [ ] **Data processing agreement (DPA) template** for clients. The page
      says one "is available"; write it and make that true.
- [ ] **Call recording notices**, per country, for Voice AI and message
      automations. US states split between one-party and all-party consent
      for call recording; the client's outbound notice needs to reflect
      whichever states their customers are in.
- [ ] **Sub-processor list**, finalized. The table in `lib/legal.ts` currently
      has placeholder rows for hosting, the booking tool, email, the voice
      provider and the model provider — replace with the real vendors as
      they're chosen, and only the ones actually in use.
- [ ] **Cross-border transfer paperwork**: EU Standard Contractual Clauses, a
      transfer impact assessment, and the UK's International Data Transfer
      Addendum (or a UK-specific IDTA). None of this is signed yet; the page
      says so.
- [ ] **UAE and Saudi registration or filing questions.** Check whether the
      UAE PDPL or Saudi PDPL impose any registration, filing or local
      representative requirement on a foreign processor at our current scale.
- [ ] **Terms of service.** Referenced implicitly (client contracts, DPA) but
      doesn't exist yet as a standalone document.
- [ ] **Re-check the UAE PDPL executive regulations before publishing.** They
      were still pending as of the last public update visible to me when this
      was written (2026). Confirm their status and update the transfers and
      rights sections if anything material changed.

## Not legal, but adjacent

- [ ] Once a real booking tool is chosen, decide if it's embedded or stays a
      plain outbound link. The page currently says we link out rather than
      embed, specifically to avoid loading third-party cookies without
      consent — if that changes, the consent flow (`CookieSettings` in
      `components/ui/cookie-settings.tsx`) needs to actually do something.
- [ ] If analytics or a booking embed is ever added, wire a real consent
      banner into `CookieSettings`, and update the "Cookies, storage and
      tracking" table in `lib/legal.ts` away from "nothing set."
