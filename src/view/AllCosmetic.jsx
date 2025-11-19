import React, { useMemo, useState } from "react";
import Navbar from "../components/navbar";
import Heading from "../components/heading";
import { COSMETIC_CONFIG } from "../configs/cosmetic";


function AllCosmetic() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const set = new Set();
    COSMETIC_CONFIG.forEach((c) => set.add(c.category));
    return ["all", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    let list = COSMETIC_CONFIG;
    if (selectedCategory !== "all")
      list = list.filter((c) => c.category === selectedCategory);

    if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedCategory, query]);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      {/* ⭐ HERO SECTION FIXED */}
      <div className="relative w-full">
        <img
          src={HeroImg}
          alt="Cosmetic Banner"
          className="w-full h-[350px] md:h-[450px] lg:h-[500px] object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-3xl md:text-5xl font-bold drop-shadow-lg">
            Explore Cosmetic
          </h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <Heading heading={"Your adventure begins here"} />

        <p className="mt-4 px-2 md:px-16 text-gray-700 text-base md:text-lg leading-relaxed text-center">
          Rent high-quality cosmetic items for every occasion — weddings,
          parties, corporate events and professional makeup looks.
          Browse by category or search for inspiration.
        </p>

        <div className="flex items-center justify-center gap-3 flex-wrap mt-6">
          <div className="w-full max-w-lg">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search cosmetic by name or description..."
              className="w-full p-3 rounded-full border border-gray-200 shadow-sm focus:ring-2 focus:ring-violet-500 outline-none"
            />
          </div>

          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 focus:outline-none ${
                selectedCategory === cat
                  ? "bg-violet-600 text-white"
                  : "bg-white text-gray-700 border border-gray-200 hover:bg-violet-50"
              }`}
            >
              {cat === "all"
                ? "All"
                : cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>

        <div className="text-center text-sm text-gray-500 mt-3">
          Showing {filtered.length} items
        </div>
      </div>

      {/* ⭐ FIXED CosmeticCard import */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-6 md:p-12">
        {filtered.map((item) => (
          <CosmeticCard key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}

export default AllCosmetic;
