"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Bell, MessageCircle, Sheet as SheetIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";

const ITEMS = [
  {
    title: "We connect your tools",
    body: "Stripe, QuickBooks and HubSpot feed a private Google Sheet automatically. You don't set anything up.",
  },
  {
    title: "We build your dashboard",
    body: "From templates made for your kind of business, tuned to the numbers you actually check.",
  },
  {
    title: "It lives on your phone",
    body: "Saved to your home screen, it opens like an app, right next to WhatsApp.",
  },
  {
    title: "It taps you on the shoulder",
    body: "Alerts when something moves: a record day, an overdue invoice, a pile of missed calls.",
  },
];

function ConnectScreen() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-night-2 p-6">
      <div className="flex items-center gap-3 text-xs text-ash">
        <span className="rounded-full border border-line px-2 py-1">Stripe</span>
        <span className="rounded-full border border-line px-2 py-1">QuickBooks</span>
        <span className="rounded-full border border-line px-2 py-1">HubSpot</span>
      </div>
      <div className="h-8 w-px bg-line" />
      <div className="flex items-center gap-2 rounded-[10px] bg-night-3 px-4 py-3 text-cream">
        <SheetIcon className="size-4 text-brass" />
        <span className="text-sm">Google Sheet</span>
      </div>
    </div>
  );
}

function HomeScreenMock() {
  return (
    <div className="flex h-full w-full flex-col justify-end gap-4 bg-night-2 p-6">
      <div className="grid grid-cols-4 gap-4">
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex size-12 items-center justify-center rounded-[12px] bg-night-3">
            <div className="grid size-6 grid-cols-2 grid-rows-2 gap-[2px]">
              <span className="bg-cream/60" />
              <span className="bg-cream/60" />
              <span className="bg-brass" />
              <span className="bg-cream/60" />
            </div>
          </div>
          <span className="text-[10px] text-ash">Vartha</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <div className="flex size-12 items-center justify-center rounded-[12px] bg-[#25D366]/90">
            <MessageCircle className="size-5 text-night" />
          </div>
          <span className="text-[10px] text-ash">WhatsApp</span>
        </div>
        {["Mail", "Photos"].map((label) => (
          <div key={label} className="flex flex-col items-center gap-1.5">
            <div className="size-12 rounded-[12px] bg-night-3" />
            <span className="text-[10px] text-ash">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function NotificationScreen() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-night-2 p-6">
      <div className="flex w-full max-w-xs items-start gap-3 rounded-[12px] bg-night-3 p-3 shadow-xl">
        <Bell className="mt-0.5 size-4 shrink-0 text-brass" />
        <div>
          <p className="text-xs font-medium text-cream">Vartha</p>
          <p className="mt-0.5 text-xs text-ash">
            Record day: $9,420 booked before noon.
          </p>
        </div>
      </div>
    </div>
  );
}

const SCREENS = [ConnectScreen, () => <DashboardPreview industry="hvac" variant="compact" />, HomeScreenMock, NotificationScreen];

export function HowItWorks() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setActive((a) => (a + 1) % ITEMS.length), 5000);
    return () => clearInterval(id);
  }, []);

  const Screen = SCREENS[active];

  return (
    <section id="how-it-works" className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <h2 className="font-display text-3xl text-cream md:text-4xl">
        Set up once. Check it with your coffee.
      </h2>
      <p className="mt-3 max-w-xl text-ash">
        Most owners find out about a bad month from the bank balance. By then it&apos;s
        already over. We fix that, and you don&apos;t lift a finger.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="flex flex-col">
          {ITEMS.map((item, i) => (
            <button
              key={item.title}
              onClick={() => setActive(i)}
              className={cn(
                "rounded-[14px] px-5 py-5 text-left transition-colors",
                i === active ? "bg-night-3" : "hover:bg-night-2",
              )}
            >
              <p className={cn("text-base font-medium", i === active ? "text-cream" : "text-ash")}>
                {item.title}
              </p>
              {i === active && <p className="mt-1.5 text-sm text-ash">{item.body}</p>}
            </button>
          ))}
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-frame">
          <Image
            src="/art/gleaners-hills.webp"
            alt=""
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
          <div className="absolute inset-0 bg-night/55" />
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="aspect-[9/16] h-full max-h-[420px] overflow-hidden rounded-[28px] border-4 border-night-2 shadow-2xl">
              <Screen />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
