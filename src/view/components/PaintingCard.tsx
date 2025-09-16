import type { Painting } from "../../data/paintings";

interface PaintingCardProps {
  painting: Painting;
  onClick?: () => void;
}

const PaintingCard = ({ painting, onClick }: PaintingCardProps) => {
  return (
    <div
      className="group cursor-pointer dark-card rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 border border-slate-600"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={painting.imageUrl}
          alt={painting.title}
          className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        {/* <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"></div> */}

        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full text-white shadow-lg ${
              painting.category === "warhammer"
                ? "bg-gray-800 shadow-black/50"
                : painting.category === "75mm"
                ? "bg-gray-700 shadow-black/50"
                : painting.category === "32mm"
                ? "bg-gray-600 shadow-black/50"
                : painting.category === "28mm"
                ? "bg-gray-500 shadow-black/50"
                : painting.category === "busts"
                ? "bg-gray-900 shadow-black/50"
                : "bg-gray-800 shadow-black/50"
            }`}
          >
            {painting.category === "warhammer"
              ? "Warhammer"
              : painting.category}
          </span>
        </div>

        {/* Availability Badge */}
        {!painting.available && (
          <div className="absolute top-3 right-3">
            <span className="px-2 py-1 text-xs font-medium rounded-full bg-black text-gray-300 shadow-lg border border-gray-600">
              Sold
            </span>
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-gray-300 transition-colors duration-200">
          {painting.title}
        </h3>

        <p className="text-gray-400 text-sm mb-3 line-clamp-2">
          {painting.description}
        </p>

        <div className="space-y-1 text-xs text-gray-500">
          <p>
            <span className="font-medium text-gray-300">Medium:</span>{" "}
            {painting.medium}
          </p>
          <p>
            <span className="font-medium text-gray-300">Dimensions:</span>{" "}
            {painting.dimensions}
          </p>
          <p>
            <span className="font-medium text-gray-300">Year:</span>{" "}
            {painting.year}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaintingCard;
