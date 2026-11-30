import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white px-6 py-20 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl">
        📝
      </div>

      <h2 className="text-xl font-semibold text-gray-800">
        No notes yet
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
        Your workspace is empty. Start capturing your thoughts,
        ideas, and important information.
      </p>

      <Link
        href="/#notes"
        className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Create your first note
      </Link>
    </div>
  );
}