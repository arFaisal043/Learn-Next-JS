import Link from "next/link";

const navigation = [
  { name: "All Notes", href: "/", icon: "📝" },
  { name: "Favorites", href: "/?filter=favorites", icon: "⭐" },
  { name: "Archived", href: "/?filter=archived", icon: "📦" },
];

export default function Sidebar() {
  return (
    <aside className="flex h-full w-64 flex-col border-r border-gray-200 bg-white p-5">
      {/* Logo */}
      <Link href="/" className="mb-10 text-2xl font-bold text-indigo-600">
        NoteFlow.
      </Link>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <p className="mb-2 text-xs font-semibold uppercase text-gray-400">
          Workspace
        </p>

        {navigation.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-gray-600 transition hover:bg-indigo-50 hover:text-indigo-600"
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto border-t border-gray-200 pt-5">
        <p className="text-sm font-medium text-gray-700">
          NoteFlow Workspace
        </p>
        <p className="mt-1 text-xs text-gray-400">
          Your personal space
        </p>
      </div>
    </aside>
  );
}