import Marquee from "react-fast-marquee";
import { Link } from "react-router-dom";

export default function BreakingNews() {
  const items = [
    { id: 1, title: "OpenAI releases new GPT model", link: "/post/1" },
    { id: 2, title: "SpaceX launches Starship successfully", link: "/post/2" },
    { id: 3, title: "Apple announces M4 chips", link: "/post/4" },
    { id: 4, title: "Climate summit 2025 kicks off", link: "/post/3" },
  ];

  return (
    <div className="bg-red-600 text-white">
      <div className="custom-container flex items-center gap-4 py-2">
        <div className="font-bold uppercase bg-red-800 px-3 py-1 rounded">Breaking</div>
        <div className="flex-1">
          <Marquee gradient={false} speed={60}>
            {items.map((it) => (
              <Link key={it.id} to={it.link} className="mx-6 hover:underline">
                {it.title}
              </Link>
            ))}
          </Marquee>
        </div>
      </div>
    </div>
  );
}
