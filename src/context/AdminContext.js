import React, { createContext, useState, useContext, useEffect } from 'react';

// Initial website data
const initialData = {
  // Site Info
  siteName: 'EcoJute',
  siteTagline: 'Premium Sustainable Jute Bags',
  email: 'hello@ecojute.com',
  phone: '+1 (800) 555-JUTE',
  address: '123 Green Street, Eco District, CA 94105',
  
  // Hero Section
  heroTitle: 'Handcrafted Jute Bags for a Greener Tomorrow',
  heroSubtitle: 'Stylish, durable, and 100% biodegradable — join the plastic-free revolution',
  heroImage: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
  
  // Products
  products: [
    {
      id: 1,
      name: 'Classic Jute Tote',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Everyday shopping bag with reinforced handles'
    },
    {
      id: 2,
      name: 'Handwoven Market Bag',
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Spacious design perfect for farmers market'
    },
    {
      id: 3,
      name: 'Premium Jute Backpack',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      description: 'Stylish backpack with leather accents'
    }
  ],
  
  // Blog Posts
  blogPosts: [
    {
      id: 1,
      title: 'Why Jute is the Future of Sustainable Fashion',
      slug: 'why-jute-future-sustainable-fashion',
      excerpt: 'Jute fiber uses 80% less water than cotton and requires no synthetic fertilizers.',
      content: '<p>Jute is an amazing sustainable material...</p>',
      author: 'Dr. Sarah Green',
      date: 'March 15, 2025',
      image: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'Sustainability'
    }
  ],
  
  // Testimonials
  testimonials: [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Eco-conscious Shopper',
      content: 'Absolutely love my EcoJute tote! It\'s sturdy, stylish, and eco-friendly.',
      rating: 5,
      image: 'https://randomuser.me/api/portraits/women/1.jpg'
    }
  ],
  
  // Stats
  stats: [
    { value: '12,000+', label: 'Happy Customers' },
    { value: '98%', label: '5-Star Reviews' },
    { value: '50,000+', label: 'Plastic Bags Avoided' }
  ]
};

const AdminContext = createContext();

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within AdminProvider');
  }
  return context;
};

export const AdminProvider = ({ children }) => {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('ecojute_data');
    return saved ? JSON.parse(saved) : initialData;
  });
  
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('ecojute_admin') === 'true';
  });

  useEffect(() => {
    localStorage.setItem('ecojute_data', JSON.stringify(data));
  }, [data]);

  const login = (password) => {
    if (password === 'admin123') {
      setIsAdmin(true);
      localStorage.setItem('ecojute_admin', 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('ecojute_admin');
  };

  // Simple update functions
  const updateSiteInfo = (info) => {
    setData({ ...data, ...info });
  };

  const addProduct = (product) => {
    setData({
      ...data,
      products: [...data.products, { ...product, id: Date.now() }]
    });
  };

  const updateProduct = (id, updatedProduct) => {
    setData({
      ...data,
      products: data.products.map(p => p.id === id ? { ...p, ...updatedProduct } : p)
    });
  };

  const deleteProduct = (id) => {
    setData({
      ...data,
      products: data.products.filter(p => p.id !== id)
    });
  };

  const addBlogPost = (post) => {
    const slug = post.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    setData({
      ...data,
      blogPosts: [...data.blogPosts, { ...post, id: Date.now(), slug }]
    });
  };

  const updateBlogPost = (id, updatedPost) => {
    setData({
      ...data,
      blogPosts: data.blogPosts.map(p => p.id === id ? { ...p, ...updatedPost } : p)
    });
  };

  const deleteBlogPost = (id) => {
    setData({
      ...data,
      blogPosts: data.blogPosts.filter(p => p.id !== id)
    });
  };

  const addTestimonial = (testimonial) => {
    setData({
      ...data,
      testimonials: [...data.testimonials, { ...testimonial, id: Date.now() }]
    });
  };

  const updateTestimonial = (id, updatedTestimonial) => {
    setData({
      ...data,
      testimonials: data.testimonials.map(t => t.id === id ? { ...t, ...updatedTestimonial } : t)
    });
  };

  const deleteTestimonial = (id) => {
    setData({
      ...data,
      testimonials: data.testimonials.filter(t => t.id !== id)
    });
  };

  const updateStats = (stats) => {
    setData({ ...data, stats });
  };

  return (
    <AdminContext.Provider value={{
      data,
      isAdmin,
      login,
      logout,
      updateSiteInfo,
      addProduct,
      updateProduct,
      deleteProduct,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      updateStats
    }}>
      {children}
    </AdminContext.Provider>
  );
};