import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-col justify-between gap-4 border-b border-gray-200 bg-white px-8 py-5 sm:flex-row sm:items-center">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          My Notes
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Manage your thoughts and ideas.
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <Link
          href="/#notes"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          + New Note
        </Link>
      </div>
    </header>
  );
}