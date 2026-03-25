import React from 'react';
import { Helmet } from 'react-helmet-async';

function About() {
  return (
    <>
      <Helmet>
        <title>About EcoJute | Our Mission & Sustainable Story</title>
        <meta name="description" content="Learn about EcoJute's mission to create sustainable jute bags while empowering rural artisans and protecting our planet." />
        <meta name="keywords" content="about ecojute, sustainable fashion mission, ethical jute bags, artisan empowerment" />
      </Helmet>
      {/* Team/Artisan Images */}
<section className="mt-16">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
    <div className="rounded-2xl overflow-hidden shadow-xl">
      <img 
        src="https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        alt="Artisan weaving jute bag"
        className="w-full h-96 object-cover"
      />
    </div>
    <div>
      <h3 className="text-2xl font-bold text-jute-olive mb-4">Skilled Artisans</h3>
      <p className="text-gray-600 leading-relaxed">
        Our master weavers have generations of experience in creating beautiful jute products. 
        Each bag is a piece of art, crafted with traditional techniques passed down through families.
      </p>
    </div>
  </div>
</section>

      <div className="pt-32 pb-20 bg-jute-light animate-fade-in">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="section-title">🌾 About EcoJute</h1>
          <p className="section-subtitle">
            We are a social enterprise empowering rural artisans while protecting the earth.
          </p>

          <div className="max-w-3xl mx-auto mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-jute-olive mb-4">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To create beautiful, sustainable alternatives to plastic bags while supporting traditional jute weaving communities. We believe in a world where fashion doesn't cost the earth.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
              <h2 className="text-2xl font-bold text-jute-olive mb-4">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                A world where sustainable fashion is accessible to everyone, and traditional craftsmanship thrives for generations to come.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="bg-jute-cream rounded-2xl p-8 text-center card-hover">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-jute-olive mb-3">Fair Trade</h3>
              <p className="text-gray-700">Direct support to weaving communities with fair wages and safe conditions.</p>
            </div>
            <div className="bg-jute-cream rounded-2xl p-8 text-center card-hover">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold text-jute-olive mb-3">Sustainability</h3>
              <p className="text-gray-700">100% biodegradable materials and carbon-negative production processes.</p>
            </div>
            <div className="bg-jute-cream rounded-2xl p-8 text-center card-hover">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-xl font-bold text-jute-olive mb-3">Quality</h3>
              <p className="text-gray-700">Premium craftsmanship with attention to every detail and durability.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;