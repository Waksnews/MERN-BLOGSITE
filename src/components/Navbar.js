import { Link } from "react-router-dom";

export default function Navbar() {
  const categories = ["World", "Tech", "Programming", "Design", "Lifestyle", "Sports"];

  return (
    <nav className="bg-white border-b">
      <div className="custom-container flex items-center justify-between h-14">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-2xl font-bold text-gray-800">Lovely Blog</Link>
          <div className="hidden md:flex items-center gap-4">
            {categories.map((c) => (
              <Link key={c} to={`/category/${c.toLowerCase()}`} className="text-sm text-gray-700 hover:text-red-600">
                {c}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input placeholder="Search..." className="px-3 py-1 border rounded text-sm" />
        </div>
      </div>
    </nav>
  );
}
