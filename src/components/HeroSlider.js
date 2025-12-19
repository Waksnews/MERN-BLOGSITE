import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HeroSlider({ posts }) {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 4500,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div className="mb-8">
      <Slider {...settings}>
        {posts.map((p) => (
          <div key={p.id} className="relative">
            <img src={p.image} alt={p.title} className="w-full h-[420px] object-cover rounded" />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex items-end p-6 rounded">
              <div>
                <div className="text-sm text-blue-200">{p.category}</div>
                <Link to={`/post/${p.id}`} className="text-3xl md:text-4xl font-bold text-white hover:underline">{p.title}</Link>
                <p className="text-white mt-2 max-w-2xl">{p.excerpt}</p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
