import { useState, useMemo } from "react";
import { paintingsData, categories } from "../../data/paintings";
import PaintingCard from "../components/PaintingCard";
import PaintingModal from "../components/PaintingModal";
import type { Painting } from "../../data/paintings";

const Gallery = () => {
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"year" | "title">("year");

  const handlePaintingClick = (painting: Painting) => {
    setSelectedPainting(painting);
    setIsModalOpen(true);
  };

  const filteredAndSortedPaintings = useMemo(() => {
    let filtered =
      activeCategory === "all"
        ? paintingsData
        : paintingsData.filter(
            (painting) => painting.category === activeCategory
          );

    return filtered.sort((a, b) => {
      switch (sortBy) {
        case "year":
          return b.year - a.year;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return 0;
      }
    });
  }, [activeCategory, sortBy]);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gray-900 shadow-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-4xl font-bold text-white text-center mb-4">
            Miniature Gallery
          </h1>
          <p className="text-xl text-gray-400 text-center max-w-3xl mx-auto">
            Explore my complete collection of painted miniatures, from tabletop
            gaming figures to display pieces.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          {/* Category Filter */}
          <div>
            <h3 className="text-sm font-medium text-white mb-3">
              Filter by Category
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                  activeCategory === "all"
                    ? "bg-white text-black"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
                }`}
              >
                All Miniatures
              </button>
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    activeCategory === category.id
                      ? "bg-white text-black"
                      : "bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div>
            <h3 className="text-sm font-medium text-white mb-3">Sort by</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "year" | "title")}
              className="px-4 py-2 border border-gray-600 rounded-lg bg-gray-800 text-gray-300 focus:outline-none focus:ring-2 focus:ring-white focus:border-transparent"
            >
              <option value="year">Year (Newest First)</option>
              <option value="title">Title (A-Z)</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mt-6">
          <p className="text-sm text-gray-400">
            Showing {filteredAndSortedPaintings.length} of{" "}
            {paintingsData.length} miniatures
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {filteredAndSortedPaintings.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredAndSortedPaintings.map((painting) => (
              <PaintingCard
                key={painting.id}
                painting={painting}
                onClick={() => handlePaintingClick(painting)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <svg
              className="mx-auto h-24 w-24 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-white">
              No miniatures found
            </h3>
            <p className="mt-2 text-gray-400">
              Try adjusting your filters to see more results.
            </p>
          </div>
        )}
      </div>

      <PaintingModal
        painting={selectedPainting}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Gallery;
