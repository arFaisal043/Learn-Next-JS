"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { notes } from "@/lib/data";

export default function NoteForm() {
  const router = useRouter();

  // Form state
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");
  const [error, setError] = useState("");

  // Form submission
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Basic validation
    if (!title.trim() || !content.trim()) {
      setError("Please fill in both title and content.");
      return;
    }

    // Create new note
    const newNote = {
      id: Date.now(),
      title: title.trim(),
      content: content.trim(),
      category,
      createdAt: new Date().toLocaleDateString(),
    };

    // Get existing notes from LocalStorage
    const storedNotes = localStorage.getItem("noteflow-notes");

    const existingNotes = storedNotes
      ? JSON.parse(storedNotes)
      : notes;

    // Save updated notes
    localStorage.setItem(
      "noteflow-notes",
      JSON.stringify([...existingNotes, newNote])
    );

    // Navigate to dashboard
    router.push("/");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">

      {/* Title */}
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Note Title
        </label>

        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          placeholder="Enter note title..."
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Category */}
      <div>
        <label
          htmlFor="category"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Category
        </label>

        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
        >
          <option value="Personal">Personal</option>
          <option value="Learning">Learning</option>
          <option value="Projects">Projects</option>
          <option value="Development">Development</option>
          <option value="Work">Work</option>
        </select>
      </div>

      {/* Content */}
      <div>
        <label
          htmlFor="content"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          Note Content
        </label>

        <textarea
          id="content"
          rows={7}
          value={content}
          onChange={(e) => {
            setContent(e.target.value);
            setError("");
          }}
          placeholder="Write your thoughts here..."
          className="w-full resize-y rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />
      </div>

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-600">
          {error}
        </p>
      )}

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
        <button
          type="button"
          onClick={() => router.back()}
          className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Save Note
        </button>
      </div>
    </form>
  );
}