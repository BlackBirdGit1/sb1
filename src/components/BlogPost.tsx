import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag, Clock, Home as HomeIcon, Sparkles, X, CheckCircle, Camera, BookOpen, Building2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { trackBlogView } from '../utils/analytics';

interface BlogPostData {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  featured_image_url: string | null;
  author: string;
  category: string | null;
  tags: string[];
  published_at: string;
  meta_description: string | null;
  view_count: number;
}

interface BlogPostProps {
  onBack: () => void;
  onHomeClick?: () => void;
  onCaseStudiesClick?: () => void;
  onCommercialClick?: () => void;
  onEstimateClick?: () => void;
}

export default function BlogPost({ onBack, onHomeClick, onCaseStudiesClick, onCommercialClick, onEstimateClick }: BlogPostProps) {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPostData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [showEstimateForm, setShowEstimateForm] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (slug) {
      fetchPost();
    }
  }, [slug]);

  const fetchPost = async () => {
    if (!slug) return;

    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .eq('status', 'published')
        .lte('published_at', new Date().toISOString())
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setPost(data);
        await incrementViewCount(data.id);
        trackBlogView(data.title, data.slug);
      } else {
        setError(true);
      }
    } catch (error) {
      console.error('Error fetching post:', error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const incrementViewCount = async (postId: string) => {
    try {
      await supabase.rpc('increment_post_views', { post_id: postId });
    } catch (error) {
      console.error('Error incrementing view count:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const estimateReadTime = (content: string) => {
    const wordsPerMinute = 200;
    const wordCount = content.split(/\s+/).length;
    const minutes = Math.ceil(wordCount / wordsPerMinute);
    return minutes;
  };

  const handleEstimateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitting(true);

    try {
      const { error } = await supabase
        .from('quote_requests')
        .insert([
          {
            full_name: formData.fullName,
            email: formData.email,
          }
        ]);

      if (error) throw error;

      // Immediate redirect to services page
      window.location.replace('https://services.leafleeclean.com');
    } catch (error: any) {
      console.error('Error submitting estimate request:', error);
      setFormError('Failed to submit request. Please try again.');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading post...</p>
        </div>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <div className="text-center max-w-md px-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Post Not Found</h2>
          <p className="text-gray-600 mb-8">Sorry, we couldn't find the blog post you're looking for.</p>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl hover:bg-emerald-700 transition-colors font-semibold"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <nav className="fixed left-0 right-0 top-0 bg-white/98 backdrop-blur-md z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex items-center justify-between h-24">
          <div className="flex items-center overflow-visible">
            <img
              src="/green minimalist leaf shovel logo.png"
              alt="Leaflee Clean Logo"
              className="h-48 w-auto cursor-pointer"
              onClick={onHomeClick}
            />
          </div>
          <div className="flex items-center gap-6">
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
            {onCommercialClick && (
              <button
                onClick={onCommercialClick}
                className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
              >
                <Building2 className="w-5 h-5" />
                Commercial
              </button>
            )}
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Blog
            </button>
            {onEstimateClick && (
              <button
                onClick={onEstimateClick}
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 duration-200"
              >
                Get My Free Estimate
              </button>
            )}
          </div>
        </div>
      </nav>
      <div className="max-w-4xl mx-auto px-6 md:px-12 py-24 pt-40">

        <article className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100">
          {post.featured_image_url && (
            <div className="h-96 overflow-hidden bg-gray-100 relative">
              <img
                src={post.featured_image_url}
                alt={post.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = '<div class="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center"><svg class="w-24 h-24 text-emerald-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg></div>';
                  }
                }}
                loading="eager"
              />
            </div>
          )}

          <div className="p-8 md:p-12">
            {post.category && (
              <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
                {post.category}
              </span>
            )}

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-600 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-emerald-600" />
                <span className="font-medium">{post.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-emerald-600" />
                <span>{formatDate(post.published_at)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-emerald-600" />
                <span>{estimateReadTime(post.content)} min read</span>
              </div>
            </div>

            <div
              className="prose prose-lg prose-emerald max-w-none mb-8"
              style={{
                lineHeight: '1.8',
              }}
            >
              <div
                dangerouslySetInnerHTML={{ __html: post.content }}
                className="text-gray-700 leading-relaxed whitespace-pre-wrap"
              />
            </div>

            {post.tags && post.tags.length > 0 && (
              <div className="pt-8 border-t border-gray-200">
                <div className="flex items-center gap-3 flex-wrap">
                  <Tag className="w-5 h-5 text-emerald-600" />
                  <span className="font-semibold text-gray-700">Tags:</span>
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </article>

        <div className="mt-12 bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-12 text-center shadow-2xl">
          <Sparkles className="w-16 h-16 text-emerald-200 mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready for a Spotless Home?
          </h2>
          <p className="text-emerald-50 text-lg mb-8 max-w-2xl mx-auto">
            Get a free, no-obligation estimate for professional cleaning services. We'll show you what real clean looks like.
          </p>
          <button
            onClick={() => setShowEstimateForm(true)}
            className="inline-flex items-center gap-3 bg-white text-emerald-700 px-10 py-5 rounded-xl hover:bg-emerald-50 transition-all font-bold text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            <Sparkles className="w-6 h-6" />
            Get My Free Estimate
          </button>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to All Posts
          </button>
        </div>
      </div>

      {showEstimateForm && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl relative">
            <button
              onClick={() => {
                setShowEstimateForm(false);
                setFormError(null);
                setFormData({ fullName: '', email: '' });
              }}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {submitted ? (
              <div className="text-center py-8">
                <CheckCircle className="w-20 h-20 text-emerald-600 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Thank You!</h3>
                <p className="text-gray-600">
                  We'll get back to you soon with your free estimate.
                </p>
              </div>
            ) : (
              <>
                <div className="text-center mb-8">
                  <Sparkles className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Get My Free Estimate</h3>
                  <p className="text-gray-600">
                    Tell us how to reach you and we'll provide a personalized quote.
                  </p>
                </div>

                <form onSubmit={handleEstimateSubmit} className="space-y-5">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  {formError && (
                    <div className="bg-red-50 border-2 border-red-200 rounded-xl p-3 text-red-700 text-sm">
                      {formError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full bg-emerald-600 text-white py-4 rounded-xl hover:bg-emerald-700 transition-all font-bold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? 'Submitting...' : 'Request Free Estimate'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
