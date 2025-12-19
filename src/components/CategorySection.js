import PostCard from "./PostCard";
import { Link } from "react-router-dom";

export default function CategorySection({ title, posts }) {
  return (
    <section className="my-8">
      <div className="flex items-center justify-between border-b pb-2 mb-4">
        <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
        <Link to={`/category/${title.toLowerCase()}`} className="text-sm text-blue-600 hover:underline">View All →</Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((p) => <PostCard key={p.id} post={p} />)}
      </div>
    </section>
  );
}
