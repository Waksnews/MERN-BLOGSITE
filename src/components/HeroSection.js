import posts from "../data/posts";

export default function HeroSection() {
  const [main, ...side] = posts.slice(0, 3); // first 3 posts

  return (
    <section className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      {/* Main Featured Post */}
      <div className="lg:col-span-2 relative rounded-lg overflow-hidden shadow-lg">
        <img
          src={main.image}
          alt={main.title}
          className="w-full h-96 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-6 text-white">
          <span className="text-sm text-blue-200">{main.category}</span>
          <h1 className="text-3xl font-bold">{main.title}</h1>
          <p className="mt-2">{main.excerpt}</p>
        </div>
      </div>

      {/* Side Posts */}
      <div className="flex flex-col gap-6">
        {side.map((post) => (
          <div
            key={post.id}
            className="relative rounded-lg overflow-hidden shadow-lg"
          >
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-44 object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-4 text-white">
              <span className="text-sm text-blue-200">{post.category}</span>
              <h2 className="text-lg font-bold">{post.title}</h2>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
