import { useMemo, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Clock, Globe2 } from 'lucide-react';
import { COMMON_TIMEZONES } from '../data/countries';

interface DiscoverySchedulePickerProps {
  selectedDate: string; // YYYY-MM-DD
  onDateChange: (dateIso: string) => void;
  selectedTime: string; // HH:MM
  onTimeChange: (time: string) => void;
  timezone: string;
  onTimezoneChange: (tz: string) => void;
  variant?: 'modal' | 'editorial';
}

const WEEKDAY_HEADERS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;
const QUICK_TIME_SUGGESTIONS = ['09:00', '11:00', '13:30', '16:00', '18:30'] as const;

function toLocalIso(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function formatReadableSchedule(dateIso: string, time: string): string {
  if (!dateIso) return 'Flexible Date';
  const [y, m, d] = dateIso.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  const dayLabel = dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return time ? `${dayLabel} at ${time}` : dayLabel;
}

export function DiscoverySchedulePicker({
  selectedDate,
  onDateChange,
  selectedTime,
  onTimeChange,
  timezone,
  onTimezoneChange,
  variant = 'modal',
}: DiscoverySchedulePickerProps) {
  const todayIso = useMemo(() => toLocalIso(new Date()), []);

  const initialCursor = useMemo(() => {
    if (selectedDate) {
      const [y, m] = selectedDate.split('-').map(Number);
      if (y && m) return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [selectedDate]);

  const [viewMonth, setViewMonth] = useState<Date>(initialCursor);

  const monthCells = useMemo(() => {
    const year = viewMonth.getFullYear();
    const month = viewMonth.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: { iso: string; day: number; disabled: boolean }[] = [];

    for (let i = 0; i < firstWeekday; i++) {
      cells.push({ iso: `empty_${i}`, day: 0, disabled: true });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const iso = toLocalIso(new Date(year, month, d));
      cells.push({
        iso,
        day: d,
        disabled: iso < todayIso,
      });
    }
    return cells;
  }, [viewMonth, todayIso]);

  const monthTitle = viewMonth.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });

  const canGoPrevMonth = useMemo(() => {
    const now = new Date();
    return (
      viewMonth.getFullYear() > now.getFullYear() ||
      (viewMonth.getFullYear() === now.getFullYear() && viewMonth.getMonth() > now.getMonth())
    );
  }, [viewMonth]);

  const timezoneOptions = useMemo(() => {
    if (COMMON_TIMEZONES.some((t) => t.value === timezone)) return COMMON_TIMEZONES;
    return [{ value: timezone, label: `${timezone} (Detected)` }, ...COMMON_TIMEZONES];
  }, [timezone]);

  const boxCls =
    variant === 'editorial'
      ? 'p-5 border border-[#171717]/15 bg-[#FAF7F2] flex flex-col gap-4'
      : 'p-4 rounded-xl bg-white/80 border border-[#171717]/12 flex flex-col gap-3.5';

  const inputCls =
    variant === 'editorial'
      ? 'border border-[#171717]/22 bg-white px-3 py-2 text-[13.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]'
      : 'rounded-lg border border-[#171717]/20 bg-white px-3 py-2 text-[13.5px] text-[#141414] focus:outline-none focus:border-[#DD5036]';

  return (
    <div className={boxCls}>
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#171717]/75">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-[#DD5036]" />
          <span>1. Pick Any Future Date (Any Month)</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[#DD5036]">
          <Clock className="w-3.5 h-3.5" />
          <span>25-min strategy call</span>
        </span>
      </div>

      {/* Month & Year Navigator + Direct Date Input */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5">
          <button
            type="button"
            disabled={!canGoPrevMonth}
            onClick={() =>
              setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
            }
            aria-label="Previous month"
            className="w-7 h-7 rounded-md border border-[#171717]/18 bg-white flex items-center justify-center text-[#141414] hover:border-[#DD5036] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <span className="min-w-[138px] text-center text-[13px] font-bold text-[#141414]">
            {monthTitle}
          </span>
          <button
            type="button"
            onClick={() =>
              setViewMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
            }
            aria-label="Next month"
            className="w-7 h-7 rounded-md border border-[#171717]/18 bg-white flex items-center justify-center text-[#141414] hover:border-[#DD5036] cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <input
          type="date"
          min={todayIso}
          aria-label="Jump directly to any future date"
          value={selectedDate}
          onChange={(e) => {
            const val = e.target.value;
            if (!val || val < todayIso) return;
            onDateChange(val);
            const [y, m] = val.split('-').map(Number);
            if (y && m) setViewMonth(new Date(y, m - 1, 1));
          }}
          className={`tabular-nums text-[12px] font-semibold ${inputCls}`}
        />
      </div>

      {/* Full Month Day Grid */}
      <div className="bg-white border border-[#171717]/12 rounded-lg p-2.5">
        <div className="grid grid-cols-7 gap-1 mb-1.5 text-center">
          {WEEKDAY_HEADERS.map((wd) => (
            <div key={wd} className="text-[10px] font-bold uppercase tracking-wider text-[#171717]/50">
              {wd}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {monthCells.map((cell) => {
            if (cell.day === 0) {
              return <div key={cell.iso} className="h-8" />;
            }
            const isSelected = selectedDate === cell.iso;
            const isToday = cell.iso === todayIso;
            return (
              <button
                key={cell.iso}
                type="button"
                disabled={cell.disabled}
                onClick={() => onDateChange(cell.iso)}
                className={`h-8 rounded-md text-[12px] tabular-nums transition-colors ${
                  isSelected
                    ? 'bg-[#DD5036] text-[#141414] font-bold cursor-pointer'
                    : cell.disabled
                      ? 'text-[#171717]/25 cursor-not-allowed'
                      : isToday
                        ? 'border border-[#DD5036]/60 text-[#141414] font-semibold hover:bg-[#DD5036]/15 cursor-pointer'
                        : 'text-[#141414] hover:bg-[#171717]/8 cursor-pointer'
                }`}
              >
                {cell.day}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Custom Time Input + Quick Suggestions + Timezone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#171717]/75 mb-1">
            2. Custom Time *
          </label>
          <input
            type="time"
            required
            value={selectedTime}
            onChange={(e) => onTimeChange(e.target.value)}
            className={`w-full tabular-nums font-semibold ${inputCls}`}
          />
          <div className="mt-1.5 flex flex-wrap gap-1">
            {QUICK_TIME_SUGGESTIONS.map((slot) => {
              const active = selectedTime === slot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onTimeChange(slot)}
                  className={`px-2 py-0.5 text-[11px] font-semibold tabular-nums border transition-colors cursor-pointer ${
                    variant === 'editorial' ? '' : 'rounded'
                  } ${
                    active
                      ? 'bg-[#141414] border-[#141414] text-[#F3EDE6]'
                      : 'bg-white border-[#171717]/15 text-[#171717]/75 hover:border-[#141414]'
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-bold uppercase tracking-[0.08em] text-[#171717]/75 mb-1">
            3. Your Timezone
          </label>
          <div className="relative flex items-center">
            <Globe2 className="w-3.5 h-3.5 text-[#DD5036] absolute left-3 pointer-events-none" />
            <select
              value={timezone}
              onChange={(e) => onTimezoneChange(e.target.value)}
              className={`w-full pl-8 pr-3 ${inputCls}`}
            >
              {timezoneOptions.map((tz) => (
                <option key={tz.value} value={tz.value}>
                  {tz.label}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-1.5 text-[11px] text-[#171717]/60">
            Selected: <strong className="text-[#141414]">{formatReadableSchedule(selectedDate, selectedTime)}</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
