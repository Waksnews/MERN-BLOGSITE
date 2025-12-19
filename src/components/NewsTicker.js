import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function NewsTicker() {
  const headlines = [
    { id: 1, title: "React 19 Released: What's New?", link: "/post/1" },
    { id: 2, title: "AI is Changing Web Development", link: "/post/2" },
    { id: 3, title: "Top 10 Tailwind CSS Tricks", link: "/post/3" },
    { id: 4, title: "MERN Stack for Scalable Blogs", link: "/post/4" },
  ];

  const [index, setIndex] = useState(0);

  // Auto-rotate headlines every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % headlines.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [headlines.length]);

  const prevHeadline = () => {
    setIndex((prev) => (prev - 1 + headlines.length) % headlines.length);
  };

  const nextHeadline = () => {
    setIndex((prev) => (prev + 1) % headlines.length);
  };

  return (
    <div className="bg-red-600 text-white text-sm py-2">
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Left: Label + Headline */}
        <div className="flex items-center gap-4 flex-1 overflow-hidden">
          <span className="font-bold uppercase whitespace-nowrap">
            Breaking News:
          </span>
          <Link
            to={headlines[index].link}
            className="hover:underline truncate"
          >
            {headlines[index].title}
          </Link>
        </div>

        {/* Right: Controls */}
        <div className="flex items-center gap-2 ml-4">
          <button
            onClick={prevHeadline}
            className="p-1 rounded bg-red-700 hover:bg-red-800"
          >
            <FaChevronLeft size={12} />
          </button>
          <button
            onClick={nextHeadline}
            className="p-1 rounded bg-red-700 hover:bg-red-800"
          >
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
