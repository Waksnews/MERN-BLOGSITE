import React, { useEffect, useState } from "react";
import axios from "axios";

const PostsPage = () => {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
 // eslint-disable-next-line no-unused-vars
const user = JSON.parse(localStorage.getItem("user"));

  // Fetch posts
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/posts");
        setPosts(res.data);
      } catch (err) {
        setError("Failed to load posts");
      }
    };
    fetchPosts();
  }, []);

  // Delete post (only if logged in)
  const handleDelete = async (id) => {
    if (!token) {
      alert("You must be logged in to delete posts.");
      return;
    }
    if (!window.confirm("Are you sure you want to delete this post?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setPosts(posts.filter((p) => p._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Latest Posts</h1>

      {error && <p className="text-red-500">{error}</p>}

      {posts.length === 0 ? (
        <p className="text-gray-500 text-center">No posts yet.</p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-white shadow-md rounded-lg p-4 border"
            >
              <h2 className="text-xl font-semibold">{post.title}</h2>
              <p className="text-gray-600 mt-1">
                {post.content.substring(0, 120)}...
              </p>
              <p className="text-sm text-gray-400 mt-2">
                By {post.user?.name || "Anonymous"} •{" "}
                {new Date(post.createdAt).toLocaleDateString()}
              </p>
              {token && (
                <button
                  onClick={() => handleDelete(post._id)}
                  className="mt-3 px-3 py-1 text-sm bg-red-500 text-white rounded hover:bg-red-600"
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PostsPage;
