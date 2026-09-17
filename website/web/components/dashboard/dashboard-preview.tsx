"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  Minus,
  TrendingUp,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  type Industry,
  type TimeRange,
  type Tone,
  formatMoney,
  getIndustry,
  getService,
  heroKpi,
  last30Days,
  relativeTime,
  secondaryKpis,
} from "@/data/demo-data";
import { RevenueChart, Sparkline } from "./charts";

const TONE_COLOR: Record<Tone, string> = {
  good: "text-good",
  bad: "text-bad",
  neutral: "text-ash",
};

const ALERT_ICON = { bad: AlertTriangle, warn: Bell, good: TrendingUp };
const ALERT_COLOR = { bad: "#E5534B", warn: "#E3B341", good: "#4CAF7A" };

function ToneArrow({ tone }: { tone: Tone }) {
  if (tone === "good") return <ArrowUpRight className="size-3.5" />;
  if (tone === "bad") return <ArrowDownRight className="size-3.5" />;
  return <Minus className="size-3.5" />;
}

function SyncDot() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass opacity-60" />
      <span className="relative inline-flex size-2 rounded-full bg-brass" />
    </span>
  );
}

function SourceChips({ sources }: { sources: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {sources.map((s) => (
        <span
          key={s}
          className="rounded-full border border-line px-2 py-0.5 text-[11px] text-ash"
        >
          {s}
        </span>
      ))}
    </div>
  );
}

function Header({ industry, compact }: { industry: Industry; compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-2">
      <div>
        <p className={cn("font-medium text-cream", compact ? "text-sm" : "text-base")}>
          {industry.business}
        </p>
        <p className="text-xs text-ash">{industry.city}</p>
      </div>
      {!compact && (
        <div className="flex flex-col items-end gap-1.5">
          <span className="inline-flex items-center gap-1.5 text-xs text-ash">
            <SyncDot />
            Synced from Google Sheet · just now
          </span>
          <SourceChips sources={industry.connectedSources} />
        </div>
      )}
    </div>
  );
}

function HeroKpi({ industry, big = false }: { industry: Industry; big?: boolean }) {
  const hero = heroKpi(industry);
  return (
    <div>
      <p className="text-[13px] text-ash">{hero.label}</p>
      <p
        className={cn(
          "tabular-nums font-semibold text-cream",
          big ? "text-4xl md:text-5xl" : "text-3xl",
        )}
      >
        {hero.value}
      </p>
      <p className={cn("mt-1 inline-flex items-center gap-1 text-xs", TONE_COLOR[hero.tone])}>
        <ToneArrow tone={hero.tone} />
        {hero.change}
      </p>
    </div>
  );
}

function KpiTile({ label, value, change, tone }: { label: string; value: string; change: string; tone: Tone }) {
  return (
    <div className="rounded-[10px] bg-night-2 p-3">
      <p className="text-[11px] text-ash">{label}</p>
      <p className="tabular-nums mt-1 text-lg font-semibold text-cream">{value}</p>
      <p className={cn("mt-0.5 inline-flex items-center gap-1 text-[11px]", TONE_COLOR[tone])}>
        <ToneArrow tone={tone} />
        {change}
      </p>
    </div>
  );
}

function LeadsBySource({ industry }: { industry: Industry }) {
  const max = Math.max(...industry.leadsBySource.map((l) => l.leads));
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-ash">Leads by source</p>
      {industry.leadsBySource.map((l) => (
        <div key={l.source} className="flex items-center gap-2 text-xs">
          <span className="w-24 shrink-0 truncate text-ash">{l.source}</span>
          <div className="h-2 flex-1 rounded-full bg-night-3">
            <div
              className="h-2 rounded-full bg-[#BA8530]"
              style={{ width: `${(l.leads / max) * 100}%` }}
            />
          </div>
          <span className="tabular-nums w-6 text-right text-cream">{l.leads}</span>
        </div>
      ))}
    </div>
  );
}

