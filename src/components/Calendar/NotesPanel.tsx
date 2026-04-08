import { useEffect, useRef } from 'react';
import { Save, Trash2, StickyNote, X } from 'lucide-react';
import type { DateRange, MonthTheme, Note } from '../../types/calendar';
import { formatDisplayRange } from '../../utils/dateUtils';

interface Props {
    range: DateRange;
    theme: MonthTheme;
    draft: string;
    monthNotes: Note[];
    onDraftChange: (v: string) => void;
    onSave: () => void;
    onDelete: (id: string) => void;
    onClearRange: () => void;
}

export default function NotesPanel({
    range,
    theme,
    draft,
    monthNotes,
    onDraftChange,
    onSave,
    onDelete,
    onClearRange,
}: Props) {
    const textRef = useRef < HTMLTextAreaElement > (null);
    const hasRange = !!(range.start || range.end);
    const displayRange = formatDisplayRange(range);

    useEffect(() => {
        if (textRef.current) {
            textRef.current.style.height = 'auto';
            textRef.current.style.height = `${textRef.current.scrollHeight}px`;
        }
    }, [draft]);

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-100">
                <StickyNote size={14} style={{ color: theme.accent }} />
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Notes</span>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-3 sm:px-4 py-3 sm:py-4 space-y-3">
                {hasRange && (
                    <div className="rounded-xl border-2 p-3 sm:p-3.5" style={{ borderColor: `${theme.accent}40`, backgroundColor: `${theme.light}` }}>
                        <div className="flex items-center justify-between mb-2 sm:mb-2.5">
                            <span className="text-xs font-semibold leading-none" style={{ color: theme.primary }}>
                                {displayRange}
                            </span>
                            <button
                                onClick={onClearRange}
                                className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-black/10 transition-colors flex-shrink-0"
                                title="Clear selection"
                            >
                                <X size={12} style={{ color: theme.primary }} />
                            </button>
                        </div>
                        <textarea
                            ref={textRef}
                            value={draft}
                            onChange={e => onDraftChange(e.target.value)}
                            placeholder={`Add a note for ${displayRange}...`}
                            className="w-full text-sm text-gray-700 bg-transparent resize-none outline-none placeholder-gray-400 min-h-[70px] sm:min-h-[80px]"
                            rows={4}
                        />
                        <div className="flex justify-end mt-2 sm:mt-2.5">
                            <button
                                onClick={onSave}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition-all active:scale-95 hover:opacity-90"
                                style={{ backgroundColor: theme.primary }}
                            >
                                <Save size={12} />
                                Save
                            </button>
                        </div>
                    </div>
                )}

                {!hasRange && (
                    <p className="text-xs text-gray-400 italic text-center py-2">
                        Select a date or range to add a note
                    </p>
                )}

                {monthNotes.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold px-1">Saved this month</p>
                        {monthNotes.map(note => (
                            <div key={note.id} className="group rounded-lg bg-gray-50 border border-gray-100 p-2.5 sm:p-3">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[10px] font-medium mb-1" style={{ color: theme.accent }}>
                                            {note.rangeKey.includes('_')
                                                ? note.rangeKey.replace('_', ' – ')
                                                : note.rangeKey}
                                        </p>
                                        <p className="text-xs text-gray-600 break-words whitespace-pre-wrap line-clamp-3">{note.text}</p>
                                    </div>
                                    <button
                                        onClick={() => onDelete(note.id)}
                                        className="opacity-0 group-hover:opacity-100 w-6 h-6 rounded flex items-center justify-center hover:bg-red-50 transition-all flex-shrink-0"
                                    >
                                        <Trash2 size={12} className="text-red-400" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!hasRange && monthNotes.length === 0 && (
                    <div className="space-y-2 mt-2">
                        {Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="h-px bg-gray-200 mx-1" />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
