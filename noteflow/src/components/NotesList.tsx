"use client";

import { useEffect, useState } from "react";

import NoteCard from "@/components/NoteCard";


import { notes as initialNotes } from "@/lib/data";
import type { Note } from "@/lib/types";

export default function NotesList() {
  const [allNotes, setAllNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem("noteflow-notes");

      if (storedNotes) {
        const parsedNotes: Note[] = JSON.parse(storedNotes);
        setAllNotes(parsedNotes);
      } else {
        setAllNotes(initialNotes);
      }
    } catch (error) {
      console.error("Failed to load notes:", error);
      setAllNotes(initialNotes);
    } finally {
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="py-16 text-center text-sm text-gray-500">
        Loading notes...
      </div>
    );
  }

  if (allNotes.length === 0) {
    return <EmptyState />;
  }

  return (
    <div>
      {/* Notes count */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800">
          All Notes
        </h2>

        <span className="text-sm text-gray-500">
          {allNotes.length} Notes
        </span>
      </div>

      {/* Notes grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {allNotes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
}