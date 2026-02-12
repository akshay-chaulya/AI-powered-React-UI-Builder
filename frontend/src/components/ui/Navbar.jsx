export function Navbar({ title }) {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold text-gray-800">
        {title}
      </h1>
      <div className="text-sm text-gray-600">
        User
      </div>
    </nav>
  );
}
