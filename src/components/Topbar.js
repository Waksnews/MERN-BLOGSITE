import React, { useState, useEffect } from "react";
import { Moon, Sun, Search, Facebook, Twitter, Instagram } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Topbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  return (
    <div className="w-full shadow-md">
      {/* Top blog title */}
      <div className="bg-blue-600 text-white py-2 text-center font-bold text-xl">
        Lovely Blog
      </div>

      {/* Breaking news strip */}
      <div className="bg-red-500 text-white text-sm py-1 px-4 flex items-center">
        <span className="font-semibold mr-2">Breaking:</span>
        <span>React + Node.js blog is live 🚀</span>
      </div>

      {/* Search + social + dark mode */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-100 dark:bg-gray-800">
        {/* Search */}
        <div className="flex items-center bg-white dark:bg-gray-700 px-2 py-1 rounded-md w-1/3">
          <Search className="text-gray-500 w-4 h-4 mr-2" />
          <input
            type="text"
            placeholder="Search posts..."
            className="w-full outline-none bg-transparent text-sm"
          />
        </div>

        {/* Social icons */}
        <div className="flex items-center space-x-4 text-gray-600 dark:text-gray-300">
          <a href="https://facebook.com" target="_blank" rel="noreferrer">
            <Facebook size={18} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer">
            <Twitter size={18} />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            <Instagram size={18} />
          </a>
        </div>

        {/* Dark mode toggle */}
        <button
          onClick={toggleDarkMode}
          className="ml-4 p-2 rounded-full bg-gray-200 dark:bg-gray-600"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>

      {/* Navigation menu */}
      <div className="flex justify-center space-x-6 py-2 bg-white dark:bg-gray-900 text-sm font-medium">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <Link to="/about" className="hover:text-blue-600">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-600">
          Contact
        </Link>

        {!user ? (
          <>
            <Link to="/login" className="hover:text-blue-600">
              Login
            </Link>
            <Link to="/register" className="hover:text-blue-600">
              Register
            </Link>
          </>
        ) : (
          <>
            <span className="font-semibold text-gray-700 dark:text-gray-300">
              {user?.user?.name}
            </span>
            <Link to="/admin" className="hover:text-blue-600">
              Admin Dashboard
            </Link>
            <button
              onClick={handleLogout}
              className="text-red-500 hover:underline"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Topbar;
