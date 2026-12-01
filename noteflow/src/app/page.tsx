import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import NotesList from "@/components/NotesList";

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

          <div className="mb-6">
            <p className="text-sm text-gray-500">
              Your personal collection of notes.
            </p>
          </div>

          {/* Notes list */}
          <NotesList />

        </section>

      </div>
    </main>
  );
}