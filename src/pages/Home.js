import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function Home() {
  const { data } = useAdmin();

  const features = [
    { icon: '🧵', title: 'Handmade Craftsmanship', desc: 'Skilled artisans with generations of knowledge.' },
    { icon: '♻️', title: '100% Biodegradable', desc: 'Decomposes naturally, leaving zero microplastics.' },
    { icon: '🌱', title: 'Carbon Negative', desc: 'Absorbs CO₂ and enriches soil.' }
  ];

  return (
    <>
      <Helmet>
        <title>{data.siteName} | {data.siteTagline}</title>
        <meta name="description" content={data.heroSubtitle} />
      </Helmet>

      <div>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-jute-light to-amber-50 pt-32 pb-20">
          <div className="absolute inset-0 opacity-10">
            <img src={data.heroImage} alt="Hero" className="w-full h-full object-cover" />
          </div>
          <div className="container mx-auto px-4 text-center relative">
            <h1 className="text-4xl md:text-6xl font-bold text-jute-olive mb-6">{data.heroTitle}</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">{data.heroSubtitle}</p>
            <Link to="/contact" className="btn-primary inline-block">Contact for Orders →</Link>
          </div>
        </section>

        {/* Products */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-jute-olive text-center mb-12">✨ Our Collection</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.products.map(product => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                  <img src={product.image} alt={product.name} className="w-full h-64 object-cover" />
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-jute-olive mb-2">{product.name}</h3>
                    <p className="text-gray-600 mb-4">{product.description}</p>
                    <Link to="/contact" className="bg-jute-primary text-white px-6 py-2 rounded-full inline-block hover:bg-jute-dark">Inquire →</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-jute-light">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-jute-olive text-center mb-12">Why Choose Us?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((f, i) => (
                <div key={i} className="bg-white rounded-2xl p-8 text-center shadow-lg">
                  <div className="text-5xl mb-4">{f.icon}</div>
                  <h3 className="text-xl font-bold text-jute-olive mb-3">{f.title}</h3>
                  <p className="text-gray-600">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-4xl font-bold text-jute-olive text-center mb-12">❤️ Customer Reviews</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.testimonials.map(t => (
                <div key={t.id} className="bg-jute-light rounded-2xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-3">
                    <img src={t.image || `https://ui-avatars.com/api/?name=${t.name}`} className="w-12 h-12 rounded-full" alt={t.name} />
                    <div>
                      <h4 className="font-bold">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                  <div className="flex mb-2">{[...Array(t.rating)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
                  <p className="text-gray-600 italic">"{t.content}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-gradient-to-r from-jute-primary to-jute-dark text-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              {data.stats.map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-bold mb-2">{stat.value}</div>
                  <div className="text-lg">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Home;