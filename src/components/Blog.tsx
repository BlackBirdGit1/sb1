import { useState, useEffect } from 'react';
import { Calendar, Clock, Tag, ArrowRight, Search, Home as HomeIcon, Camera, BookOpen, Menu, X, Sparkles, Building2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  featured_image_url: string | null;
  author: string;
  category: string | null;
  tags: string[];
  published_at: string;
  view_count: number;
}

interface BlogProps {
  onPostClick: (slug: string) => void;
  onAdminClick: () => void;
  onHomeClick?: () => void;
  onCaseStudiesClick?: () => void;
  onCommercialClick?: () => void;
  onEstimateClick?: () => void;
}

export default function Blog({ onPostClick, onAdminClick, onHomeClick, onCaseStudiesClick, onCommercialClick, onEstimateClick }: BlogProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  const fetchPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .lte('published_at', new Date().toISOString())
        .order('published_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error fetching posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('category')
        .eq('status', 'published')
        .not('category', 'is', null);

      if (error) throw error;
      const uniqueCategories = [...new Set(data?.map(p => p.category).filter(Boolean))] as string[];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  const filteredPosts = posts.filter(post => {
    const matchesSearch = searchQuery === '' ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = !selectedCategory || post.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <nav className="fixed left-0 right-0 top-0 bg-white/98 backdrop-blur-md z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-3 sm:py-4 flex items-center justify-between h-20 sm:h-24">
          <div className="flex items-center overflow-visible">
            <img
              src="/green minimalist leaf shovel logo.png"
              alt="Leaflee Clean Logo"
              className="h-32 sm:h-40 md:h-48 w-auto cursor-pointer"
              onClick={onHomeClick}
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={onHomeClick}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <HomeIcon className="w-5 h-5" />
              Home
            </button>
            {onCaseStudiesClick && (
              <button
                onClick={onCaseStudiesClick}
                className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
              >
                <Camera className="w-5 h-5" />
                Our Work
              </button>
            )}
            <button
              className="flex items-center gap-2 text-emerald-600 font-semibold"
            >
              <BookOpen className="w-5 h-5" />
              Blog
            </button>
            {onCommercialClick && (
              <button
                onClick={onCommercialClick}
                className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
              >
                <Building2 className="w-5 h-5" />
                Commercial
              </button>
            )}
            {onEstimateClick && (
              <button
                onClick={onEstimateClick}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 duration-200"
              >
                Get My Free Estimate
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-emerald-600 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-1">
              <button
                onClick={() => {
                  onHomeClick?.();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <HomeIcon className="w-5 h-5" />
                Home
              </button>
              {onCaseStudiesClick && (
                <button
                  onClick={() => {
                    onCaseStudiesClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
                >
                  <Camera className="w-5 h-5" />
                  Our Work
                </button>
              )}
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-emerald-600 bg-emerald-50 rounded-lg font-semibold"
              >
                <BookOpen className="w-5 h-5" />
                Blog
              </button>
              {onCommercialClick && (
                <button
                  onClick={() => {
                    onCommercialClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
                >
                  <Building2 className="w-5 h-5" />
                  Commercial
                </button>
              )}
              {onEstimateClick && (
                <button
                  onClick={() => {
                    onEstimateClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold shadow-lg hover:from-emerald-600 hover:to-emerald-700 transition-all"
                >
                  <Sparkles className="w-5 h-5" />
                  Get My Free Estimate
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-24 pt-40">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            The Leaflee <span className="text-emerald-600">Blog</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tips, tricks, and insights to help you maintain a clean and healthy home
          </p>
        </div>

        <div className="mb-12 space-y-6">
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none text-gray-900 bg-white shadow-sm"
            />
          </div>

          {categories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setSelectedCategory(null)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === null
                    ? 'bg-emerald-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-emerald-500'
                }`}
              >
                All Posts
              </button>
              {categories.map(category => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all ${
                    selectedCategory === category
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-emerald-500'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">Loading posts...</p>
          </div>
        ) : filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              {searchQuery || selectedCategory ? 'No posts found matching your search.' : 'No blog posts yet. Check back soon!'}
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map(post => (
              <article
                key={post.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group cursor-pointer"
                onClick={() => onPostClick(post.slug)}
              >
                {post.featured_image_url ? (
                  <div className="h-48 overflow-hidden bg-gray-100">
                    <img
                      src={post.featured_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.className = 'h-48 bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center';
                          parent.innerHTML = '<svg class="w-16 h-16 text-emerald-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                        }
                      }}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
                    <Tag className="w-16 h-16 text-emerald-600" />
                  </div>
                )}

                <div className="p-6">
                  {post.category && (
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-3">
                      {post.category}
                    </span>
                  )}

                  <h2 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition-colors line-clamp-2">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{formatDate(post.published_at)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-emerald-600 font-semibold group-hover:gap-3 transition-all">
                      <span>Read more</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <footer className="bg-gray-900 py-12 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center space-y-4">
            <img
              src="/green minimalist leaf shovel logo copy.png"
              alt="Leaflee Clean"
              className="h-32 w-auto"
            />
            <div className="text-center space-y-2">
              <p className="text-gray-400 text-sm">
                © 2025 Leaflee Cleaning. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs">Privacy Policy</p>
            </div>
            <button
              onClick={onAdminClick}
              className="text-xs text-gray-600 hover:text-gray-500 transition-colors"
            >
              Admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
