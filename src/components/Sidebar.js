import { Link } from "react-router-dom";

export default function Sidebar({ trending = [], popular = [] }) {
  return (
    <aside className="w-full lg:w-1/3 xl:w-1/4 p-4 space-y-6">
      {/* Quick Links */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Quick Links</h3>
        <ul className="space-y-2">
          <li><Link to="/" className="text-gray-700 hover:text-red-600">Home</Link></li>
          <li><Link to="/about" className="text-gray-700 hover:text-red-600">About</Link></li>
          <li><Link to="/contact" className="text-gray-700 hover:text-red-600">Contact</Link></li>
        </ul>
      </div>

      {/* Trending */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Trending</h3>
        <ul className="space-y-3">
          {trending.length === 0 ? (
            <li className="text-sm text-gray-600">No trending items</li>
          ) : trending.map((t) => (
            <li key={t.id} className="flex items-center gap-3">
              <img src={t.image} alt={t.title} className="w-16 h-16 object-cover rounded" />
              <Link to={`/post/${t.id}`} className="text-sm font-medium hover:text-red-600">{t.title}</Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Popular */}
      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-bold mb-3">Popular</h3>
        <ul className="space-y-3">
          {popular.length === 0 ? (
            <li className="text-sm text-gray-600">No popular items</li>
          ) : popular.map((p) => (
            <li key={p.id} className="flex items-center gap-3">
              <img src={p.image} alt={p.title} className="w-16 h-16 object-cover rounded" />
              <Link to={`/post/${p.id}`} className="text-sm font-medium hover:text-red-600">{p.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
