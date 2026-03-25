// ============================================
// WEBSITE CONTENT - EDIT THIS FILE ONLY!
// ============================================
// After hosting, owner can edit this file and redeploy
// Or use the Admin Panel below for instant editing

export const websiteContent = {
  // ========== COMPANY INFO ==========
  company: {
    name: 'EcoJute',
    tagline: 'Sustainable Jute Bags',
    email: 'hello@ecojute.com',
    phone: '+1 (800) 555-JUTE',
    address: '123 Green Street, Eco District, CA 94105',
    facebook: 'https://facebook.com/ecojute',
    instagram: 'https://instagram.com/ecojute',
    twitter: 'https://twitter.com/ecojute',
    pinterest: 'https://pinterest.com/ecojute',
  },

  // ========== HOME PAGE ==========
  home: {
    hero: {
      heading: 'Handcrafted Jute Bags for a Greener Tomorrow',
      subheading: 'Stylish, durable, and 100% biodegradable — join the plastic-free revolution with EcoJute premium collection.',
      buttonText: 'Contact for Orders',
      buttonLink: '/contact',
      backgroundImage: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    },
    featuresTitle: 'Why Choose EcoJute?',
    featuresSubtitle: 'Experience the perfect blend of sustainability, style, and durability',
    features: [
      { icon: '🧵', title: 'Handmade Craftsmanship', description: 'Skilled artisans with generations of jute weaving knowledge.' },
      { icon: '♻️', title: '100% Biodegradable', description: 'Decomposes naturally, leaving zero microplastics.' },
      { icon: '🌱', title: 'Carbon Negative', description: 'Absorbs CO₂ and enriches soil.' },
      { icon: '💪', title: 'Ultra Durable', description: 'Reinforced stitching, heavy-duty handles.' },
      { icon: '🎨', title: 'Customizable', description: 'Personalized prints for brands & events.' },
      { icon: '⭐', title: 'Customer Love', description: '12,000+ happy customers worldwide.' },
    ],
    howItWorks: {
      title: '🌿 How It Works',
      subtitle: 'Simple steps to get your sustainable jute bags',
      steps: [
        { icon: '📧', title: '1. Contact Us', description: 'Send us your requirements via email or contact form' },
        { icon: '🎨', title: '2. Get a Quote', description: "We'll provide pricing and customization options" },
        { icon: '🚚', title: '3. Receive Order', description: 'Get your premium jute bags delivered' },
      ]
    },
    cta: {
      title: 'Ready to Go Green?',
      subtitle: 'Contact us today to place your order or request a custom design',
      buttonText: 'Get in Touch Now →',
      buttonLink: '/contact',
    }
  },

  // ========== PRODUCTS ==========
  products: {
    title: '✨ Our Jute Collection',
    subtitle: 'Discover our beautiful handcrafted jute bags, perfect for every occasion',
    items: [
      {
        id: 1,
        name: 'Classic Jute Tote',
        description: 'Everyday shopping bag with reinforced handles',
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
      {
        id: 2,
        name: 'Handwoven Market Bag',
        description: 'Spacious design perfect for farmers market',
        image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
      {
        id: 3,
        name: 'Premium Jute Backpack',
        description: 'Stylish backpack with leather accents',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
      {
        id: 4,
        name: 'Jute Lunch Bag',
        description: 'Eco-friendly lunch carrier with insulation',
        image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
      {
        id: 5,
        name: 'Custom Logo Jute Bag',
        description: 'Perfect for corporate gifting and branding',
        image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
      {
        id: 6,
        name: 'Jute Wine Carrier',
        description: 'Elegant carrier for 2 bottles',
        image: 'https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        featured: true,
      },
    ],
  },

  // ========== TESTIMONIALS ==========
  testimonials: {
    title: '❤️ What Our Customers Say',
    subtitle: 'Join thousands of happy customers making eco-conscious choices',
    items: [
      {
        id: 1,
        name: 'Sarah Johnson',
        role: 'Eco-conscious Shopper',
        content: 'Absolutely love my EcoJute tote! It\'s sturdy, stylish, and I feel good knowing I\'m reducing plastic waste.',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/women/1.jpg',
      },
      {
        id: 2,
        name: 'Michael Chen',
        role: 'Business Owner',
        content: 'We ordered custom jute bags for our company and the quality exceeded expectations. Great customer service!',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/men/2.jpg',
      },
      {
        id: 3,
        name: 'Emma Rodriguez',
        role: 'Environmental Activist',
        content: 'Finally found durable, beautiful bags that align with my values. Highly recommend EcoJute to everyone!',
        rating: 5,
        image: 'https://randomuser.me/api/portraits/women/3.jpg',
      },
    ],
  },

  // ========== ABOUT PAGE ==========
  about: {
    title: '🌾 About EcoJute',
    subtitle: 'We are a social enterprise empowering rural artisans while protecting the earth.',
    mission: {
      title: 'Our Mission',
      content: 'To create beautiful, sustainable alternatives to plastic bags while supporting traditional jute weaving communities.',
    },
    vision: {
      title: 'Our Vision',
      content: 'A world where sustainable fashion is accessible to everyone, and traditional craftsmanship thrives.',
    },
    values: [
      { icon: '🤝', title: 'Fair Trade', description: 'Direct support to weaving communities with fair wages.' },
      { icon: '🌍', title: 'Sustainability', description: '100% biodegradable materials and carbon-negative production.' },
      { icon: '✨', title: 'Quality', description: 'Premium craftsmanship with attention to every detail.' },
    ],
    artisanImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  },

  // ========== WHY US PAGE ==========
  whyUs: {
    title: '🌟 Why Choose EcoJute?',
    subtitle: "We're not just making bags — we're making a difference",
    reasons: [
      { icon: '💪', title: 'Ultra Durable', description: 'Reinforced stitching, heavy-duty handles that last for years.' },
      { icon: '🎨', title: 'Customizable', description: 'Personalized prints for brands, events, and special occasions.' },
      { icon: '🚚', title: 'Free Shipping', description: 'On orders above $49 with worldwide delivery.' },
      { icon: '🤝', title: 'Fair Trade', description: 'Direct support to weaving communities with fair wages.' },
      { icon: '⭐', title: 'Customer Love', description: '12,000+ happy customers with 98% 5-star reviews.' },
      { icon: '🌿', title: 'Eco-Certified', description: 'Certified organic and plastic-free materials.' },
    ],
    stats: {
      customers: '12,000+',
      reviews: '98%',
      plasticSaved: '50,000+',
    },
  },

  // ========== BLOG PAGE ==========
  blog: {
    title: '📝 Our Journal',
    subtitle: 'Stories, tips, and insights about sustainable living and jute craftsmanship',
    posts: [
      {
        id: 1,
        icon: '🌍',
        title: 'Why Jute is the Future of Sustainable Fashion',
        excerpt: 'Jute fiber uses 80% less water than cotton and requires no synthetic fertilizers.',
        date: 'March 15, 2025',
        readTime: '5 min read',
        image: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 2,
        icon: '🏭',
        title: 'How We Empower 200+ Artisans in West Bengal',
        excerpt: 'Our production model ensures fair wages, skill training, and safe working conditions.',
        date: 'March 8, 2025',
        readTime: '4 min read',
        image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      },
      {
        id: 3,
        icon: '♻️',
        title: '5 Ways to Style Your Jute Tote Bag',
        excerpt: 'From farmers market to office chic — versatile looks with eco-friendly jute.',
        date: 'March 1, 2025',
        readTime: '3 min read',
        image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      },
    ],
  },

  // ========== CONTACT PAGE ==========
  contact: {
    title: '📬 Get In Touch',
    subtitle: 'Have questions or bulk orders? We\'d love to hear from you. Send us a message and we\'ll reply within 24h.',
    formLabels: {
      name: 'Full Name *',
      email: 'Email Address *',
      phone: 'Phone Number',
      message: 'Your Message *',
      submit: '✉️ Send Message',
    },
    businessHours: {
      title: 'Business Hours',
      mondayFriday: '9:00 AM - 6:00 PM',
      saturday: '10:00 AM - 4:00 PM',
      sunday: 'Closed',
    },
  },

  // ========== FOOTER ==========
  footer: {
    copyright: '© 2025 EcoJute — Sustainable Jute Bags. Plastic-free & earth-friendly. 🌎',
    tagline: 'Premium sustainable jute bags for a greener tomorrow.',
    socialLinks: {
      instagram: 'https://instagram.com/ecojute',
      facebook: 'https://facebook.com/ecojute',
      pinterest: 'https://pinterest.com/ecojute',
    },
    hashtag: '#GoJute #EcoFriendlyLiving',
  },

  // ========== SEO ==========
  seo: {
    defaultTitle: 'EcoJute | Premium Sustainable Jute Bags',
    defaultDescription: 'Premium handcrafted jute bags - stylish, durable, and 100% biodegradable. Join the plastic-free revolution.',
    keywords: 'jute bags, eco-friendly bags, sustainable tote, custom jute bags, biodegradable bags',
  },
};