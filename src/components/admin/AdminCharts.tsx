import { useMemo } from 'react';
import type { LeadRecord } from '../../lib/leadCapture';
export { RegionalGlobeMap as RegionalLeadMap } from './RegionalGlobeMap';

interface ThemeProps {
  isNight: boolean;
}

export function CloseRateGauge({
  leads,
  isNight,
}: {
  leads: LeadRecord[];
} & ThemeProps) {
  const activeCount = leads.filter((l) => l.status !== 'archived').length;
  const progressedCount = leads.filter(
    (l) => l.status === 'qualified' || l.status === 'proposal_sent' || l.status === 'booked' || l.status === 'won'
  ).length;
  const wonCount = leads.filter((l) => l.status === 'won').length;
  const rate =
    activeCount > 0
      ? Math.round(((wonCount > 0 ? wonCount : progressedCount) / activeCount) * 1000) / 10
      : 0;
  const label = wonCount > 0 ? 'Won Close Rate' : 'Qualified Conversion';

  // Semi-circle path length ~ 251.2 (radius 80)
  const radius = 80;
  const circumference = Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, rate));
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      <div className="relative w-[220px] h-[126px] flex items-end justify-center">
        <svg viewBox="0 0 200 112" className="w-full h-full overflow-visible">
          <path
            d="M 20 98 A 80 80 0 0 1 180 98"
            fill="none"
            stroke={isNight ? 'rgba(243,237,230,0.12)' : 'rgba(20,20,20,0.09)'}
            strokeWidth="16"
            strokeLinecap="round"
          />
          <path
            d="M 20 98 A 80 80 0 0 1 180 98"
            fill="none"
            stroke="#DD5036"
            strokeWidth="16"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute bottom-1 text-center">
          <div
            className={`text-[34px] font-extrabold leading-none tracking-[-0.03em] tabular-nums ${
              isNight ? 'text-[#F3EDE6]' : 'text-[#141414]'
            }`}
          >
            {rate.toFixed(1)}%
          </div>
          <div
            className={`mt-1.5 text-[12px] font-medium ${
              isNight ? 'text-[#EAE3DB]/65' : 'text-[#171717]/60'
            }`}
          >
            {label}
          </div>
        </div>
      </div>
      <div
        className={`mt-4 pt-3 border-t w-full flex items-center justify-between text-[12px] tabular-nums ${
          isNight ? 'border-white/10 text-[#EAE3DB]/70' : 'border-[#141414]/10 text-[#171717]/65'
        }`}
      >
        <span>{progressedCount} qualified / booked</span>
        <span className="font-semibold text-[#DD5036]">{wonCount} won</span>
      </div>
    </div>
  );
}

