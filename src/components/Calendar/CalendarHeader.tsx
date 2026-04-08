import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';
import type { MonthTheme } from '../../types/calendar';

interface Props {
    year: number;
    theme: MonthTheme;
    isCurrentMonth: boolean;
    onPrev: () => void;
    onNext: () => void;
    onToday: () => void;
}

export default function CalendarHeader({
    year,
    theme,
    isCurrentMonth,
    onPrev,
    onNext,
    onToday,
}: Props) {
    return (
        <div className="relative overflow-hidden">
            <div className="relative h-52 sm:h-64 md:h-72">
                <img
                    src={theme.imageUrl}
                    alt={theme.label}
                    className="w-full h-full object-cover"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/40" />

                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between">
                    <button
                        onClick={onPrev}
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/35 transition-all active:scale-95"
                        aria-label="Previous month"
                    >
                        <ChevronLeft size={16} strokeWidth={2.5} />
                    </button>

                    {!isCurrentMonth && (
                        <button
                            onClick={onToday}
                            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-xs font-medium hover:bg-white/35 transition-all"
                        >
                            <Calendar size={12} />
                            Today
                        </button>
                    )}

                    <button
                        onClick={onNext}
                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 flex items-center justify-center text-white hover:bg-white/35 transition-all active:scale-95"
                        aria-label="Next month"
                    >
                        <ChevronRight size={16} strokeWidth={2.5} />
                    </button>
                </div>

                <div
                    className="absolute bottom-0 right-0 px-4 sm:px-6 pt-3 sm:pt-5 pb-3 sm:pb-4"
                    style={{ background: `linear-gradient(135deg, transparent 0%, transparent 30%, ${theme.primary}ee 60%, ${theme.primary} 100%)` }}
                >
                    <div className="text-right">
                        <div className="text-white/80 text-xs sm:text-sm font-light tracking-widest uppercase leading-none">{year}</div>
                        <div className="text-white text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-none uppercase" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.3)' }}>
                            {theme.label}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
