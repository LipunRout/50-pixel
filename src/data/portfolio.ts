// 50Pixel Portfolio Data
// Centralized image data for the gallery and portfolio sections

export interface PortfolioImage {
  id: string;
  src: string;
  alt: string;
  category: string;
  title?: string;
  description?: string;
  width?: number;
  height?: number;
}

export interface PortfolioCategory {
  id: string;
  label: string;
  description: string;
  image: string;
  count: number;
  href: string;
}

// Selected work images for the 3D gallery (exactly 10 images)
export const selectedWorkImages: PortfolioImage[] = [
  {
    id: 'sw-01',
    src: 'https://cdn.21st.dev/assets/mirror/95/952b3b857ff14e4f91503879a7230d742e860ae4516f9dde3a505a4463c042e0.jpg',
    alt: 'Portrait of a woman in dramatic lighting with red accents',
    category: 'Portrait',
    title: 'Crimson Gaze',
    description: 'Studio portrait exploring color and emotion',
    width: 2400,
    height: 3600,
  },
  {
    id: 'sw-02',
    src: 'https://cdn.21st.dev/assets/mirror/c6/c63e65818b6a3bae9a3fcc70204478ae64ba8a784ee3ece30b63240938225655.jpg',
    alt: 'Fashion editorial shot with cyan and red lighting',
    category: 'Fashion',
    title: 'Neon Dreams',
    description: 'Editorial fashion with cinematic lighting',
    width: 3600,
    height: 2400,
  },
  {
    id: 'sw-03',
    src: 'https://cdn.21st.dev/assets/mirror/4b/4be49c7d2040e5588b22ac82a449e25f08f89bb69c6b528569cbea7fd963e3aa.jpg',
    alt: 'Commercial product photography with metallic surfaces',
    category: 'Commercial',
    title: 'Chrome Essence',
    description: 'Product photography highlighting materiality',
    width: 3000,
    height: 3000,
  },
  {
    id: 'sw-04',
    src: 'https://cdn.21st.dev/assets/mirror/eb/eb0ac0a8a2919d834c932802d63bd08e36503205928695a7261b3a2ad0ed4f9c.jpg',
    alt: 'Event photography capturing candid moment',
    category: 'Events',
    title: 'Fleeting Moment',
    description: 'Documentary style event capture',
    width: 4000,
    height: 2667,
  },
  {
    id: 'sw-05',
    src: 'https://cdn.21st.dev/assets/mirror/04/04281bdf07c83cc8477dedc5ada4f72964818de0bd06fa916a755df6f1054f68.jpg',
    alt: 'Portrait with dramatic shadow play',
    category: 'Portrait',
    title: 'Shadow Dance',
    description: 'Fine art portrait exploring light and form',
    width: 2400,
    height: 3600,
  },
  {
    id: 'sw-06',
    src: 'https://cdn.21st.dev/assets/mirror/5b/5bf1392386e3926240352cf21edc626753e268be3530ea563de58db86dbf7cc8.jpg',
    alt: 'Fashion runway moment with motion blur',
    category: 'Fashion',
    title: 'Velocity',
    description: 'Runway capture with intentional motion',
    width: 3600,
    height: 2400,
  },
  {
    id: 'sw-07',
    src: 'https://cdn.21st.dev/assets/mirror/b9/b9bfe17ba11762604a7fadbf169fbf6b1021e62ee7ec4f6fa7ed9427017af908.jpg',
    alt: 'Architectural commercial photography',
    category: 'Commercial',
    title: 'Structural Light',
    description: 'Architectural photography for commercial client',
    width: 3000,
    height: 4000,
  },
  {
    id: 'sw-08',
    src: 'https://cdn.21st.dev/assets/mirror/51/51388b25912624d4b0d1cc8a87165e862f8fd32899da728c0ed6dce22fb7808c.jpg',
    alt: 'Lifestyle event candid photography',
    category: 'Events',
    title: 'Connection',
    description: 'Authentic moments from lifestyle event',
    width: 4000,
    height: 2667,
  },
  {
    id: 'sw-09',
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=2400&h=3600&fit=crop',
    alt: 'Editorial portrait with minimal composition',
    category: 'Portrait',
    title: 'Minimal Soul',
    description: 'Editorial portrait in natural light',
    width: 2400,
    height: 3600,
  },
  {
    id: 'sw-10',
    src: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=3600&h=2400&fit=crop',
    alt: 'Fashion detail shot with texture focus',
    category: 'Fashion',
    title: 'Texture Study',
    description: 'Detail fashion photography',
    width: 3600,
    height: 2400,
  },
];

// Categories for the portfolio section
export const portfolioCategories: PortfolioCategory[] = [
  {
    id: 'portrait',
    label: 'Portrait Photography',
    description: 'Intimate portraits that reveal character and emotion through considered lighting and composition.',
    image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&h=1200&fit=crop',
    count: 24,
    href: '/portfolio?category=portrait',
  },
  {
    id: 'fashion',
    label: 'Fashion & Editorial',
    description: 'High-end fashion editorials and commercial campaigns with cinematic visual storytelling.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1200&h=800&fit=crop',
    count: 18,
    href: '/portfolio?category=fashion',
  },
  {
    id: 'commercial',
    label: 'Commercial Photography',
    description: 'Product, architectural, and brand photography for discerning commercial clients.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop',
    count: 15,
    href: '/portfolio?category=commercial',
  },
  {
    id: 'events',
    label: 'Events & Lifestyle',
    description: 'Authentic documentary coverage of events, celebrations, and lifestyle moments.',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200&h=800&fit=crop',
    count: 32,
    href: '/portfolio?category=events',
  },
];

// Full portfolio images (for portfolio page)
export const allPortfolioImages: PortfolioImage[] = [
  ...selectedWorkImages,
  // Additional images would be added here for the full portfolio page
];

// Helper functions
export function getImagesByCategory(categoryId: string): PortfolioImage[] {
  return allPortfolioImages.filter((img) => img.category.toLowerCase() === categoryId);
}

export function getSelectedWorkImages(): PortfolioImage[] {
  return selectedWorkImages;
}

export function getCategories(): PortfolioCategory[] {
  return portfolioCategories;
}