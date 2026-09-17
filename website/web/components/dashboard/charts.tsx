"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import type { Industry, TimeRange } from "@/data/demo-data";
import { dailySeries, formatMoney } from "@/data/demo-data";

const SERIES_1 = "#BA8530";
const ASH = "#A09E97";
const LINE = "#3A3935";
const CREAM = "#F3F1EC";

function CustomTooltip({
  active,
  payload,
  label,
  currency,
}: {
  active?: boolean;
  payload?: { value: number; name: string; color?: string }[];
  label?: string;
  currency: Industry["currency"];
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-night-2 px-3 py-2 text-xs shadow-xl">
      <p className="mb-1 text-ash">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="tabular-nums" style={{ color: p.color ?? CREAM }}>
          {p.name}: {formatMoney(p.value, currency)}
        </p>
      ))}
    </div>
  );
}

export function RevenueChart({ industry, range }: { industry: Industry; range: TimeRange }) {
  if (range === "12M") {
    const data = industry.revenueMonthly.map((m) => ({
      month: m.month.split(" ")[0],
      "This year": m.revenue,
      "Last year": m.revenuePrevYear,
    }));
    return (
      <div className="h-full w-full">
        <div className="mb-3 flex items-center gap-4 text-xs text-ash">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-[2px] w-4" style={{ background: SERIES_1 }} />
            This year
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-0 w-4 border-t border-dashed"
              style={{ borderColor: ASH }}
            />
            Last year
          </span>
        </div>
        <ResponsiveContainer width="100%" height="85%">
          <LineChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: 0 }}>
            <CartesianGrid stroke={LINE} vertical={false} />
            <XAxis
              dataKey="month"
              stroke={ASH}
              tick={{ fill: ASH, fontSize: 11 }}
              axisLine={{ stroke: LINE }}
              tickLine={false}
            />
            <YAxis hide domain={["auto", "auto"]} />
            <Tooltip content={<CustomTooltip currency={industry.currency} />} />
            <Line
              type="monotone"
              dataKey="This year"
              stroke={SERIES_1}
              strokeWidth={2}
              dot={false}
            />
            <Line
              type="monotone"
              dataKey="Last year"
              stroke={ASH}
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
  }

  const data = dailySeries(industry, range).map((d) => ({
    date: d.date.slice(5),
    revenue: d.revenue,
  }));

  return (
    <div className="h-full w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
          <defs>
            <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={SERIES_1} stopOpacity={0.35} />
              <stop offset="100%" stopColor={SERIES_1} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={LINE} vertical={false} />
          <XAxis
            dataKey="date"
            stroke={ASH}
            tick={{ fill: ASH, fontSize: 11 }}
            axisLine={{ stroke: LINE }}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis hide domain={["auto", "auto"]} />
          <Tooltip content={<CustomTooltip currency={industry.currency} />} />
          <Area
            type="monotone"
            dataKey="revenue"
            name="Revenue"
            stroke={SERIES_1}
            strokeWidth={2}
            fill="url(#revenueFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function Sparkline({ data }: { data: { revenue: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={44}>
      <AreaChart data={data} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="sparkFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SERIES_1} stopOpacity={0.4} />
            <stop offset="100%" stopColor={SERIES_1} stopOpacity={0} />
          </linearGradient>
        </defs>
        <Area
          type="monotone"
          dataKey="revenue"
          stroke={SERIES_1}
          strokeWidth={1.75}
          fill="url(#sparkFill)"
          isAnimationActive={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
