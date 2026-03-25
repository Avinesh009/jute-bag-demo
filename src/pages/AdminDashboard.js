import React, { useState } from 'react';
import { useAdmin } from '../context/AdminContext';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('site');
  const { data, logout, updateSiteInfo, addProduct, updateProduct, deleteProduct, 
          addBlogPost, updateBlogPost, deleteBlogPost, addTestimonial, 
          updateTestimonial, deleteTestimonial, updateStats } = useAdmin();
  const navigate = useNavigate();

  const [editProduct, setEditProduct] = useState(null);
  const [editBlog, setEditBlog] = useState(null);
  const [editTestimonial, setEditTestimonial] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/admin');
  };

  // Product Form
  const [productForm, setProductForm] = useState({ name: '', image: '', description: '' });
  
  const handleProductSubmit = (e) => {
    e.preventDefault();
    if (editProduct) {
      updateProduct(editProduct.id, productForm);
      setEditProduct(null);
    } else {
      addProduct(productForm);
    }
    setProductForm({ name: '', image: '', description: '' });
  };

  // Blog Form
  const [blogForm, setBlogForm] = useState({ title: '', content: '', excerpt: '', author: '', image: '', category: '' });
  
  const handleBlogSubmit = (e) => {
    e.preventDefault();
    if (editBlog) {
      updateBlogPost(editBlog.id, blogForm);
      setEditBlog(null);
    } else {
      addBlogPost(blogForm);
    }
    setBlogForm({ title: '', content: '', excerpt: '', author: '', image: '', category: '' });
  };

  // Testimonial Form
  const [testimonialForm, setTestimonialForm] = useState({ name: '', role: '', content: '', rating: 5, image: '' });
  
  const handleTestimonialSubmit = (e) => {
    e.preventDefault();
    if (editTestimonial) {
      updateTestimonial(editTestimonial.id, testimonialForm);
      setEditTestimonial(null);
    } else {
      addTestimonial(testimonialForm);
    }
    setTestimonialForm({ name: '', role: '', content: '', rating: 5, image: '' });
  };

  // Stats Form
  const [stats, setStats] = useState(data.stats);
  
  const handleStatsSubmit = (e) => {
    e.preventDefault();
    updateStats(stats);
    alert('Stats updated!');
  };

  const tabs = [
    { id: 'site', name: '⚙️ Site Settings', icon: '⚙️' },
    { id: 'products', name: '🛍️ Products', icon: '🛍️' },
    { id: 'blog', name: '📝 Blog Posts', icon: '📝' },
    { id: 'testimonials', name: '⭐ Testimonials', icon: '⭐' },
    { id: 'stats', name: '📈 Stats', icon: '📈' }
  ];

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-jute-dark text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-xl font-bold">🌿 EcoJute Admin</h1>
              <p className="text-sm opacity-90">Manage your website content</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 font-semibold transition ${
                  activeTab === tab.id
                    ? 'text-jute-primary border-b-2 border-jute-primary'
                    : 'text-gray-600 hover:text-jute-primary'
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Site Settings Tab */}
        {activeTab === 'site' && (
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-jute-olive mb-6">Site Settings</h2>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.target);
              updateSiteInfo({
                siteName: formData.get('siteName'),
                siteTagline: formData.get('siteTagline'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                address: formData.get('address'),
                heroTitle: formData.get('heroTitle'),
                heroSubtitle: formData.get('heroSubtitle'),
                heroImage: formData.get('heroImage')
              });
              alert('Settings saved!');
            }} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Site Name</label>
                  <input name="siteName" defaultValue={data.siteName} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Tagline</label>
                  <input name="siteTagline" defaultValue={data.siteTagline} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input name="email" defaultValue={data.email} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input name="phone" defaultValue={data.phone} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Address</label>
                  <textarea name="address" defaultValue={data.address} rows="2" className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Hero Title</label>
                  <input name="heroTitle" defaultValue={data.heroTitle} className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Hero Subtitle</label>
                  <textarea name="heroSubtitle" defaultValue={data.heroSubtitle} rows="2" className="w-full px-3 py-2 border rounded-lg" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold mb-2">Hero Image URL</label>
                  <input name="heroImage" defaultValue={data.heroImage} className="w-full px-3 py-2 border rounded-lg" />
                </div>
              </div>
              <button type="submit" className="bg-jute-primary text-white px-6 py-2 rounded-lg font-semibold hover:bg-jute-dark">
                Save Settings
              </button>
            </form>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div>
            {/* Add/Edit Product Form */}
            <div className="bg-white rounded-xl p-6 shadow-md mb-6">
              <h3 className="text-xl font-bold mb-4">{editProduct ? 'Edit Product' : 'Add New Product'}</h3>
              <form onSubmit={handleProductSubmit} className="space-y-4">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={productForm.name}
                  onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <input
                  type="url"
                  placeholder="Image URL"
                  value={productForm.image}
                  onChange={(e) => setProductForm({ ...productForm, image: e.target.value })}
                  required
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <textarea
                  placeholder="Description"
                  value={productForm.description}
                  onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                  required
                  rows="2"
                  className="w-full px-3 py-2 border rounded-lg"
                />
                <div className="flex gap-3">
                  <button type="submit" className="bg-jute-primary text-white px-4 py-2 rounded-lg">
                    {editProduct ? 'Update' : 'Add'} Product
                  </button>
                  {editProduct && (
                    <button type="button" onClick={() => { setEditProduct(null); setProductForm({ name: '', image: '', description: '' }); }} 
                      className="bg-gray-500 text-white px-4 py-2 rounded-lg">
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>

            {/* Products List */}
            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4">All Products ({data.products.length})</h3>
              <div className="space-y-3">
                {data.products.map(product => (
                  <div key={product.id} className="border rounded-lg p-4 flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <h4 className="font-bold">{product.name}</h4>
                        <p className="text-sm text-gray-600">{product.description.substring(0, 100)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => { setEditProduct(product); setProductForm(product); }} 
                        className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
                      <button onClick={() => { if(window.confirm('Delete?')) deleteProduct(product.id); }} 
                        className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Blog Tab */}
        {activeTab === 'blog' && (
          <div>
            <div className="bg-white rounded-xl p-6 shadow-md mb-6">
              <h3 className="text-xl font-bold mb-4">{editBlog ? 'Edit Blog Post' : 'Add New Blog Post'}</h3>
              <form onSubmit={handleBlogSubmit} className="space-y-4">
                <input type="text" placeholder="Title" value={blogForm.title} onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })} required className="w-full px-3 py-2 border rounded-lg" />
                <input type="url" placeholder="Image URL" value={blogForm.image} onChange={(e) => setBlogForm({ ...blogForm, image: e.target.value })} required className="w-full px-3 py-2 border rounded-lg" />
                <input type="text" placeholder="Category" value={blogForm.category} onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })} required className="w-full px-3 py-2 border rounded-lg" />
                <input type="text" placeholder="Author" value={blogForm.author} onChange={(e) => setBlogForm({ ...blogForm, author: e.target.value })} required className="w-full px-3 py-2 border rounded-lg" />
                <textarea placeholder="Excerpt (short summary)" value={blogForm.excerpt} onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })} required rows="2" className="w-full px-3 py-2 border rounded-lg" />
                <textarea placeholder="Content (HTML allowed)" value={blogForm.content} onChange={(e) => setBlogForm({ ...blogForm, content: e.target.value })} required rows="6" className="w-full px-3 py-2 border rounded-lg font-mono text-sm" />
                <div className="flex gap-3">
                  <button type="submit" className="bg-jute-primary text-white px-4 py-2 rounded-lg">{editBlog ? 'Update' : 'Add'} Post</button>
                  {editBlog && <button type="button" onClick={() => { setEditBlog(null); setBlogForm({ title: '', content: '', excerpt: '', author: '', image: '', category: '' }); }} className="bg-gray-500 text-white px-4 py-2 rounded-lg">Cancel</button>}
                </div>
              </form>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4">All Posts ({data.blogPosts.length})</h3>
              <div className="space-y-3">
                {data.blogPosts.map(post => (
                  <div key={post.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold">{post.title}</h4>
                        <p className="text-sm text-gray-500">{post.category} | {post.date} | By {post.author}</p>
                        <p className="text-sm text-gray-600 mt-1">{post.excerpt.substring(0, 100)}</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditBlog(post); setBlogForm(post); }} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
                        <button onClick={() => { if(window.confirm('Delete?')) deleteBlogPost(post.id); }} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Testimonials Tab */}
        {activeTab === 'testimonials' && (
          <div>
            <div className="bg-white rounded-xl p-6 shadow-md mb-6">
              <h3 className="text-xl font-bold mb-4">{editTestimonial ? 'Edit Testimonial' : 'Add Testimonial'}</h3>
              <form onSubmit={handleTestimonialSubmit} className="space-y-4">
                <input type="text" placeholder="Customer Name" value={testimonialForm.name} onChange={(e) => setTestimonialForm({ ...testimonialForm, name: e.target.value })} required className="w-full px-3 py-2 border rounded-lg" />
                <input type="text" placeholder="Role (e.g., Eco Shopper)" value={testimonialForm.role} onChange={(e) => setTestimonialForm({ ...testimonialForm, role: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
                <input type="url" placeholder="Image URL" value={testimonialForm.image} onChange={(e) => setTestimonialForm({ ...testimonialForm, image: e.target.value })} className="w-full px-3 py-2 border rounded-lg" />
                <select value={testimonialForm.rating} onChange={(e) => setTestimonialForm({ ...testimonialForm, rating: parseInt(e.target.value) })} className="w-full px-3 py-2 border rounded-lg">
                  <option value="5">⭐⭐⭐⭐⭐ 5 Stars</option>
                  <option value="4">⭐⭐⭐⭐ 4 Stars</option>
                  <option value="3">⭐⭐⭐ 3 Stars</option>
                </select>
                <textarea placeholder="Testimonial Content" value={testimonialForm.content} onChange={(e) => setTestimonialForm({ ...testimonialForm, content: e.target.value })} required rows="3" className="w-full px-3 py-2 border rounded-lg" />
                <div className="flex gap-3">
                  <button type="submit" className="bg-jute-primary text-white px-4 py-2 rounded-lg">{editTestimonial ? 'Update' : 'Add'} Testimonial</button>
                  {editTestimonial && <button type="button" onClick={() => { setEditTestimonial(null); setTestimonialForm({ name: '', role: '', content: '', rating: 5, image: '' }); }} className="bg-gray-500 text-white px-4 py-2 rounded-lg">Cancel</button>}
                </div>
              </form>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <h3 className="text-xl font-bold mb-4">All Testimonials ({data.testimonials.length})</h3>
              <div className="space-y-3">
                {data.testimonials.map(t => (
                  <div key={t.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          {t.image && <img src={t.image} className="w-8 h-8 rounded-full" alt={t.name} />}
                          <div>
                            <h4 className="font-bold">{t.name}</h4>
                            <p className="text-sm text-gray-500">{t.role}</p>
                          </div>
                        </div>
                        <div className="flex mt-1">{[...Array(t.rating)].map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
                        <p className="text-sm text-gray-600 mt-1">"{t.content.substring(0, 100)}"</p>
                      </div>
                      <div className="flex gap-2">
                        <button onClick={() => { setEditTestimonial(t); setTestimonialForm(t); }} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
                        <button onClick={() => { if(window.confirm('Delete?')) deleteTestimonial(t.id); }} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Stats Tab */}
        {activeTab === 'stats' && (
          <div className="bg-white rounded-xl p-6 shadow-md">
            <h2 className="text-2xl font-bold text-jute-olive mb-6">Statistics</h2>
            <form onSubmit={handleStatsSubmit} className="space-y-4">
              {stats.map((stat, index) => (
                <div key={index} className="grid grid-cols-2 gap-4">
                  <input type="text" value={stat.value} onChange={(e) => { const newStats = [...stats]; newStats[index].value = e.target.value; setStats(newStats); }} className="px-3 py-2 border rounded-lg" placeholder="Value" />
                  <input type="text" value={stat.label} onChange={(e) => { const newStats = [...stats]; newStats[index].label = e.target.value; setStats(newStats); }} className="px-3 py-2 border rounded-lg" placeholder="Label" />
                </div>
              ))}
              <button type="submit" className="bg-jute-primary text-white px-6 py-2 rounded-lg font-semibold">Save Stats</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;