import { useState, useEffect } from 'react';
import { ArrowLeft, Home as HomeIcon, Image as ImageIcon, Sparkles, BookOpen, Camera, Menu, X, Building2 } from 'lucide-react';
import { supabase } from '../lib/supabase';

interface CaseStudy {
  id: string;
  title: string;
  description: string;
  before_image_url: string;
  after_image_url: string;
  service_type: string;
  location: string | null;
  display_order: number;
}

interface CaseStudiesProps {
  onHomeClick: () => void;
  onAdminClick?: () => void;
  onBlogClick?: () => void;
  onCommercialClick?: () => void;
  onEstimateClick?: () => void;
}

export default function CaseStudies({ onHomeClick, onAdminClick, onBlogClick, onCommercialClick, onEstimateClick }: CaseStudiesProps) {
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudy, setSelectedStudy] = useState<CaseStudy | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    fetchCaseStudies();
  }, []);

  const fetchCaseStudies = async () => {
    try {
      const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .eq('published', true)
        .order('display_order', { ascending: true })
        .order('created_at', { ascending: false });

      if (error) throw error;
      setCaseStudies(data || []);
    } catch (error) {
      console.error('Error fetching case studies:', error);
    } finally {
      setLoading(false);
    }
  };

  const getServiceColor = (serviceType: string) => {
    const colors: Record<string, string> = {
      'Standard': 'bg-emerald-100 text-emerald-700 border-emerald-200',
      'Deep': 'bg-blue-100 text-blue-700 border-blue-200',
      'Move-Out': 'bg-purple-100 text-purple-700 border-purple-200',
      'Custom': 'bg-orange-100 text-orange-700 border-orange-200',
    };
    return colors[serviceType] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">Loading case studies...</p>
        </div>
      </div>
    );
  }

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
            <button
              className="flex items-center gap-2 text-emerald-600 font-semibold"
            >
              <Camera className="w-5 h-5" />
              Our Work
            </button>
            {onBlogClick && (
              <button
                onClick={onBlogClick}
                className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                Blog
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
                  onHomeClick();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <HomeIcon className="w-5 h-5" />
                Home
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-emerald-600 bg-emerald-50 rounded-lg font-semibold"
              >
                <Camera className="w-5 h-5" />
                Our Work
              </button>
              {onBlogClick && (
                <button
                  onClick={() => {
                    onBlogClick();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
                >
                  <BookOpen className="w-5 h-5" />
                  Blog
                </button>
              )}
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-24 pt-40">
        <div className="text-center mb-16">
          <div className="inline-block mb-6 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
            Our Work
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Real Results, <span className="text-emerald-600">Real Transformation</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See the difference professional cleaning makes. These before and after photos show our commitment to excellence in every project.
          </p>
        </div>

        {caseStudies.length === 0 ? (
          <div className="text-center py-20">
            <ImageIcon className="w-20 h-20 text-gray-300 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Case Studies Yet</h3>
            <p className="text-gray-600">Check back soon to see our amazing transformations!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study) => (
              <div
                key={study.id}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer border border-gray-100 group"
                onClick={() => setSelectedStudy(study)}
              >
                <div className="grid grid-cols-2 h-64">
                  <div className="relative overflow-hidden bg-gray-100">
                    <div className="absolute top-3 left-3 bg-gray-900/80 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                      Before
                    </div>
                    <img
                      src={study.before_image_url}
                      alt={`${study.title} - Before`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const existingBadge = parent.querySelector('div');
                          parent.className = 'relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center';
                          parent.innerHTML = (existingBadge ? existingBadge.outerHTML : '') + '<svg class="w-12 h-12 text-gray-400" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                        }
                      }}
                      loading="lazy"
                    />
                  </div>
                  <div className="relative overflow-hidden bg-gray-100">
                    <div className="absolute top-3 right-3 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold z-10">
                      After
                    </div>
                    <img
                      src={study.after_image_url}
                      alt={`${study.title} - After`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const existingBadge = parent.querySelector('div');
                          parent.className = 'relative overflow-hidden bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center';
                          parent.innerHTML = (existingBadge ? existingBadge.outerHTML : '') + '<svg class="w-12 h-12 text-emerald-600" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg>';
                        }
                      }}
                      loading="lazy"
                    />
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getServiceColor(study.service_type)}`}>
                      {study.service_type}
                    </span>
                    {study.location && (
                      <span className="text-xs text-gray-500">{study.location}</span>
                    )}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-emerald-600 transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed line-clamp-2">
                    {study.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-16 text-center bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-8 sm:p-12 text-white">
          <Sparkles className="w-16 h-16 text-emerald-200 mx-auto mb-6" />
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Ready for Your Own Transformation?
          </h2>
          <p className="text-emerald-50 text-base sm:text-lg mb-8 max-w-2xl mx-auto">
            Let us show you what professional cleaning can do for your space. Get started with a free estimate today.
          </p>
          <button
            onClick={onEstimateClick || onHomeClick}
            className="bg-white text-emerald-700 px-8 sm:px-10 py-4 sm:py-5 rounded-xl hover:bg-emerald-50 transition-all font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1"
          >
            Get My Free Estimate
          </button>
        </div>
      </div>

      {selectedStudy && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto" onClick={() => setSelectedStudy(null)}>
          <div className="bg-white rounded-3xl max-w-6xl w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 sm:p-6 md:p-8">
              <div className="flex items-start justify-between mb-6 gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
                    <span className={`px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold border ${getServiceColor(selectedStudy.service_type)}`}>
                      {selectedStudy.service_type}
                    </span>
                    {selectedStudy.location && (
                      <span className="text-sm sm:text-base text-gray-500 truncate">{selectedStudy.location}</span>
                    )}
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 break-words">
                    {selectedStudy.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-base sm:text-lg break-words">
                    {selectedStudy.description}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedStudy(null)}
                  className="text-gray-400 hover:text-gray-600 transition-colors p-2 flex-shrink-0"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-3">
                  <div className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-bold inline-block">
                    Before
                  </div>
                  <div className="w-full rounded-2xl shadow-lg bg-gray-100 overflow-hidden relative min-h-[250px] sm:min-h-[300px] flex items-center justify-center">
                    <img
                      src={selectedStudy.before_image_url}
                      alt={`${selectedStudy.title} - Before`}
                      className="w-full rounded-2xl shadow-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<div class="text-gray-400 text-center"><svg class="w-16 h-16 mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><p class="text-sm">Image not available</p></div>';
                        }
                      }}
                      loading="eager"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-bold inline-block">
                    After
                  </div>
                  <div className="w-full rounded-2xl shadow-lg bg-emerald-50 overflow-hidden relative min-h-[250px] sm:min-h-[300px] flex items-center justify-center">
                    <img
                      src={selectedStudy.after_image_url}
                      alt={`${selectedStudy.title} - After`}
                      className="w-full rounded-2xl shadow-lg"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          parent.innerHTML = '<div class="text-emerald-600 text-center"><svg class="w-16 h-16 mx-auto mb-2" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/></svg><p class="text-sm">Image not available</p></div>';
                        }
                      }}
                      loading="eager"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-900 py-12 px-4 sm:px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col items-center space-y-4">
            <img
              src="/green minimalist leaf shovel logo copy.png"
              alt="Leaflee Clean"
              className="h-24 sm:h-32 w-auto"
            />
            <div className="text-center space-y-2">
              <p className="text-gray-400 text-sm">
                © 2025 Leaflee Cleaning. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs">Privacy Policy</p>
            </div>
            {onAdminClick && (
              <button
                onClick={onAdminClick}
                className="text-xs text-gray-600 hover:text-gray-500 transition-colors"
              >
                Admin
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
