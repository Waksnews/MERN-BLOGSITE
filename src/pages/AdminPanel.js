import React, { useEffect, useState } from "react";
import axios from "axios";

function AdminPanel({ user }) {
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [users, setUsers] = useState([]);
  const [editingPost, setEditingPost] = useState(null);
  const [form, setForm] = useState({ title: "", content: "" });
  const [activeTab, setActiveTab] = useState("posts");

  useEffect(() => {
    fetchPosts();
    fetchComments();
    fetchUsers();
  }, []);

  // -------------------------
  // FETCHERS
  // -------------------------
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      setPosts(res.data);
    } catch (error) {
      console.error("Error fetching posts", error);
    }
  };

  const fetchComments = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/comments");
      setComments(res.data);
    } catch (error) {
      console.error("Error fetching comments", error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/users", {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setUsers(res.data);
    } catch (error) {
      console.error("Error fetching users", error);
    }
  };

  // -------------------------
  // POSTS CRUD
  // -------------------------
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/posts", form, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      setForm({ title: "", content: "" });
      fetchPosts();
    } catch (error) {
      console.error("Error creating post", error);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `http://localhost:5000/api/posts/${editingPost._id}`,
        form,
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      setEditingPost(null);
      setForm({ title: "", content: "" });
      fetchPosts();
    } catch (error) {
      console.error("Error updating post", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this post?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchPosts();
    } catch (error) {
      console.error("Error deleting post", error);
    }
  };

  const startEdit = (post) => {
    setEditingPost(post);
    setForm({ title: post.title, content: post.content });
  };

  // -------------------------
  // COMMENTS ADMIN
  // -------------------------
  const deleteComment = async (id) => {
    if (!window.confirm("Delete this comment?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/comments/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchComments();
    } catch (error) {
      console.error("Error deleting comment", error);
    }
  };

  // -------------------------
  // USERS ADMIN
  // -------------------------
  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await axios.delete(`http://localhost:5000/api/users/${id}`, {
        headers: { Authorization: `Bearer ${user?.token}` },
      });
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user", error);
    }
  };

  // -------------------------
  // UI
  // -------------------------
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6">
        <h1 className="text-2xl font-bold mb-8 text-blue-600">Admin Panel</h1>
        <nav className="space-y-4">
          <button
            className={`block w-full text-left px-3 py-2 rounded-lg ${
              activeTab === "posts" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("posts")}
          >
            📑 Posts
          </button>
          <button
            className={`block w-full text-left px-3 py-2 rounded-lg ${
              activeTab === "comments" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("comments")}
          >
            💬 Comments
          </button>
          <button
            className={`block w-full text-left px-3 py-2 rounded-lg ${
              activeTab === "users" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("users")}
          >
            👥 Users
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 space-y-10">
        {activeTab === "posts" && (
          <>
            <h2 className="text-2xl font-semibold mb-4">📑 Manage Posts</h2>
            {/* Create/Edit Form */}
            <form
              onSubmit={editingPost ? handleUpdate : handleCreate}
              className="bg-white p-6 rounded-lg shadow-md space-y-4"
            >
              <input
                type="text"
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                required
              />
              <textarea
                name="content"
                placeholder="Content"
                value={form.content}
                onChange={handleChange}
                className="w-full p-3 border rounded-lg"
                rows="4"
                required
              />
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                  {editingPost ? "Update" : "Create"}
                </button>
                {editingPost && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingPost(null);
                      setForm({ title: "", content: "" });
                    }}
                    className="bg-gray-500 text-white px-4 py-2 rounded-lg"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            {/* Posts List */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <div key={post._id} className="bg-white p-5 rounded-lg shadow-md">
                  <h3 className="font-bold text-lg">{post.title}</h3>
                  <p className="text-sm text-gray-600">{post.content.slice(0, 100)}...</p>
                  <div className="mt-3 flex gap-3">
                    <button
                      onClick={() => startEdit(post)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-lg"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="bg-red-600 text-white px-3 py-1 rounded-lg"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === "comments" && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">💬 Manage Comments</h2>
            <div className="bg-white p-6 rounded-lg shadow-md space-y-3">
              {comments.map((c) => (
                <div key={c._id} className="flex justify-between border-b pb-2">
                  <div>
                    <p>
                      <strong>{c.user?.username}:</strong> {c.text}
                    </p>
                    <p className="text-xs text-gray-400">
                      on {c.post?.title || "Unknown Post"}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteComment(c._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "users" && (
          <section>
            <h2 className="text-2xl font-semibold mb-4">👥 Manage Users</h2>
            <div className="bg-white p-6 rounded-lg shadow-md space-y-3">
              {users.map((u) => (
                <div key={u._id} className="flex justify-between border-b pb-2">
                  <p>
                    {u.username} <span className="text-gray-500">({u.email})</span>
                  </p>
                  <button
                    onClick={() => deleteUser(u._id)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminPanel;
