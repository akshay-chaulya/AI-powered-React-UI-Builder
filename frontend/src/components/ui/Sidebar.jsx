export function Sidebar({ items = [] }) {
  return (
    <aside className="w-64 bg-gray-900 text-white min-h-screen p-5">
      <h2 className="text-xl font-semibold mb-6">Dashboard</h2>
      <ul className="space-y-3">
        {items.map((item, index) => (
          <li
            key={index}
            className="cursor-pointer hover:bg-gray-700 p-2 rounded-md"
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>
  );
}
