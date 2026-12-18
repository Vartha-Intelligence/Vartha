import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { pageJsonLd } from "@core";
import { BOOKING_URL, EFFECTIVE_DATE, PAGES, PRIVACY_PAGE, PAGE_SUMMARY, SECTIONS, SHORT_VERSION, warnLegalPlaceholders, type LegalBlock, type LegalSection } from "@content";
import { Mark } from "../brand/mark";
import { JsonLd } from "../seo/json-ld";


const PLACEHOLDER_RE = /(\[\[[^\]]+\]\])/g;

/** Splits "[[ PLACEHOLDER ]]" tokens out of copy and renders them in brass. */
function renderText(text: string): ReactNode {
  return text.split(PLACEHOLDER_RE).map((part, i) =>
    /^\[\[[^\]]+\]\]$/.test(part) ? (
      <span key={i} className="placeholder">{part}</span>
    ) : (
      part
    ),
  );
}

function Blocks({ blocks }: { blocks: LegalBlock[] }) {
  return (
    <>
      {blocks.map((b, i) => {
        if (b.type === "p") return <p key={i} className="text-ash leading-relaxed">{renderText(b.text)}</p>;
        if (b.type === "h3") return <h3 key={i} className="font-display text-xl text-cream">{renderText(b.text)}</h3>;
        if (b.type === "note")
          return (
            <p key={i} className="border-l-2 border-brass/40 pl-4 text-sm text-ash/80">
              {renderText(b.text)}
            </p>
          );
        if (b.type === "list")
          return (
            <ul key={i} className="space-y-2">
              {b.items.map((item, j) => (
                <li key={j} className="flex gap-3 text-ash">
                  <span aria-hidden className="text-brass">
                    &ndash;
                  </span>
                  <span className="leading-relaxed">{renderText(item)}</span>
                </li>
              ))}
            </ul>
          );
        // more than 3 columns: stack into labelled rows on phones instead of
        // squashing the table or forcing a horizontal scroll to read it.
        const stack = b.columns.length > 3;
        return (
          <div key={i} className="overflow-x-auto" tabIndex={0} role="region" aria-label={b.caption ?? "Table"}>
            {b.caption && <p className="mb-2 text-xs uppercase tracking-[0.2em] text-ash">{b.caption}</p>}
            <table className={`legal-table${stack ? " legal-table--stack" : ""}`}>
              <thead>
                <tr>
                  {b.columns.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, r) => (
                  <tr key={r}>
                    {row.map((cell, c) => (
                      <td key={c} data-label={b.columns[c]} className="text-ash">
                        {renderText(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}

function SectionBlock({ section }: { section: LegalSection }) {
  return (
    <section id={section.id} className="space-y-4 border-t border-white/10 pt-12 first:border-t-0 first:pt-0">
      <h2 className="font-display text-2xl md:text-3xl">{section.title}</h2>
      <Blocks blocks={section.blocks} />
    </section>
  );
}

export function PrivacyPage() {
  warnLegalPlaceholders();
  const toc = SECTIONS.map((s) => ({ id: s.id, title: s.title }));
  const [content, contact] = [SECTIONS.filter((s) => s.id !== "contact"), SECTIONS.find((s) => s.id === "contact")!];

  return (
    <>
      <JsonLd data={pageJsonLd(PAGES.privacy)} />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-night md:bg-night/60 md:backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link href="/" className="group flex min-h-11 items-center gap-3" aria-label="Vartha home">
            <Mark className="h-6 w-6 transition-transform duration-500 group-hover:rotate-90" />
            <span className="text-sm font-semibold tracking-[0.3em]">VARTHA</span>
          </Link>
          <Link href="/" className="link-draw flex min-h-11 items-center text-sm text-ash">
            Back to home
          </Link>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-6 pb-16 pt-32 md:pb-24">
        <div className="max-w-[70ch]">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-ash">{PRIVACY_PAGE.eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl leading-tight md:text-7xl">{PRIVACY_PAGE.title}</h1>
          <p className="mt-5 text-lg text-ash">{PAGE_SUMMARY}</p>
          <p className="mt-2 text-sm text-ash">{PRIVACY_PAGE.lastUpdated} {renderText(EFFECTIVE_DATE)}</p>
        </div>

        <div className="mt-12 line-hover max-w-[70ch] rounded-xl border border-white/10 p-8">
          <h2 className="font-display text-xl">{PRIVACY_PAGE.shortVersion}</h2>
          <ul className="mt-5 space-y-3">
            {SHORT_VERSION.map((item) => (
              <li key={item} className="flex gap-3 text-ash">
                <span aria-hidden className="text-brass">
                  &ndash;
                </span>
                <span className="leading-relaxed">{renderText(item)}</span>
              </li>
            ))}
          </ul>
        </div>

        <details className="line-hover mt-10 rounded-lg border border-white/10 p-4 lg:hidden">
          <summary className="cursor-pointer text-sm font-medium">{PRIVACY_PAGE.contents}</summary>
          <nav aria-label="Contents (mobile)" className="mt-2 text-sm">
            {toc.map((t) => (
              <a key={t.id} href={`#${t.id}`} className="flex min-h-11 items-center text-ash hover:text-cream">
                {t.title}
              </a>
            ))}
          </nav>
        </details>

        <div className="mt-16 grid gap-12 lg:grid-cols-[200px_1fr] lg:gap-16">
          <aside className="hidden lg:block">
            <nav aria-label="Contents" className="sticky top-28 space-y-2 text-sm">
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-ash">{PRIVACY_PAGE.contents}</p>
              {toc.map((t) => (
                <a key={t.id} href={`#${t.id}`} className="link-draw block text-ash hover:text-cream">
                  {t.title}
                </a>
              ))}
            </nav>
          </aside>

          <div className="min-w-0 max-w-[70ch] space-y-12">
            {content.map((section) => (
              <SectionBlock key={section.id} section={section} />
            ))}
          </div>
        </div>

        <a href="#top" className="link-draw mt-16 flex min-h-11 w-fit items-center text-sm text-ash">
          Back to top
        </a>
      </main>

      <footer id={contact.id} className="border-t border-white/10 bg-night-2 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-3xl space-y-8">
          <h2 className="font-display text-2xl md:text-3xl">{contact.title}</h2>
          <Blocks blocks={contact.blocks} />
          <div className="flex flex-wrap items-center gap-6 border-t border-white/10 pt-8">
            <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              {PRIVACY_PAGE.bookCta} <ArrowRight size={18} />
            </a>
            <Link href="/" className="link-draw flex min-h-11 items-center text-sm text-ash">
              Back to home
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
