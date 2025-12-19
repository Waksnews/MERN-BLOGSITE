import { useParams } from "react-router-dom";
import posts from "../data/posts";
import PostCard from "../components/PostCard";
import Sidebar from "../components/Sidebar";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryPosts = posts.filter(p => p.category.toLowerCase() === name.toLowerCase());

  const trending = posts.slice(0,3);
  const popular = posts.slice(1,4);

  return (
    <div className="py-6">
      <div className="flex flex-col lg:flex-row gap-8">
        <main className="flex-1">
          <h1 className="text-3xl font-bold mb-4 capitalize">{name} News</h1>
          {categoryPosts.length ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categoryPosts.map(p => <PostCard key={p.id} post={p} />)}
            </div>
          ) : (
            <p className="text-gray-600">No posts in this category yet.</p>
          )}
        </main>

        <Sidebar trending={trending} popular={popular} />
      </div>
    </div>
  );
}
