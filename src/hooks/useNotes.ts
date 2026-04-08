import { useState, useEffect } from 'react';
import type { Note, DateRange } from '../types/calendar';
import { formatRangeKey } from '../utils/dateUtils';

const STORAGE_KEY = 'wall-calendar-notes';

function loadNotes(): Note[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveNotes(notes: Note[]) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
    } catch {
        // silently fail
    }
}

export function useNotes(range: DateRange, year: number, month: number) {
    const [notes, setNotes] = useState < Note[] > (loadNotes);
    const [draft, setDraft] = useState('');

    const monthKey = `${year}-${String(month + 1).padStart(2, '0')}`;
    const rangeKey = formatRangeKey(range) || monthKey;

    const currentNote = notes.find(n => n.rangeKey === rangeKey);

    useEffect(() => {
        setDraft(currentNote?.text ?? '');
    }, [rangeKey, currentNote?.text]);

    function saveNote() {
        const trimmed = draft.trim();
        let updated: Note[];
        if (!trimmed) {
            updated = notes.filter(n => n.rangeKey !== rangeKey);
        } else if (currentNote) {
            updated = notes.map(n =>
                n.rangeKey === rangeKey ? { ...n, text: trimmed } : n
            );
        } else {
            const newNote: Note = {
                id: crypto.randomUUID(),
                rangeKey,
                text: trimmed,
                createdAt: new Date().toISOString(),
            };
            updated = [...notes, newNote];
        }
        setNotes(updated);
        saveNotes(updated);
    }

    function deleteNote(id: string) {
        const updated = notes.filter(n => n.id !== id);
        setNotes(updated);
        saveNotes(updated);
    }

    const monthNotes = notes.filter(n => n.rangeKey.startsWith(monthKey));

    return {
        draft,
        setDraft,
        saveNote,
        deleteNote,
        currentNote,
        monthNotes,
        rangeKey,
    };
}
