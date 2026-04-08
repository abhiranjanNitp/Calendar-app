export interface DateRange {
    start: string | null;
    end: string | null;
}

export interface Note {
    id: string;
    rangeKey: string;
    text: string;
    createdAt: string;
}

export interface MonthTheme {
    primary: string;
    accent: string;
    light: string;
    gradient: string;
    imageUrl: string;
    label: string;
}

export interface DayInfo {
    date: string;
    day: number;
    isCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
    isRangeStart: boolean;
    isRangeEnd: boolean;
    isInRange: boolean;
    isWeekend: boolean;
    holiday: string | null;
}
