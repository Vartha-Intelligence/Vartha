"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  Home as HomeIcon,
  Plus,
  Share,
  TrendingUp,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { industries, getIndustry, type TimeRange } from "@/data/demo-data";
import { DashboardPreview } from "@/components/dashboard/dashboard-preview";
import { Mark } from "@/components/brand/mark";

const RANGES: TimeRange[] = ["7D", "30D", "90D", "12M"];

function PaymentToast({ text }: { text: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inTimer = setTimeout(() => setShow(true), reduce ? 300 : 6000);
    const outTimer = setTimeout(() => setShow(false), (reduce ? 300 : 6000) + 5000);
    return () => {
      clearTimeout(inTimer);
      clearTimeout(outTimer);
    };
  }, [text]);

  return (
    <div
      className={cn(
        "absolute inset-x-3 top-3 z-20 flex items-center gap-2 rounded-[14px] bg-night-2/95 p-3 shadow-2xl backdrop-blur transition-all duration-500",
        show ? "translate-y-0 opacity-100" : "-translate-y-16 opacity-0",
      )}
    >
      <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-brass/15">
        <TrendingUp className="size-4 text-brass" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-cream">Vartha</p>
        <p className="truncate text-xs text-ash">{text}</p>
      </div>
    </div>
  );
}

function PhoneFrame({ industry }: { industry: string }) {
  const data = getIndustry(industry);
  const toastItem = data.activity.find((a) => a.amount?.startsWith("+"));

  return (
    <div className="relative mx-auto w-full max-w-sm overflow-hidden rounded-frame">
      <Image
        src="/art/fjord-mountains.webp"
        alt=""
        fill
        className="object-cover"
        sizes="(min-width: 768px) 480px, 100vw"
      />
      <div className="absolute inset-0 bg-night/55" />
      <div className="relative flex justify-center px-4 py-10 md:py-16">
        <div className="relative flex h-[720px] w-[360px] max-w-full flex-col overflow-hidden rounded-[42px] border-[6px] border-night-3 bg-night-2 shadow-2xl">
          <div className="absolute left-1/2 top-2 z-10 h-5 w-28 -translate-x-1/2 rounded-full bg-night" />
          <div className="relative flex-1 overflow-hidden pt-8">
            <DashboardPreview industry={industry} variant="phone" />
            {toastItem && (
              <PaymentToast text={`New payment ${toastItem.amount}, ${toastItem.source}`} />
            )}
          </div>
          <div className="flex items-center justify-around border-t border-line bg-night-2 py-3">
            {[
              { icon: HomeIcon, label: "Home", active: true },
              { icon: TrendingUp, label: "Revenue" },
              { icon: Users, label: "Leads" },
              { icon: Bell, label: "Alerts" },
            ].map((tab) => (
              <button
                key={tab.label}
                className={cn(
                  "flex flex-col items-center gap-1 text-[10px]",
                  tab.active ? "text-brass" : "text-ash",
                )}
              >
                <tab.icon className="size-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AddToHomeScreen() {
  return (
    <div className="rounded-[14px] bg-night-2 p-6">
      <div className="flex items-center gap-3">
        <img src="/vartha-app-icon.svg" alt="" className="size-[60px] rounded-[14px]" />
        <div className="flex gap-1.5">
          {["#25D366", "#3B82F6", "#A09E97"].map((c) => (
            <span
              key={c}
              className="size-[60px] rounded-[14px] opacity-70"
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>
      <h3 className="mt-4 text-base font-medium text-cream">Add to your home screen</h3>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="flex items-start gap-2 text-sm text-ash">
          <Share className="mt-0.5 size-4 shrink-0 text-brass" />
          <p>
            <span className="text-cream">iPhone:</span> tap Share, then &quot;Add to Home
            Screen&quot;.
          </p>
        </div>
        <div className="flex items-start gap-2 text-sm text-ash">
          <Plus className="mt-0.5 size-4 shrink-0 text-brass" />
          <p>
            <span className="text-cream">Android:</span> tap the ⋮ menu, then &quot;Add to
            Home screen&quot;.
          </p>
        </div>
      </div>
    </div>
  );
}

export function DemoView() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const industrySlug = searchParams.get("industry") ?? "hvac";
  const industry = useMemo(() => getIndustry(industrySlug), [industrySlug]);

  const [range, setRange] = useState<TimeRange>("30D");
  const [view, setView] = useState<"desktop" | "phone">("desktop");

  useEffect(() => {
    if (window.innerWidth < 768) setView("phone");
  }, []);

  const setIndustry = useCallback(
    (slug: string) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("industry", slug);
      router.replace(`/demo?${params.toString()}`, { scroll: false });
    },
    [router, searchParams],
  );

  return (
    <div className="min-h-screen bg-night pb-24">
      <header className="sticky top-0 z-40 border-b border-line bg-night-2/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-3 px-5 py-3 md:px-8">
          <Link href="/" className="mr-2 flex items-center gap-2 text-ash hover:text-cream">
            <ArrowLeft className="size-4" />
            <Mark className="size-5" />
          </Link>

          <Select value={industrySlug} onValueChange={setIndustry}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {industries.map((ind) => (
                <SelectItem key={ind.slug} value={ind.slug}>
                  {ind.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="flex items-center gap-1 rounded-full bg-night-3 p-1">
            {RANGES.map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs",
                  range === r ? "bg-brass text-ink" : "text-ash hover:text-cream",
                )}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1 rounded-full bg-night-3 p-1">
            {(["desktop", "phone"] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={cn(
                  "rounded-full px-3 py-1.5 text-xs capitalize",
                  view === v ? "bg-brass text-ink" : "text-ash hover:text-cream",
                )}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="ml-auto">
            <Badge variant="brass">Sample data</Badge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10 md:px-8">
        {view === "desktop" ? (
          <div className="overflow-hidden rounded-2xl border border-line shadow-2xl">
            <DashboardPreview industry={industrySlug} variant="full" timeRange={range} />
          </div>
        ) : (
          <PhoneFrame industry={industrySlug} />
        )}

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_360px] lg:items-center">
          <AddToHomeScreen />
          <div className="rounded-[14px] bg-night-2 p-6 text-center lg:text-left">
            <h3 className="text-lg font-medium text-cream">
              Want this with your numbers?
            </h3>
            <Button className="mt-4" asChild>
              <a href="/#book-a-call">
                Book a 20-minute call <ArrowRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
