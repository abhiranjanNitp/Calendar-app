import { US_HOLIDAYS } from '../data/monthData';
import type { DayInfo, DateRange } from '../types/calendar';

export function toDateString(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

export function parseDateString(dateStr: string): { year: number; month: number; day: number } {
  const [y, m, d] = dateStr.split('-').map(Number);
  return { year: y, month: m - 1, day: d };
}

export function getTodayString(): string {
  const now = new Date();
  return toDateString(now.getFullYear(), now.getMonth(), now.getDate());
}

export function getMonthDays(year: number, month: number): DayInfo[] {
  const today = getTodayString();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  let startDow = firstDay.getDay();
  startDow = startDow === 0 ? 6 : startDow - 1;

  const days: DayInfo[] = [];

  for (let i = startDow - 1; i >= 0; i--) {
    const d = new Date(year, month, -i);
    const dateStr = toDateString(d.getFullYear(), d.getMonth(), d.getDate());
    const mmdd = `${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    days.push({
      date: dateStr,
      day: d.getDate(),
      isCurrentMonth: false,
      isToday: dateStr === today,
      isSelected: false,
      isRangeStart: false,
      isRangeEnd: false,
      isInRange: false,
      isWeekend: d.getDay() === 0 || d.getDay() === 6,
      holiday: US_HOLIDAYS[mmdd] || null,
    });
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dateStr = toDateString(year, month, d);
    const mmdd = `${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const dow = new Date(year, month, d).getDay();
    days.push({
      date: dateStr,
      day: d,
      isCurrentMonth: true,
      isToday: dateStr === today,
      isSelected: false,
      isRangeStart: false,
      isRangeEnd: false,
      isInRange: false,
      isWeekend: dow === 0 || dow === 6,
      holiday: US_HOLIDAYS[mmdd] || null,
    });
  }

  const remaining = 42 - days.length;
  for (let d = 1; d <= remaining; d++) {
    const nd = new Date(year, month + 1, d);
    const dateStr = toDateString(nd.getFullYear(), nd.getMonth(), nd.getDate());
    const mmdd = `${String(nd.getMonth() + 1).padStart(2, '0')}-${String(nd.getDate()).padStart(2, '0')}`;
    days.push({
      date: dateStr,
      day: d,
      isCurrentMonth: false,
      isToday: dateStr === today,
      isSelected: false,
      isRangeStart: false,
      isRangeEnd: false,
      isInRange: false,
      isWeekend: nd.getDay() === 0 || nd.getDay() === 6,
      holiday: US_HOLIDAYS[mmdd] || null,
    });
  }

  return days;
}

export function applyRangeTodays(days: DayInfo[], range: DateRange): DayInfo[] {
  if (!range.start && !range.end) return days;

  const start = range.start ?? '';
  const end = range.end ?? '';
  const hasRange = range.start !== null && range.end !== null;
  const minDate = hasRange ? (start < end ? start : end) : start;
  const maxDate = hasRange ? (start < end ? end : start) : start;

  return days.map((d) => ({
    ...d,
    isSelected: d.date === range.start || d.date === range.end,
    isRangeStart: d.date === minDate && minDate !== '',
    isRangeEnd: hasRange && d.date === maxDate,
    isInRange: hasRange ? d.date >= minDate && d.date <= maxDate : d.date === start,
  }));
}

export function formatRangeKey(range: DateRange): string {
  if (!range.start) return '';
  if (!range.end || range.start === range.end) return range.start;
  const s = range.start < range.end ? range.start : range.end;
  const e = range.start < range.end ? range.end : range.start;
  return `${s}_${e}`;
}

export function formatDisplayRange(range: DateRange): string {
  if (!range.start) return '';
  const fmt = (d: string) => {
    const { year, month, day } = parseDateString(d);
    return new Date(year, month, day).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  if (!range.end || range.start === range.end) return fmt(range.start);
  return `${fmt(range.start)} – ${fmt(range.end)}`;
}
