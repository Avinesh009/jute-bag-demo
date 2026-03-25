// ============================================
// IMAGE CONFIGURATION FILE
// ============================================
// Website owner can easily change all images here
// Just replace the URLs with your own images

export const siteImages = {
  // Hero Section Background
  hero: {
    background: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
    alt: 'Eco-friendly jute bags collection'
  },
  
  // Product Gallery Images (Display Only - No Cart)
  products: [
    {
      id: 1,
      name: 'Classic Jute Tote',
      image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Classic jute tote bag for shopping',
      description: 'Everyday shopping bag with reinforced handles'
    },
    {
      id: 2,
      name: 'Handwoven Market Bag',
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Handwoven jute market bag',
      description: 'Spacious design perfect for farmers market'
    },
    {
      id: 3,
      name: 'Premium Jute Backpack',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Stylish jute backpack',
      description: 'Stylish backpack with leather accents'
    },
    {
      id: 4,
      name: 'Jute Lunch Bag',
      image: 'https://images.unsplash.com/photo-1606761568499-6d2451b23c66?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Eco-friendly jute lunch bag',
      description: 'Eco-friendly lunch carrier with insulation'
    },
    {
      id: 5,
      name: 'Custom Logo Jute Bag',
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Customizable jute bag for branding',
      description: 'Perfect for corporate gifting and branding'
    },
    {
      id: 6,
      name: 'Jute Wine Carrier',
      image: 'https://images.unsplash.com/photo-1600861195091-690c92f1d2cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Jute wine bottle carrier',
      description: 'Elegant carrier for 2 bottles'
    }
  ],
  
  // Artisan Images
  artisans: [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Artisan weaving jute bag',
      description: 'Our master weavers at work'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1533122250115-6bb28e9a48c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Traditional jute weaving process',
      description: 'Traditional craftsmanship'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1559563458-527698bf5295?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Jute workshop',
      description: 'Our sustainable workshop'
    }
  ],
  
  // Blog Images
  blogImages: [
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1597481499750-3e6b14537f68?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Sustainable fashion with jute'
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Artisan crafting jute bags'
    },
    {
      id: 3,
      image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Styling jute tote bag'
    }
  ],
  
  // Testimonial User Images
  testimonials: [
    {
      id: 1,
      image: 'https://randomuser.me/api/portraits/women/1.jpg',
      alt: 'Sarah Johnson'
    },
    {
      id: 2,
      image: 'https://randomuser.me/api/portraits/men/2.jpg',
      alt: 'Michael Chen'
    },
    {
      id: 3,
      image: 'https://randomuser.me/api/portraits/women/3.jpg',
      alt: 'Emma Rodriguez'
    }
  ]
};

// Instructions for website owner:
// 1. Replace any image URL with your own image URLs
// 2. You can use local images by putting them in public/images/ folder
//    and using paths like: '/images/your-image.jpg'
// 3. For better performance, use compressed images (under 500KB)
// 4. Recommended image size: 800x800px for products, 1920x1080px for hero