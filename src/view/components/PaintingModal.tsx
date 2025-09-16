import { useEffect, useState } from "react";
import type { Painting } from "../../data/paintings";

interface PaintingModalProps {
  painting: Painting | null;
  isOpen: boolean;
  onClose: () => void;
}

const PaintingModal = ({ painting, isOpen, onClose }: PaintingModalProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Get all images (main image + additional images)
  const allImages = painting?.images || [painting?.imageUrl].filter(Boolean);
  const currentImage = allImages[currentImageIndex] || painting?.imageUrl;

  useEffect(() => {
    // Reset to first image when modal opens or painting changes
    if (isOpen && painting) {
      setCurrentImageIndex(0);
    }
  }, [isOpen, painting]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !painting) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 transition-opacity bg-black"
          style={{ opacity: 0.9 }}
          onClick={onClose}
        ></div>

        {/* Modal panel */}
        <div className="relative inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform dark-card shadow-2xl rounded-2xl z-10 border-2 border-gray-700">
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors duration-200"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div>
              {/* Main Image */}
              <div className="relative">
                <img
                  src={currentImage}
                  alt={painting.title}
                  className="w-full h-auto rounded-lg shadow-lg"
                />

                {/* Navigation arrows for multiple images */}
                {allImages.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === 0 ? allImages.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-80 text-white p-2 rounded-full hover:bg-opacity-95 hover:text-gray-300 transition-all shadow-lg border border-gray-600"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 19l-7-7 7-7"
                        />
                      </svg>
                    </button>
                    <button
                      onClick={() =>
                        setCurrentImageIndex((prev) =>
                          prev === allImages.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-80 text-white p-2 rounded-full hover:bg-opacity-95 hover:text-gray-300 transition-all shadow-lg border border-gray-600"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </>
                )}
              </div>

              {/* Image Thumbnails */}
              {allImages.length > 1 && (
                <div className="flex gap-2 mt-4 overflow-x-auto">
                  {allImages.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                        currentImageIndex === index
                          ? "border-white ring-2 ring-white/50"
                          : "border-gray-600 hover:border-gray-400"
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${painting.title} view ${index + 1}`}
                        className="w-16 h-16 object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}

              {/* Image counter */}
              {allImages.length > 1 && (
                <p className="text-center text-sm text-gray-400 mt-2">
                  {currentImageIndex + 1} of {allImages.length}
                </p>
              )}
            </div>

            {/* Details */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  {painting.title}
                </h2>
                <p className="text-gray-300 leading-relaxed">
                  {painting.description}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <h4 className="font-semibold text-white mb-1">Medium</h4>
                  <p className="text-gray-300">{painting.medium}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Scale</h4>
                  <p className="text-gray-300">{painting.dimensions}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Year</h4>
                  <p className="text-gray-300">{painting.year}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Category</h4>
                  <p className="text-gray-300 capitalize">
                    {painting.category.replace("-", " ")}
                  </p>
                </div>
              </div>

              <div className="border-t pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">
                      Availability
                    </h4>
                    <p
                      className={`text-lg font-medium ${
                        painting.available ? "text-green-600" : "text-red-600"
                      }`}
                    >
                      {painting.available
                        ? "Available for Commission"
                        : "Private Collection"}
                    </p>
                  </div>
                </div>
              </div>

              {painting.available && (
                <div className="flex space-x-4">
                  <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium">
                    Commission Similar Work
                  </button>
                  <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium">
                    Share
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaintingModal;
