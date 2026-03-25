import React, { useState, useEffect } from 'react';
import { websiteContent } from '../config/websiteContent';

function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [content, setContent] = useState({});
  const [activeTab, setActiveTab] = useState('company');

  useEffect(() => {
    // Load content from localStorage or use default
    const savedContent = localStorage.getItem('ecojute_content');
    if (savedContent) {
      setContent(JSON.parse(savedContent));
    } else {
      setContent(websiteContent);
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    // CHANGE THIS PASSWORD - Make it your own!
    if (password === 'EcoJute2025') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password!');
    }
  };

  const saveContent = () => {
    localStorage.setItem('ecojute_content', JSON.stringify(content));
    alert('✅ All changes saved! The website will update immediately.');
    window.location.reload();
  };

  const downloadContent = () => {
    const dataStr = JSON.stringify(content, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'website-content-backup.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    alert('📥 Content backup downloaded!');
  };

  const uploadContent = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      const uploadedContent = JSON.parse(event.target.result);
      setContent(uploadedContent);
      alert('✅ Content uploaded! Click Save to apply changes.');
    };
    reader.readAsText(file);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="bg-white p-8 rounded-lg shadow-lg w-96">
          <h2 className="text-2xl font-bold mb-4 text-center">🔐 Admin Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="password"
              placeholder="Enter admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg mb-4"
              autoFocus
            />
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Login
            </button>
          </form>
          <p className="text-xs text-gray-500 text-center mt-4">
            Default password: EcoJute2025<br/>
            Change this in Admin.js file
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-20 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-white rounded-2xl shadow-xl">
          {/* Header */}
          <div className="p-6 border-b bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-2xl">
            <h1 className="text-3xl font-bold">Website Content Manager</h1>
            <p className="mt-2">Edit any content - changes save instantly!</p>
          </div>

          {/* Tabs */}
          <div className="border-b flex flex-wrap gap-2 p-4 bg-gray-50">
            {['company', 'home', 'products', 'testimonials', 'about', 'whyUs', 'blog', 'contact', 'footer', 'seo'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg capitalize transition ${
                  activeTab === tab 
                    ? 'bg-green-600 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="p-6 max-h-[70vh] overflow-y-auto">
            {/* COMPANY INFO */}
            {activeTab === 'company' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-4">🏢 Company Information</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Company Name</label>
                    <input
                      type="text"
                      value={content.company?.name || ''}
                      onChange={(e) => setContent({...content, company: {...content.company, name: e.target.value}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Tagline</label>
                    <input
                      type="text"
                      value={content.company?.tagline || ''}
                      onChange={(e) => setContent({...content, company: {...content.company, tagline: e.target.value}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      value={content.company?.email || ''}
                      onChange={(e) => setContent({...content, company: {...content.company, email: e.target.value}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="text"
                      value={content.company?.phone || ''}
                      onChange={(e) => setContent({...content, company: {...content.company, phone: e.target.value}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium mb-2">Address</label>
                    <textarea
                      rows="2"
                      value={content.company?.address || ''}
                      onChange={(e) => setContent({...content, company: {...content.company, address: e.target.value}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* HOME PAGE */}
            {activeTab === 'home' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">🏠 Home Page Content</h2>
                
                <div className="border p-4 rounded-lg">
                  <h3 className="font-bold mb-3">Hero Section</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Heading"
                      value={content.home?.hero?.heading || ''}
                      onChange={(e) => setContent({...content, home: {...content.home, hero: {...content.home?.hero, heading: e.target.value}}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <textarea
                      rows="2"
                      placeholder="Subheading"
                      value={content.home?.hero?.subheading || ''}
                      onChange={(e) => setContent({...content, home: {...content.home, hero: {...content.home?.hero, subheading: e.target.value}}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Button Text"
                      value={content.home?.hero?.buttonText || ''}
                      onChange={(e) => setContent({...content, home: {...content.home, hero: {...content.home?.hero, buttonText: e.target.value}}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <input
                      type="text"
                      placeholder="Background Image URL"
                      value={content.home?.hero?.backgroundImage || ''}
                      onChange={(e) => setContent({...content, home: {...content.home, hero: {...content.home?.hero, backgroundImage: e.target.value}}})}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                  </div>
                </div>

                <div className="border p-4 rounded-lg">
                  <h3 className="font-bold mb-3">Features Section</h3>
                  <input
                    type="text"
                    placeholder="Features Title"
                    value={content.home?.featuresTitle || ''}
                    onChange={(e) => setContent({...content, home: {...content.home, featuresTitle: e.target.value}})}
                    className="w-full px-4 py-2 border rounded-lg mb-3"
                  />
                  <input
                    type="text"
                    placeholder="Features Subtitle"
                    value={content.home?.featuresSubtitle || ''}
                    onChange={(e) => setContent({...content, home: {...content.home, featuresSubtitle: e.target.value}})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>

                <div className="border p-4 rounded-lg">
                  <h3 className="font-bold mb-3">CTA Section</h3>
                  <input
                    type="text"
                    placeholder="CTA Title"
                    value={content.home?.cta?.title || ''}
                    onChange={(e) => setContent({...content, home: {...content.home, cta: {...content.home?.cta, title: e.target.value}}})}
                    className="w-full px-4 py-2 border rounded-lg mb-3"
                  />
                  <input
                    type="text"
                    placeholder="CTA Subtitle"
                    value={content.home?.cta?.subtitle || ''}
                    onChange={(e) => setContent({...content, home: {...content.home, cta: {...content.home?.cta, subtitle: e.target.value}}})}
                    className="w-full px-4 py-2 border rounded-lg mb-3"
                  />
                  <input
                    type="text"
                    placeholder="Button Text"
                    value={content.home?.cta?.buttonText || ''}
                    onChange={(e) => setContent({...content, home: {...content.home, cta: {...content.home?.cta, buttonText: e.target.value}}})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
            )}

            {/* PRODUCTS */}
            {activeTab === 'products' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">🛍️ Products</h2>
                <input
                  type="text"
                  placeholder="Section Title"
                  value={content.products?.title || ''}
                  onChange={(e) => setContent({...content, products: {...content.products, title: e.target.value}})}
                  className="w-full px-4 py-2 border rounded-lg mb-4"
                />
                <input
                  type="text"
                  placeholder="Section Subtitle"
                  value={content.products?.subtitle || ''}
                  onChange={(e) => setContent({...content, products: {...content.products, subtitle: e.target.value}})}
                  className="w-full px-4 py-2 border rounded-lg mb-6"
                />
                
                {content.products?.items?.map((product, index) => (
                  <div key={index} className="border p-4 rounded-lg mb-4">
                    <h3 className="font-bold mb-3">Product {index + 1}</h3>
                    <div className="grid md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Product Name"
                        value={product.name || ''}
                        onChange={(e) => {
                          const newProducts = [...content.products.items];
                          newProducts[index].name = e.target.value;
                          setContent({...content, products: {...content.products, items: newProducts}});
                        }}
                        className="px-4 py-2 border rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Image URL"
                        value={product.image || ''}
                        onChange={(e) => {
                          const newProducts = [...content.products.items];
                          newProducts[index].image = e.target.value;
                          setContent({...content, products: {...content.products, items: newProducts}});
                        }}
                        className="px-4 py-2 border rounded-lg"
                      />
                      <textarea
                        rows="2"
                        placeholder="Description"
                        value={product.description || ''}
                        onChange={(e) => {
                          const newProducts = [...content.products.items];
                          newProducts[index].description = e.target.value;
                          setContent({...content, products: {...content.products, items: newProducts}});
                        }}
                        className="col-span-2 px-4 py-2 border rounded-lg"
                      />
                    </div>
                    <button
                      onClick={() => {
                        const newProducts = content.products.items.filter((_, i) => i !== index);
                        setContent({...content, products: {...content.products, items: newProducts}});
                      }}
                      className="mt-3 text-red-600 text-sm hover:text-red-800"
                    >
                      Delete Product
                    </button>
                  </div>
                ))}
                
                <button
                  onClick={() => {
                    const newProduct = { id: Date.now(), name: 'New Product', description: 'Description', image: '', featured: true };
                    setContent({...content, products: {...content.products, items: [...content.products.items, newProduct]}});
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  + Add New Product
                </button>
              </div>
            )}

            {/* TESTIMONIALS */}
            {activeTab === 'testimonials' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold mb-4">⭐ Testimonials</h2>
                <input
                  type="text"
                  placeholder="Section Title"
                  value={content.testimonials?.title || ''}
                  onChange={(e) => setContent({...content, testimonials: {...content.testimonials, title: e.target.value}})}
                  className="w-full px-4 py-2 border rounded-lg mb-4"
                />
                
                {content.testimonials?.items?.map((testimonial, index) => (
                  <div key={index} className="border p-4 rounded-lg mb-4">
                    <h3 className="font-bold mb-3">Testimonial {index + 1}</h3>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Name"
                        value={testimonial.name || ''}
                        onChange={(e) => {
                          const newTestimonials = [...content.testimonials.items];
                          newTestimonials[index].name = e.target.value;
                          setContent({...content, testimonials: {...content.testimonials, items: newTestimonials}});
                        }}
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                      <input
                        type="text"
                        placeholder="Role"
                        value={testimonial.role || ''}
                        onChange={(e) => {
                          const newTestimonials = [...content.testimonials.items];
                          newTestimonials[index].role = e.target.value;
                          setContent({...content, testimonials: {...content.testimonials, items: newTestimonials}});
                        }}
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                      <textarea
                        rows="2"
                        placeholder="Review Content"
                        value={testimonial.content || ''}
                        onChange={(e) => {
                          const newTestimonials = [...content.testimonials.items];
                          newTestimonials[index].content = e.target.value;
                          setContent({...content, testimonials: {...content.testimonials, items: newTestimonials}});
                        }}
                        className="w-full px-4 py-2 border rounded-lg"
                      />
                      <select
                        value={testimonial.rating || 5}
                        onChange={(e) => {
                          const newTestimonials = [...content.testimonials.items];
                          newTestimonials[index].rating = parseInt(e.target.value);
                          setContent({...content, testimonials: {...content.testimonials, items: newTestimonials}});
                        }}
                        className="w-full px-4 py-2 border rounded-lg"
                      >
                        <option value="5">★★★★★ (5 stars)</option>
                        <option value="4">★★★★☆ (4 stars)</option>
                        <option value="3">★★★☆☆ (3 stars)</option>
                      </select>
                    </div>
                    <button
                      onClick={() => {
                        const newTestimonials = content.testimonials.items.filter((_, i) => i !== index);
                        setContent({...content, testimonials: {...content.testimonials, items: newTestimonials}});
                      }}
                      className="mt-3 text-red-600 text-sm hover:text-red-800"
                    >
                      Delete Testimonial
                    </button>
                  </div>
                ))}
                
                <button
                  onClick={() => {
                    const newTestimonial = { id: Date.now(), name: 'New Customer', role: 'Customer', content: 'Great service!', rating: 5, image: '' };
                    setContent({...content, testimonials: {...content.testimonials, items: [...content.testimonials.items, newTestimonial]}});
                  }}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700"
                >
                  + Add New Testimonial
                </button>
              </div>
            )}

            {/* SEO */}
            {activeTab === 'seo' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold mb-4">🔍 SEO Settings</h2>
                <div>
                  <label className="block text-sm font-medium mb-2">Default Page Title</label>
                  <input
                    type="text"
                    value={content.seo?.defaultTitle || ''}
                    onChange={(e) => setContent({...content, seo: {...content.seo, defaultTitle: e.target.value}})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Default Meta Description</label>
                  <textarea
                    rows="3"
                    value={content.seo?.defaultDescription || ''}
                    onChange={(e) => setContent({...content, seo: {...content.seo, defaultDescription: e.target.value}})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Keywords (comma separated)</label>
                  <input
                    type="text"
                    value={content.seo?.keywords || ''}
                    onChange={(e) => setContent({...content, seo: {...content.seo, keywords: e.target.value}})}
                    className="w-full px-4 py-2 border rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="p-6 border-t bg-gray-50 flex gap-4">
            <button
              onClick={saveContent}
              className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              💾 Save All Changes
            </button>
            <button
              onClick={downloadContent}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              📥 Backup Content
            </button>
            <label className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition cursor-pointer">
              📤 Restore Backup
              <input type="file" accept=".json" onChange={uploadContent} className="hidden" />
            </label>
            <button
              onClick={() => window.open('/', '_blank')}
              className="bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
            >
              👁️ View Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;