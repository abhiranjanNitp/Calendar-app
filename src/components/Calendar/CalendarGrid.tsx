import { useMemo } from 'react';
import type { DayInfo, DateRange, MonthTheme } from '../../types/calendar';
import { getMonthDays, applyRangeTodays } from '../../utils/dateUtils';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

interface Props {
    year: number;
    month: number;
    range: DateRange;
    theme: MonthTheme;
    onDayClick: (date: string) => void;
}

export default function CalendarGrid({ year, month, range, theme, onDayClick }: Props) {
    const days = useMemo(() => {
        const base = getMonthDays(year, month);
        return applyRangeTodays(base, range);
    }, [year, month, range]);

    function getDayClasses(day: DayInfo): string {
        const base = 'relative flex flex-col items-center justify-center w-full aspect-square cursor-pointer select-none transition-all duration-150 rounded-lg text-xs sm:text-sm';

        if (!day.isCurrentMonth) {
            return `${base} text-gray-300 hover:bg-gray-50`;
        }

        if (day.isRangeStart || day.isRangeEnd) {
            return `${base} text-white font-bold shadow-md scale-105`;
        }

        if (day.isInRange) {
            return `${base} font-medium`;
        }

        if (day.isToday) {
            return `${base} font-bold ring-2 ring-offset-1`;
        }

        if (day.isWeekend) {
            return `${base} text-gray-500 hover:bg-gray-50 font-medium`;
        }

        return `${base} text-gray-700 hover:bg-gray-50 font-normal`;
    }

    function getDayStyle(day: DayInfo): React.CSSProperties {
        if (!day.isCurrentMonth) return {};

        if (day.isRangeStart || day.isRangeEnd) {
            return { backgroundColor: theme.primary, color: 'white' };
        }

        if (day.isInRange) {
            return { backgroundColor: theme.light, color: theme.primary };
        }

        if (day.isToday) {
            return { ringColor: theme.accent };
        }

        if (day.isWeekend) {
            return { color: theme.accent };
        }

        return {};
    }

    return (
        <div className="p-3 sm:p-4 md:p-5 lg:p-6">
            <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-1 sm:mb-2">
                {WEEKDAYS.map((wd, i) => (
                    <div
                        key={wd}
                        className="flex items-center justify-center text-[10px] sm:text-xs md:text-sm font-semibold uppercase tracking-wider py-1 sm:py-2"
                        style={{ color: i >= 5 ? theme.accent : '#6b7280' }}
                    >
                        {wd}
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
                {days.map((day) => (
                    <div
                        key={day.date}
                        className={getDayClasses(day)}
                        style={getDayStyle(day)}
                        onClick={() => day.isCurrentMonth && onDayClick(day.date)}
                        title={day.holiday ?? undefined}
                    >
                        <span className="text-xs sm:text-sm leading-tight font-medium">
                            {day.isToday && day.isCurrentMonth ? (
                                <span
                                    className="inline-flex w-5 h-5 sm:w-6 sm:h-6 rounded-full items-center justify-center text-white text-xs font-bold"
                                    style={{ backgroundColor: day.isRangeStart || day.isRangeEnd ? 'rgba(255,255,255,0.3)' : theme.accent }}
                                >
                                    {day.day}
                                </span>
                            ) : (
                                day.day
                            )}
                        </span>
                        {day.holiday && day.isCurrentMonth && (
                            <span
                                className="absolute bottom-0.5 sm:bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                                style={{ backgroundColor: day.isRangeStart || day.isRangeEnd ? 'rgba(255,255,255,0.7)' : theme.accent }}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
