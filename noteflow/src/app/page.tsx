import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import NoteCard from "@/components/NoteCard";

import { notes } from "@/lib/data";

export default function Home() {
  return (
    <main className="flex min-h-screen bg-gray-50">

      {/* Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col">

        {/* Header */}
        <Header />

        {/* Dashboard */}
        <section className="flex-1 p-8">

          {/* Section heading */}
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">
                All Notes
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Your personal collection of notes.
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {notes.length} Notes
            </span>
          </div>

          {/* Notes Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>

        </section>
      </div>
    </main>
  );
}