export function ChannelComparisonBars({
  leads,
  isNight,
}: {
  leads: LeadRecord[];
} & ThemeProps) {
  const buckets = useMemo(() => {
    const channels = [
      { key: 'Digital Marketing', short: 'Digital & Ads' },
      { key: 'Email Marketing', short: 'Email Flows' },
      { key: 'Social Media Marketing', short: 'Social Media' },
    ];
    const counts = channels.map((ch) => {
      const matched = leads.filter((l) =>
        (l.services ?? []).some((s) => s.toLowerCase().includes(ch.key.split(' ')[0].toLowerCase()))
      );
      const quoteCount = matched.filter((m) => m.type === 'quote').length;
      const callCount = matched.filter((m) => m.type === 'call').length;
      return { ...ch, quoteCount, callCount, total: quoteCount + callCount };
    });
    const maxVal = Math.max(1, ...counts.map((c) => Math.max(c.quoteCount, c.callCount)));
    return { counts, maxVal };
  }, [leads]);

  return (
    <div className="flex flex-col justify-between h-full">
      <div className="flex items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-4 text-[12px]">
          <span className="inline-flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${isNight ? 'bg-[#F3EDE6]' : 'bg-[#141414]'}`} />
            <span className={isNight ? 'text-[#EAE3DB]/75' : 'text-[#171717]/75'}>Quote Forms</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#DD5036]" />
            <span className={isNight ? 'text-[#EAE3DB]/75' : 'text-[#171717]/75'}>Discovery Calls</span>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-5 items-end h-[145px] pt-2">
        {buckets.counts.map((item) => {
          const quotePct = Math.max(10, Math.round((item.quoteCount / buckets.maxVal) * 100));
          const callPct = Math.max(10, Math.round((item.callCount / buckets.maxVal) * 100));
          return (
            <div key={item.key} className="flex flex-col items-center h-full justify-end">
              <div className="flex items-end gap-2.5 h-[112px]">
                <div className="flex flex-col items-center gap-1 h-full justify-end">
                  <span
                    className={`text-[11px] font-semibold tabular-nums ${
                      isNight ? 'text-[#EAE3DB]/75' : 'text-[#171717]/70'
                    }`}
                  >
                    {item.quoteCount}
                  </span>
                  <div
                    style={{ height: `${item.quoteCount === 0 ? 8 : quotePct}%` }}
                    className={`w-5 rounded-full transition-all duration-500 ${
                      isNight ? 'bg-[#F3EDE6]' : 'bg-[#141414]'
                    }`}
                  />
                </div>
                <div className="flex flex-col items-center gap-1 h-full justify-end">
                  <span className="text-[11px] font-semibold text-[#DD5036] tabular-nums">
                    {item.callCount}
                  </span>
                  <div
                    style={{ height: `${item.callCount === 0 ? 8 : callPct}%` }}
                    className="w-5 rounded-full bg-[#DD5036] transition-all duration-500"
                  />
                </div>
              </div>
              <div
                className={`mt-2.5 text-[11.5px] font-medium text-center ${
                  isNight ? 'text-[#EAE3DB]/75' : 'text-[#171717]/75'
                }`}
              >
                {item.short}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    d += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }
  return d;
}

export function VelocitySplineChart({
  leads,
  selectedDateIso,
  isNight,
}: {
  leads: LeadRecord[];
  selectedDateIso?: string;
} & ThemeProps) {
  const series = useMemo(() => {
    const days: { iso: string; label: string; quotes: number; calls: number }[] = [];
    const now = new Date();
    for (let offset = 9; offset >= 0; offset--) {
      const d = new Date(now);
      d.setDate(now.getDate() - offset);
      const iso = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      const dayLeads = leads.filter((l) => l.createdAt.slice(0, 10) === iso);
      days.push({
        iso,
        label,
        quotes: dayLeads.filter((l) => l.type === 'quote' || l.type === 'newsletter').length,
        calls: dayLeads.filter((l) => l.type === 'call').length,
      });
    }
    const maxY = Math.max(4, ...days.map((d) => Math.max(d.quotes, d.calls)));
    return { days, maxY };
  }, [leads]);

  const width = 560;
  const height = 160;
  const padX = 16;
  const padY = 18;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const quotePts = series.days.map((d, idx) => ({
    x: padX + (idx / Math.max(1, series.days.length - 1)) * innerW,
    y: padY + innerH - (d.quotes / series.maxY) * innerH,
  }));

  const callPts = series.days.map((d, idx) => ({
    x: padX + (idx / Math.max(1, series.days.length - 1)) * innerW,
    y: padY + innerH - (d.calls / series.maxY) * innerH,
  }));

  const quoteLine = buildSmoothPath(quotePts);
  const callLine = buildSmoothPath(callPts);
  const quoteArea =
    quotePts.length > 1
      ? `${quoteLine} L ${quotePts[quotePts.length - 1].x} ${height - padY} L ${quotePts[0].x} ${height - padY} Z`
      : '';

  return (
    <div className="w-full">
      <div className="w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-[170px] block overflow-visible">
          <defs>
            <linearGradient id="hadicpaQuoteFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#DD5036" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#DD5036" stopOpacity="0.01" />
            </linearGradient>
          </defs>

          {[0.25, 0.5, 0.75, 1].map((frac) => {
            const y = padY + innerH * (1 - frac);
            return (
              <line
                key={frac}
                x1={padX}
                y1={y}
                x2={width - padX}
                y2={y}
                stroke={isNight ? 'rgba(255,255,255,0.08)' : 'rgba(20,20,20,0.07)'}
                strokeDasharray="3 4"
              />
            );
          })}

          {quoteArea && <path d={quoteArea} fill="url(#hadicpaQuoteFill)" />}
          <path d={quoteLine} fill="none" stroke="#DD5036" strokeWidth="2.5" strokeLinecap="round" />
          <path
            d={callLine}
            fill="none"
            stroke={isNight ? '#F59E0B' : '#141414'}
            strokeWidth="2"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {quotePts.map((pt, idx) => {
            const day = series.days[idx];
            const isSelected = selectedDateIso && day.iso === selectedDateIso;
            return (
              <g key={day.iso}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isSelected ? 5 : 3.2}
                  fill="#DD5036"
                  stroke={isNight ? '#1A1815' : '#FFFFFF'}
                  strokeWidth="1.8"
                />
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-2 grid grid-cols-5 sm:grid-cols-10 gap-1 text-center">
        {series.days.map((d) => {
          const active = selectedDateIso === d.iso;
          return (
            <div
              key={d.iso}
              className={`text-[10.5px] tabular-nums truncate ${
                active
                  ? 'text-[#DD5036] font-bold'
                  : isNight
                    ? 'text-[#EAE3DB]/55'
                    : 'text-[#171717]/55'
              }`}
            >
              {d.label}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PipelineFunnelStream({
  leads,
  isNight,
}: {
  leads: LeadRecord[];
} & ThemeProps) {
  const stages = [
    { key: 'new', label: 'New Inbox', count: leads.filter((l) => l.status === 'new').length },
    {
      key: 'qualified',
      label: 'Qualified',
      count: leads.filter((l) => l.status === 'qualified').length,
    },
    {
      key: 'proposal',
      label: 'Proposal / Call',
      count: leads.filter((l) => l.status === 'proposal_sent' || l.status === 'booked').length,
    },
    { key: 'won', label: 'Won Clients', count: leads.filter((l) => l.status === 'won').length },
  ];

  const total = Math.max(1, leads.filter((l) => l.status !== 'archived').length);

  return (
    <div className="space-y-3.5">
      {stages.map((stage, idx) => {
        const pct = Math.round((stage.count / total) * 100);
        const barColors = [
          'bg-[#DD5036]',
          isNight ? 'bg-[#F59E0B]' : 'bg-[#2C2824]',
          isNight ? 'bg-[#EAE3DB]' : 'bg-[#141414]',
          'bg-[#10B981]',
        ];
        return (
          <div key={stage.key}>
            <div className="flex items-center justify-between text-[12.5px] mb-1.5">
              <span className={`font-medium ${isNight ? 'text-[#F3EDE6]' : 'text-[#141414]'}`}>
                {stage.label}
              </span>
              <span
                className={`tabular-nums text-[12px] ${
                  isNight ? 'text-[#EAE3DB]/70' : 'text-[#171717]/65'
                }`}
              >
                <strong className={isNight ? 'text-[#F3EDE6]' : 'text-[#141414]'}>
                  {stage.count}
                </strong>{' '}
                ({pct}%)
              </span>
            </div>
            <div
              className={`h-2.5 w-full rounded-full overflow-hidden ${
                isNight ? 'bg-white/8' : 'bg-[#141414]/8'
              }`}
            >
              <div
                style={{ width: `${stage.count === 0 ? 4 : Math.max(8, pct)}%` }}
                className={`h-full rounded-full transition-all duration-500 ${barColors[idx]}`}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
