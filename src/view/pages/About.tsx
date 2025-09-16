const About = () => {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="relative py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold text-white mb-6">
                About the Artist
              </h1>
              <p className="text-xl text-gray-300 leading-relaxed">
                Welcome to my artistic journey. I'm a miniature painter
                passionate about bringing tabletop heroes to life through
                detailed craftsmanship and precision painting techniques.
              </p>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=800&fit=crop"
                alt="Artist portrait"
                className="rounded-lg shadow-xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Biography */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            My Journey
          </h2>

          <div className="prose prose-lg mx-auto text-gray-300">
            <p className="mb-6">
              Born and raised in the world of tabletop gaming, I discovered my
              passion for miniature painting at an early age. What started as
              painting my own D&D characters evolved into a lifelong dedication
              to the craft. I studied traditional painting techniques while
              developing specialized skills in miniature work.
            </p>

            <p className="mb-6">
              My work focuses on bringing character and story to life through
              detailed painting. Every brush stroke is intentional, every
              highlight carefully placed to enhance the sculptor's vision. I
              believe that a well-painted miniature can transform a simple game
              piece into a legendary hero with its own tale to tell.
            </p>

            <p className="mb-6">
              Over the past decade, I've mastered various techniques including
              non-metallic metals (NMM), object source lighting (OSL), wet
              blending, and advanced weathering effects. Each technique offers
              unique possibilities for storytelling through paint, allowing me
              to capture everything from battle-worn armor to magical glowing
              effects.
            </p>

            <p>
              Today, my painted miniatures grace gaming tables and display cases
              worldwide. I continue to push the boundaries of the craft, always
              seeking new techniques to bring even more life and character to
              these tiny works of art.
            </p>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-12 text-center">
            Achievements & Recognition
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <div className="text-gray-400">Miniatures Painted</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">10+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">5</div>
              <div className="text-gray-400">Competition Wins</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <div className="text-gray-400">Happy Clients</div>
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              Recent Achievements
            </h3>

            <div className="space-y-6">
              <div className="dark-card p-6 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      "Golden Demon Winner" - Games Workshop
                    </h4>
                    <p className="text-gray-300 mt-1">
                      First place in Warhammer 40K Single Miniature category
                    </p>
                  </div>
                  <span className="text-sm text-gray-400">2024</span>
                </div>
              </div>

              <div className="dark-card p-6 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      "Crystal Brush Silver" - ReaperCon
                    </h4>
                    <p className="text-gray-300 mt-1">
                      Second place in Large Scale Fantasy category
                    </p>
                  </div>
                  <span className="text-sm text-gray-400">2023</span>
                </div>
              </div>

              <div className="dark-card p-6 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      "AdeptiCon People's Choice" - AdeptiCon
                    </h4>
                    <p className="text-gray-300 mt-1">
                      Community favorite at premier miniature gaming convention
                    </p>
                  </div>
                  <span className="text-sm text-gray-400">2023</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 bg-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8 text-center">
            Artistic Philosophy
          </h2>

          <div className="dark-card p-8 rounded-lg border border-gray-700">
            <blockquote className="text-xl text-gray-300 italic text-center leading-relaxed">
              "Every miniature tells a story. My role is to bring that story to
              life through color, light, and shadow. Each brush stroke should
              enhance the narrative, whether it's the battle-worn armor of a
              veteran warrior or the mystical glow of an arcane spellcaster."
            </blockquote>
            <div className="text-center mt-6">
              <cite className="text-gray-400">- Artist Statement</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">
            Let's Bring Your Miniatures to Life
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Interested in commissioning a custom miniature painting or learning
            more about my work? I'd love to hear from you.
          </p>
          <a
            href="/contact"
            className="inline-block bg-white text-black px-8 py-3 rounded-lg text-lg font-medium hover:bg-gray-200 transition-colors duration-200"
          >
            Get In Touch
          </a>
        </div>
      </section>
    </div>
  );
};

export default About;
