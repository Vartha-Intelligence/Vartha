import raw from "./demo-data.json";

export type Tone = "good" | "bad" | "neutral";
export type AlertLevel = "good" | "warn" | "bad";
export type Source = "Stripe" | "QuickBooks" | "HubSpot";

export type Kpi = {
  label: string;
  value: string;
  change: string;
  tone: Tone;
  isHero?: boolean;
};

export type Service = {
  id: string;
  name: string;
  promise: string;
  trigger: string;
};

export type Industry = {
  slug: string;
  label: string;
  business: string;
  city: string;
  currency: "USD" | "EUR" | "GBP" | "AED";
  currencySymbol: string;
  connectedSources: Source[];
  kpis: Kpi[];
  revenueMonthly: { month: string; revenue: number; revenuePrevYear: number }[];
  revenueDaily90: { date: string; revenue: number }[];
  leadsBySource: { source: string; leads: number }[];
  funnel: { stage: string; count: number }[];
  activity: { source: Source; text: string; amount?: string; minutesAgo: number }[];
  alerts: { level: AlertLevel; title: string; detail: string; fixedBy: string | null }[];
};

export type DemoData = {
  meta: { asOf: string; note: string; dataSourceLabel: string };
  services: Service[];
  industries: Industry[];
};

const data = raw as unknown as DemoData;

export const demoData = data;
export const services = data.services;
export const industries = data.industries;

export function getIndustry(slug: string | null | undefined): Industry {
  return industries.find((i) => i.slug === slug) ?? industries.find((i) => i.slug === "hvac")!;
}

export function getService(id: string | null | undefined): Service | undefined {
  return services.find((s) => s.id === id);
}

export function heroKpi(industry: Industry): Kpi {
  return industry.kpis.find((k) => k.isHero) ?? industry.kpis[0];
}

export function secondaryKpis(industry: Industry): Kpi[] {
  return industry.kpis.filter((k) => !k.isHero);
}

export function formatMoney(value: number, currency: Industry["currency"]) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value}`;
  }
}

export function relativeTime(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo} min ago`;
  const hours = Math.round(minutesAgo / 60);
  if (hours < 24) return `${hours} h ago`;
  const days = Math.round(hours / 24);
  return `${days} d ago`;
}

export function last30Days(industry: Industry) {
  return industry.revenueDaily90.slice(-30);
}

const RANGE_DAYS: Record<"7D" | "30D" | "90D", number> = { "7D": 7, "30D": 30, "90D": 90 };

export type TimeRange = "7D" | "30D" | "90D" | "12M";

export function dailySeries(industry: Industry, range: "7D" | "30D" | "90D") {
  return industry.revenueDaily90.slice(-RANGE_DAYS[range]);
}
