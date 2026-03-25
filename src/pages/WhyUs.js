import React from 'react';
import { Helmet } from 'react-helmet-async';

function WhyUs() {
  const reasons = [
    { icon: '💪', title: 'Ultra Durable', desc: 'Reinforced stitching, heavy-duty handles that last for years.' },
    { icon: '🎨', title: 'Customizable', desc: 'Personalized prints for brands, events, and special occasions.' },
    { icon: '🚚', title: 'Free Shipping', desc: 'On orders above $49 with worldwide delivery.' },
    { icon: '🤝', title: 'Fair Trade', desc: 'Direct support to weaving communities with fair wages.' },
    { icon: '⭐', title: 'Customer Love', desc: '12,000+ happy customers with 98% 5-star reviews.' },
    { icon: '🌿', title: 'Eco-Certified', desc: 'Certified organic and plastic-free materials.' },
  ];

  return (
    <>
      <Helmet>
        <title>Why Choose EcoJute | Best Sustainable Jute Bags</title>
        <meta name="description" content="Discover why EcoJute is the best choice for sustainable jute bags - durable, customizable, eco-friendly, and fair trade certified." />
      </Helmet>

      <div className="pt-32 pb-20 bg-gradient-to-b from-jute-light to-white animate-fade-in">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="section-title">🌟 Why Choose EcoJute?</h1>
          <p className="section-subtitle">We're not just making bags — we're making a difference</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {reasons.map((reason, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg card-hover transform transition-all">
                <div className="text-5xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-bold text-jute-olive mb-3">{reason.title}</h3>
                <p className="text-gray-600">{reason.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-gradient-to-r from-jute-primary to-jute-dark text-white rounded-2xl p-8 text-center">
            <p className="text-xl font-semibold">
              ✨ 12,000+ happy customers • 98% 5-star reviews • 50,000+ plastic bags avoided ✨
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default WhyUs;