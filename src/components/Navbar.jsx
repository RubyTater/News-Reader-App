import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("All");
  const categories = ["All", "Technology", "Business", "Sports", "Health"];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4">
        <h1 className="text-xl font-bold text-blue-600">Newslee</h1>

        <input
          type="text"
          placeholder="Search news..."
          className="border rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500"
        />

        <div className="hidden md:flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-3 py-1 rounded-full text-sm ${
                active === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
