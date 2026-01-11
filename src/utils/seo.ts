/**
 * SEO Utility for Dynamic Meta Tag Management
 * Leaflee Clean - Technical SEO Infrastructure
 */

export interface SEOConfig {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: string;
  noindex?: boolean;
  keywords?: string;
}

/**
 * Updates page-specific SEO meta tags dynamically
 * @param config SEO configuration object
 */
export const updatePageSEO = (config: SEOConfig): void => {
  // Update document title
  document.title = config.title;

  // Update meta description
  updateMetaTag('name', 'description', config.description);

  // Update Open Graph tags
  updateMetaTag('property', 'og:title', config.title);
  updateMetaTag('property', 'og:description', config.description);
  updateMetaTag('property', 'og:type', config.ogType || 'website');

  // Update Twitter Card tags
  updateMetaTag('property', 'twitter:title', config.title);
  updateMetaTag('property', 'twitter:description', config.description);

  // Update keywords if provided
  if (config.keywords) {
    updateMetaTag('name', 'keywords', config.keywords);
  }

  // Update canonical URL
  if (config.canonical) {
    updateCanonicalLink(config.canonical);
  }

  // Update OG image
  if (config.ogImage) {
    updateMetaTag('property', 'og:image', config.ogImage);
    updateMetaTag('property', 'twitter:image', config.ogImage);
    updateMetaTag('property', 'og:url', config.canonical || window.location.href);
    updateMetaTag('property', 'twitter:url', config.canonical || window.location.href);
  }

  // Update robots meta tag
  const robotsContent = config.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  updateMetaTag('name', 'robots', robotsContent);
  updateMetaTag('name', 'googlebot', robotsContent);
};

/**
 * Helper function to update or create meta tags
 */
const updateMetaTag = (attribute: string, name: string, content: string): void => {
  let element = document.querySelector(`meta[${attribute}="${name}"]`);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, name);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
};

/**
 * Helper function to update canonical link
 */
const updateCanonicalLink = (href: string): void => {
  let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;

  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }

  canonical.setAttribute('href', href);
};

/**
 * Pre-configured SEO settings for each page
 */
export const SEO_CONFIGS = {
  home: {
    title: 'Leaflee Clean - Professional Eco-Friendly Cleaning Services',
    description: 'Expert eco-friendly cleaning services for homes and offices. Experience spotless results with our professional team using sustainable cleaning solutions. Get your free quote today!',
    canonical: 'https://leafleeclean.com/',
    ogImage: 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    ogType: 'website',
    keywords: 'cleaning services, eco-friendly cleaning, professional cleaning, residential cleaning, commercial cleaning, green cleaning, sustainable cleaning'
  },
  estimate: {
    title: 'Get Your Free Estimate - Leaflee Clean',
    description: 'Request a free cleaning estimate from Leaflee Clean. No obligation, transparent pricing, and personalized service for your home or office. Professional eco-friendly cleaning.',
    canonical: 'https://leafleeclean.com/estimate',
    ogImage: 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    ogType: 'website',
    keywords: 'cleaning estimate, free quote, cleaning pricing, home cleaning cost'
  },
  blog: {
    title: 'Cleaning Tips & Insights Blog - Leaflee Clean',
    description: 'Expert cleaning tips, tricks, and insights to help you maintain a clean and healthy home. Learn from professional cleaners at Leaflee Clean.',
    canonical: 'https://leafleeclean.com/blog',
    ogImage: 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    ogType: 'blog',
    keywords: 'cleaning tips, home cleaning advice, cleaning blog, professional cleaning tips'
  },
  caseStudies: {
    title: 'Our Work - Before & After Gallery - Leaflee Clean',
    description: 'See real transformations from our professional cleaning services. Browse our before and after photos showcasing the quality and results of Leaflee Clean.',
    canonical: 'https://leafleeclean.com/case-studies',
    ogImage: 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    ogType: 'website',
    keywords: 'cleaning before and after, cleaning results, case studies, cleaning portfolio'
  },
  blogPost: (title: string, description: string, slug: string, image?: string) => ({
    title: `${title} - Leaflee Clean Blog`,
    description: description || 'Read this helpful article from Leaflee Clean professional cleaning experts.',
    canonical: `https://leafleeclean.com/blog/${slug}`,
    ogImage: image || 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    ogType: 'article',
    keywords: 'cleaning tips, home care, professional cleaning advice'
  })
};

/**
 * Generate JSON-LD structured data for blog posts
 */
export const generateBlogPostSchema = (post: {
  title: string;
  description: string;
  author: string;
  publishedAt: string;
  image?: string;
  slug: string;
}) => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    image: post.image || 'https://leafleeclean.com/green minimalist leaf shovel logo.png',
    author: {
      '@type': 'Person',
      name: post.author
    },
    publisher: {
      '@type': 'Organization',
      name: 'Leaflee Clean',
      logo: {
        '@type': 'ImageObject',
        url: 'https://leafleeclean.com/green minimalist leaf shovel logo.png'
      }
    },
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://leafleeclean.com/blog/${post.slug}`
    }
  };

  return schema;
};

/**
 * Inject JSON-LD schema into page
 */
export const injectSchema = (schema: object): void => {
  const scriptId = 'dynamic-schema';
  let script = document.getElementById(scriptId);

  if (script) {
    script.remove();
  }

  script = document.createElement('script');
  script.id = scriptId;
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
};

/**
 * Remove injected schema
 */
export const removeSchema = (): void => {
  const script = document.getElementById('dynamic-schema');
  if (script) {
    script.remove();
  }
};
