import Link from "next/link";
import type { Note } from "@/lib/types";

interface NoteCardProps {
  note: Note;
}

export default function NoteCard({ note }: NoteCardProps) {
  return (
    <Link href={`/notes/${note.id}`}>
      <article className="group h-full rounded-xl border border-gray-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md">

        {/* Category */}
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
            {note.category}
          </span>

          <span className="text-xs text-gray-400">
            #{note.id}
          </span>
        </div>

        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-gray-800">
          {note.title}
        </h3>

        {/* Content */}
        <p className="min-h-16 text-sm leading-6 text-gray-500">
          {note.content}
        </p>

        {/* Footer */}
        <div className="mt-5 border-t border-gray-100 pt-4">
          <p className="text-xs text-gray-400">
            Created: {note.createdAt}
          </p>
        </div>

      </article>
    </Link>
  );
}