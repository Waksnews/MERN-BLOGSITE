// src/pages/Home.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import PostList from "../components/PostList";
import Sidebar from "../components/Sidebar";

const Home = ({ refreshTrigger }) => {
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

    // Auto-refresh every 10s
    const interval = setInterval(fetchPosts, 10000);
    return () => clearInterval(interval);
  }, []);

  // Refresh immediately when trigger changes
  useEffect(() => {
    if (refreshTrigger) {
      fetchPosts();
    }
  }, [refreshTrigger]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      <div className="md:col-span-2">
        <PostList posts={posts} />
      </div>
      <Sidebar />
    </div>
  );
};

export default Home;
