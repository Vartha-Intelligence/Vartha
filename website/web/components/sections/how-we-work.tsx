import { Lock, PackageCheck, Wallet } from "lucide-react";

const COLUMNS = [
  {
    icon: PackageCheck,
    title: "Done for you",
    body: "No software to learn. We build it, host it and keep it running.",
  },
  {
    icon: Lock,
    title: "Your data stays yours",
    body: "It lives in your own Google Sheet. Leave any time and keep it.",
  },
  {
    icon: Wallet,
    title: "Small monthly, no lock-in",
    body: "One setup fee, then a small monthly to keep it fresh.",
  },
];

export function HowWeWork() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <c.icon className="size-5 text-brass" />
            <h3 className="mt-4 text-lg font-medium text-cream">{c.title}</h3>
            <p className="mt-2 text-sm text-ash">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
