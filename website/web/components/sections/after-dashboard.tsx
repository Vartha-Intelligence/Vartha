"use client";

import Image from "next/image";
import { Phone, Star } from "lucide-react";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

const TABS = [
  {
    id: "voice",
    label: "Answer every call",
    card: "Missed call, 9:42 pm → answered, job booked for Thu 10:00",
  },
  {
    id: "reply",
    label: "Reply in minutes",
    card: "New lead → replied in 38 seconds",
  },
  {
    id: "reactivation",
    label: "Wake up old leads",
    card: "312 old quotes → 14 replied this week",
  },
  {
    id: "reviews",
    label: "Get more reviews",
    card: "Job done → review request sent → ★★★★★",
  },
  {
    id: "ads",
    label: "Fill the pipeline",
    card: "Ads → 46 new leads this month",
  },
];

export function AfterDashboard() {
  return (
    <section
      id="after-the-dashboard"
      className="mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32"
    >
      <h2 className="font-display text-3xl text-cream md:text-4xl">
        Once you can see it, we help you fix it.
      </h2>
      <p className="mt-3 max-w-xl text-ash">
        The dashboard shows where money is leaking. These are the things we run for you
        once it does.
      </p>

      <Tabs defaultValue="voice" className="mt-10">
        <TabsList className="w-full flex-wrap justify-start gap-1 overflow-x-auto md:justify-center">
          {TABS.map((t) => (
            <TabsTrigger key={t.id} value={t.id} className="whitespace-nowrap">
              {t.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {TABS.map((t) => (
          <TabsContent key={t.id} value={t.id}>
            <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-frame">
              <Image
                src="/art/fjord-mountains.webp"
                alt=""
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-night/45" />
              <div className="absolute inset-0 flex items-end p-6 md:items-center md:justify-center">
                <div className="flex max-w-sm items-start gap-3 rounded-[14px] bg-night-2/95 p-4 shadow-2xl backdrop-blur">
                  {t.id === "reviews" ? (
                    <Star className="mt-0.5 size-4 shrink-0 text-brass" />
                  ) : (
                    <Phone className="mt-0.5 size-4 shrink-0 text-brass" />
                  )}
                  <p className="text-sm text-cream">{t.card}</p>
                </div>
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>

      <p className="mt-6 text-sm text-ash">Monthly plans, no long contracts.</p>
    </section>
  );
}
