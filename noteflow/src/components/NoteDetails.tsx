"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { notes } from "@/lib/data";
import type { Note } from "@/lib/types";

interface NoteDetailsProps {
  noteId: string;
}

export default function NoteDetails({ noteId }: NoteDetailsProps) {
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedNotes = localStorage.getItem("noteflow-notes");

    const allNotes: Note[] = storedNotes
      ? JSON.parse(storedNotes)
      : notes;

    const selectedNote = allNotes.find(
      (item) => item.id === Number(noteId)
    );

    setNote(selectedNote ?? null);
    setLoading(false);
  }, [noteId]);

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading note...</p>
      </main>
    );
  }

  if (!note) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-bold text-gray-800">
          Note not found
        </h1>

        <Link
          href="/"
          className="mt-4 text-sm font-medium text-indigo-600 hover:underline"
        >
          Back to dashboard
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">

      <div className="mx-auto max-w-3xl">

        {/* Back navigation */}
        <Link
          href="/"
          className="mb-8 inline-flex text-sm font-medium text-gray-500 hover:text-indigo-600"
        >
          ← Back to dashboard
        </Link>

        {/* Note container */}
        <article className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-10">

          {/* Category and ID */}
          <div className="mb-6 flex items-center justify-between">
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
              {note.category}
            </span>

            <span className="text-xs text-gray-400">
              Note #{note.id}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-bold leading-tight text-gray-800">
            {note.title}
          </h1>

          {/* Date */}
          <p className="mt-3 text-sm text-gray-400">
            Created on {note.createdAt}
          </p>

          {/* Divider */}
          <div className="my-8 border-t border-gray-100" />

          {/* Content */}
          <div className="whitespace-pre-wrap text-base leading-8 text-gray-600">
            {note.content}
          </div>

        </article>

      </div>
    </main>
  );
}