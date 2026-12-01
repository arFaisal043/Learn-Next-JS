import Link from "next/link";
import NoteForm from "@/components/NoteForm";

export default function NewNotePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10">

      <div className="mx-auto max-w-2xl">

        {/* Back navigation */}
        <Link
          href="/"
          className="mb-6 inline-flex text-sm font-medium text-gray-500 transition hover:text-indigo-600"
        >
          ← Back to dashboard
        </Link>

        {/* Page heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Create a New Note
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Capture your thoughts and ideas.
          </p>
        </div>

        {/* Form container */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8">
          <NoteForm />
        </div>

      </div>
    </main>
  );
}