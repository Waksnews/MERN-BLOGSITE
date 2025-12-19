import React, { useEffect, useState } from "react";
import axios from "axios";

const PostList = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      setPosts(res.data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  useEffect(() => {
    fetchPosts();

    // 👂 Listen for new post events
    const handleNewPost = () => fetchPosts();
    window.addEventListener("postCreated", handleNewPost);

    return () => {
      window.removeEventListener("postCreated", handleNewPost);
    };
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-100">
        Latest Posts
      </h2>
      {posts.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No posts yet.</p>
      ) : (
        <ul className="space-y-4">
          {posts.map((post) => (
            <li
              key={post._id}
              className="p-4 bg-white dark:bg-gray-800 shadow rounded-lg"
            >
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">
                {post.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mt-2">
                {post.content}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default PostList;
