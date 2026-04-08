import { useState } from 'react';
import type { DateRange } from '../types/calendar';
import { getTodayString } from '../utils/dateUtils';

export function useCalendar() {
    const today = new Date();
    const [year, setYear] = useState(today.getFullYear());
    const [month, setMonth] = useState(today.getMonth());
    const [range, setRange] = useState < DateRange > ({ start: null, end: null });
    const [animating, setAnimating] = useState < 'left' | 'right' | null > (null);

    function navigate(direction: 'prev' | 'next') {
        setAnimating(direction === 'prev' ? 'left' : 'right');
        setTimeout(() => {
            if (direction === 'prev') {
                if (month === 0) { setMonth(11); setYear(y => y - 1); }
                else setMonth(m => m - 1);
            } else {
                if (month === 11) { setMonth(0); setYear(y => y + 1); }
                else setMonth(m => m + 1);
            }
            setAnimating(null);
        }, 220);
    }

    function goToToday() {
        const now = new Date();
        setYear(now.getFullYear());
        setMonth(now.getMonth());
    }

    function handleDayClick(dateStr: string) {
        if (!range.start || (range.start && range.end)) {
            setRange({ start: dateStr, end: null });
        } else {
            if (dateStr === range.start) {
                setRange({ start: null, end: null });
                return;
            }
            setRange({ start: range.start, end: dateStr });
        }
    }

    function clearRange() {
        setRange({ start: null, end: null });
    }

    const todayStr = getTodayString();
    const isCurrentMonth = year === today.getFullYear() && month === today.getMonth();

    return {
        year,
        month,
        range,
        animating,
        navigate,
        goToToday,
        handleDayClick,
        clearRange,
        todayStr,
        isCurrentMonth,
    };
}
