import { useCalendar } from '../../hooks/useCalendar';
import { useNotes } from '../../hooks/useNotes';
import { monthThemes } from '../../data/monthData';
import SpiralBinding from './SpiralBinding';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import NotesPanel from './NotesPanel';
import { formatDisplayRange } from "../../utils/dateUtils";

export default function CalendarPage() {
    const {
        year,
        month,
        range,
        animating,
        navigate,
        goToToday,
        handleDayClick,
        clearRange,
        isCurrentMonth,
    } = useCalendar();

    const {
        draft,
        setDraft,
        saveNote,
        deleteNote,
        monthNotes,
    } = useNotes(range, year, month);

    const theme = monthThemes[month];

    const rangeLabel = formatDisplayRange(range);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-200 via-gray-100 to-slate-300 flex items-center justify-center p-2 sm:p-4 md:p-6 lg:p-8">
            <div
                className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl bg-white"
                style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.22), 0 8px 20px rgba(0,0,0,0.12)' }}
            >
                <SpiralBinding />

                <div
                    className="transition-opacity duration-200"
                    style={{ opacity: animating ? 0 : 1 }}
                >
                    <CalendarHeader
                        year={year}
                        month={month}
                        theme={theme}
                        isCurrentMonth={isCurrentMonth}
                        onPrev={() => navigate('prev')}
                        onNext={() => navigate('next')}
                        onToday={goToToday}
                    />

                    <div className="flex flex-col lg:flex-row border-t border-gray-100">
                        <div className="lg:w-64 xl:w-72 lg:border-r border-gray-100 lg:flex-shrink-0 order-2 lg:order-1 min-h-[140px] lg:min-h-[340px]">
                            <NotesPanel
                                range={range}
                                theme={theme}
                                draft={draft}
                                monthNotes={monthNotes}
                                onDraftChange={setDraft}
                                onSave={saveNote}
                                onDelete={deleteNote}
                                onClearRange={clearRange}
                            />
                        </div>

                        <div className="flex-1 order-1 lg:order-2">
                            <CalendarGrid
                                year={year}
                                month={month}
                                range={range}
                                theme={theme}
                                onDayClick={handleDayClick}
                            />
                        </div>
                    </div>

                    {(range.start || range.end) && (
                        <div
                            className="px-3 sm:px-4 md:px-6 py-2 sm:py-3 border-t border-gray-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 sm:gap-3"
                            style={{ backgroundColor: `${theme.light}` }}
                        >
                            <span className="text-xs sm:text-sm" style={{ color: theme.primary }}>
                                {range.end
                                    ? `Selected: ${rangeLabel}`
                                    : `Start: ${rangeLabel} — click another day to set end date`}
                            </span>
                            <button
                                onClick={clearRange}
                                className="text-xs font-medium underline hover:no-underline transition-all flex-shrink-0"
                                style={{ color: theme.accent }}
                            >
                                Clear
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <div
                className="fixed bottom-4 right-4 text-xs text-gray-400 bg-white/70 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm pointer-events-none select-none font-medium"
            >
                Wall Calendar
            </div>
        </div>
    );
}
