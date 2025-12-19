import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <article className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition">
      <Link to={`/post/${post.id}`}>
        <img src={post.image} alt={post.title} className="w-full h-44 object-cover" />
      </Link>
      <div className="p-4">
        <div className="text-sm text-blue-600 font-medium">{post.category}</div>
        <Link to={`/post/${post.id}`} className="block mt-2 text-lg font-semibold hover:text-red-600">
          {post.title}
        </Link>
        <p className="text-sm text-gray-600 mt-2">{post.excerpt}</p>
        <Link to={`/post/${post.id}`} className="inline-block mt-3 text-blue-600 font-medium">Read More →</Link>
      </div>
    </article>
  );
}