function Funnel({ industry }: { industry: Industry }) {
  const max = industry.funnel[0]?.count ?? 1;
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-ash">Funnel</p>
      {industry.funnel.map((f, i) => {
        const prev = industry.funnel[i - 1];
        const rate = prev ? Math.round((f.count / prev.count) * 100) : null;
        return (
          <div key={f.stage} className="text-xs">
            <div className="mb-1 flex items-center justify-between text-ash">
              <span>{f.stage}</span>
              <span className="tabular-nums text-cream">
                {f.count}
                {rate !== null && <span className="ml-1 text-ash">({rate}% →)</span>}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-night-3">
              <div
                className="h-1.5 rounded-full bg-[#BA8530]"
                style={{ width: `${(f.count / max) * 100}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function ActivityFeed({ industry, limit }: { industry: Industry; limit?: number }) {
  const items = limit ? industry.activity.slice(0, limit) : industry.activity;
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-ash">Activity</p>
      {items.map((a, i) => (
        <div key={i} className="flex items-start justify-between gap-3 text-xs">
          <div className="min-w-0">
            <span className="mr-2 rounded-full border border-line px-1.5 py-0.5 text-[10px] text-ash">
              {a.source}
            </span>
            <span className="text-cream/90">{a.text}</span>
            <p className="mt-0.5 text-ash">{relativeTime(a.minutesAgo)}</p>
          </div>
          {a.amount && (
            <span
              className={cn(
                "tabular-nums shrink-0 font-medium",
                a.amount.startsWith("+") ? "text-cream" : "text-ash",
              )}
            >
              {a.amount}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

function Alerts({ industry, limit }: { industry: Industry; limit?: number }) {
  const items = limit ? industry.alerts.slice(0, limit) : industry.alerts;
  return (
    <div className="space-y-3">
      <p className="text-xs font-medium text-ash">Alerts</p>
      {items.map((a, i) => {
        const Icon = ALERT_ICON[a.level];
        const service = getService(a.fixedBy ?? undefined);
        return (
          <div key={i} className="rounded-[10px] bg-night-2 p-3">
            <div className="flex items-start gap-2">
              <Icon className="mt-0.5 size-4 shrink-0" style={{ color: ALERT_COLOR[a.level] }} />
              <div>
                <p className="text-[13px] leading-snug text-cream">{a.title}</p>
                <p className="mt-0.5 text-xs leading-snug text-ash">{a.detail}</p>
                {service && (
                  <Link
                    href="/#after-the-dashboard"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs text-brass hover:underline"
                  >
                    What we&apos;d do: {service.name} <ArrowUpRight className="size-3" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------------------------- Variants ---------------------------------- */

function CompactPreview({ industry }: { industry: Industry }) {
  const topAlert = industry.alerts[0];
  const Icon = topAlert ? ALERT_ICON[topAlert.level] : TrendingUp;
  return (
    <div className="flex h-full w-full flex-col justify-between gap-3 bg-night-2 p-4 text-left md:p-6">
      <Header industry={industry} compact />
      <HeroKpi industry={industry} />
      <div className="-mx-1">
        <Sparkline data={last30Days(industry)} />
      </div>
      {topAlert && (
        <div className="flex items-start gap-2 rounded-[10px] bg-night-3 p-2.5">
          <Icon className="mt-0.5 size-4 shrink-0" style={{ color: ALERT_COLOR[topAlert.level] }} />
          <p className="text-xs leading-snug text-cream/90">{topAlert.title}</p>
        </div>
      )}
    </div>
  );
}

function FullPreview({ industry, timeRange }: { industry: Industry; timeRange: TimeRange }) {
  return (
    <div className="flex h-full w-full flex-col gap-5 bg-night-2 p-5 text-left md:p-6">
      <Header industry={industry} />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <div className="col-span-2 rounded-[10px] bg-night-3 p-4 md:col-span-2">
          <HeroKpi industry={industry} big />
        </div>
        {secondaryKpis(industry).map((k) => (
          <KpiTile key={k.label} {...k} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1fr_280px]">
        <div className="h-56 rounded-[10px] bg-night-3 p-4 md:h-64">
          <RevenueChart industry={industry} range={timeRange} />
        </div>
        <Alerts industry={industry} />
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-[10px] bg-night-3 p-4">
          <LeadsBySource industry={industry} />
        </div>
        <div className="rounded-[10px] bg-night-3 p-4">
          <Funnel industry={industry} />
        </div>
        <div className="rounded-[10px] bg-night-3 p-4">
          <ActivityFeed industry={industry} />
        </div>
      </div>
    </div>
  );
}

function PhonePreview({ industry }: { industry: Industry }) {
  return (
    <div className="flex h-full w-full flex-col gap-4 bg-night-2 p-4 text-left">
      <div className="flex items-center gap-2">
        <img src="/vartha-app-icon.svg" alt="" className="size-8 rounded-[8px]" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-cream">{industry.business}</p>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-ash">
            <SyncDot /> Synced · just now
          </span>
        </div>
      </div>

      <div className="rounded-[10px] bg-night-3 p-4">
        <HeroKpi industry={industry} big />
        <div className="-mx-1 mt-2">
          <Sparkline data={last30Days(industry)} />
        </div>
      </div>

      <Alerts industry={industry} limit={2} />

      <div className="grid grid-cols-2 gap-3">
        {secondaryKpis(industry).map((k) => (
          <KpiTile key={k.label} {...k} />
        ))}
      </div>

      <div className="rounded-[10px] bg-night-3 p-4">
        <ActivityFeed industry={industry} limit={4} />
      </div>
    </div>
  );
}

export type DashboardVariant = "compact" | "full" | "phone";

export type DashboardPreviewProps = {
  industry?: string;
  variant?: DashboardVariant;
  timeRange?: TimeRange;
  className?: string;
};

export function DashboardPreview({
  industry: industrySlug,
  variant = "full",
  timeRange = "30D",
  className,
}: DashboardPreviewProps) {
  const industry = getIndustry(industrySlug);
  return (
    <div className={cn("h-full w-full overflow-hidden rounded-2xl", className)}>
      {variant === "compact" && <CompactPreview industry={industry} />}
      {variant === "full" && <FullPreview industry={industry} timeRange={timeRange} />}
      {variant === "phone" && <PhonePreview industry={industry} />}
    </div>
  );
}

export { Alerts, ActivityFeed, Funnel, LeadsBySource, KpiTile, HeroKpi, Header as DashboardHeader };
