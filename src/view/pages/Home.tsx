import { useState } from "react";
import { Link } from "react-router-dom";
import { paintingsData } from "../../data/paintings";
import PaintingCard from "../components/PaintingCard";
import PaintingModal from "../components/PaintingModal";
import type { Painting } from "../../data/paintings";

const Home = () => {
  const [selectedPainting, setSelectedPainting] = useState<Painting | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handlePaintingClick = (painting: Painting) => {
    setSelectedPainting(painting);
    setIsModalOpen(true);
  };

  const featuredPaintings = paintingsData.slice(0, 6);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.5)), url('https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=1920&h=1080&fit=crop')`,
          }}
        ></div>

        <div className="relative z-10 text-center text-slate-100 px-4 sm:px-6 lg:px-8">
          <h1 className="brand-title text-5xl md:text-7xl font-bold mb-6 text-glow">
            Miniatures That Tell Stories
          </h1>
          <p className="elegant-text text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-slate-200">
            Bringing your tabletop heroes to life with detailed painting that
            captures every armor plate, battle scar, and heroic pose.
          </p>
          <div className="space-x-4">
            <Link
              to="/gallery"
              className="inline-block bg-white text-black px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-200 transition-colors duration-200 glow-white"
            >
              View Gallery
            </Link>
            <Link
              to="/about"
              className="inline-block border-2 border-white text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-white hover:text-black transition-colors duration-200"
            >
              About the Painter
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">
              Featured Miniatures
            </h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              A showcase of my latest work, each miniature carefully painted to
              bring out character and detail.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPaintings.map((painting) => (
              <PaintingCard
                key={painting.id}
                painting={painting}
                onClick={() => handlePaintingClick(painting)}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/gallery"
              className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-700 transition-colors duration-200 border border-gray-700"
            >
              View All Miniatures
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">
                The Painter's Craft
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                With over a decade of experience in miniature painting, I
                specialize in bringing tabletop gaming figures to life. From
                Warhammer 40K Space Marines to fantasy heroes, each piece
                receives meticulous attention to detail and character.
              </p>
              <p className="text-lg text-gray-400 mb-8">
                My work spans multiple scales and styles, from quick
                tabletop-ready pieces to museum-quality display models. I use
                premium paints and techniques to ensure each miniature tells its
                own story.
              </p>
              <Link
                to="/about"
                className="inline-block bg-white text-black px-6 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
              >
                Learn More About Me
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop"
                alt="Artist at work"
                className="rounded-lg shadow-xl"
              />
              <div className="absolute -bottom-6 -right-6 dark-card p-6 rounded-lg shadow-lg border border-gray-700">
                <p className="text-2xl font-bold text-white">10+</p>
                <p className="text-gray-300">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Commission Your Miniatures?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Bring your tabletop heroes to life with professional miniature
            painting services. Let's create something amazing together.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-black px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-200 transition-colors duration-200 glow-white"
          >
            Get In Touch
          </Link>
        </div>
      </section>

      <PaintingModal
        painting={selectedPainting}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default Home;
