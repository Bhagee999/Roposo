import React, { useState } from "react";

// Dummy posts/videos with categories
const allPosts = [
  { id: 1, title: "🎬 New Movie Release", type: "video", category: "Entertainment" },
  { id: 2, title: "😂 Funny Clips", type: "video", category: "Entertainment" },
  { id: 3, title: "👗 Summer Collection 2025", type: "post", category: "Fashion" },
  { id: 4, title: "💄 Makeup Tutorial", type: "video", category: "Fashion" },
  { id: 5, title: "📢 New Product Launch Ad", type: "video", category: "Advertisement" },
  { id: 6, title: "🏪 Local Brand Promotion", type: "post", category: "Advertisement" },
  { id: 7, title: "📚 ReactJS Crash Course", type: "video", category: "Education" },
  { id: 8, title: "✍️ Study Tips for Students", type: "post", category: "Education" },
  { id: 9, title: "💻 AI Tools for Developers", type: "post", category: "Software" },
  { id: 10, title: "⚙️ New App Release", type: "video", category: "Software" },
];

const categories = [
  { name: "All", emoji: "🌍", color: "from-gray-500 to-gray-700" },
  { name: "Entertainment", emoji: "🎬", color: "from-pink-500 to-red-500" },
  { name: "Fashion", emoji: "👗", color: "from-purple-500 to-pink-500" },
  { name: "Advertisement", emoji: "📢", color: "from-yellow-500 to-orange-500" },
  { name: "Education", emoji: "📚", color: "from-green-500 to-emerald-500" },
  { name: "Software", emoji: "💻", color: "from-blue-500 to-indigo-500" },
];

const Explore = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  // Filter posts
  const filteredPosts =
    activeCategory === "All"
      ? allPosts
      : allPosts.filter((post) => post.category === activeCategory);

  return (
    <div className="max-w-md mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-center mb-6">🧭 Explore</h1>
      <p className="text-gray-600 text-center mb-6">Discover content by categories</p>

      {/* Categories Scrollable Buttons */}
      <div className="flex space-x-3 overflow-x-auto pb-4 mb-6 no-scrollbar">
        {categories.map((category, index) => (
          <button
            key={index}
            onClick={() => setActiveCategory(category.name)}
            className={`px-4 py-2 rounded-full text-sm font-semibold shadow-md whitespace-nowrap bg-gradient-to-r ${category.color} text-white transition 
              ${activeCategory === category.name ? "ring-4 ring-offset-2 ring-black" : ""}`}
          >
            {category.emoji} {category.name}
          </button>
        ))}
      </div>

      {/* Posts Grid */}
      <div className="grid grid-cols-3 gap-2">
        {filteredPosts.map((item) => (
          <div
            key={item.id}
            className="relative group rounded-lg overflow-hidden shadow-md"
          >
            <div className="bg-gray-200 h-28 flex items-center justify-center text-2xl">
              {item.title.split(" ")[0]} {/* emoji preview */}
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs text-center p-1 opacity-0 group-hover:opacity-100 transition">
              {item.title}
            </div>
            <span
              className={`absolute top-1 right-1 text-[10px] px-2 py-1 rounded ${
                item.type === "video"
                  ? "bg-red-500 text-white"
                  : "bg-green-500 text-white"
              }`}
            >
              {item.type}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Explore;
