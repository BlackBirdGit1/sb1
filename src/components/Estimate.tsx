import { useState } from 'react';
import { CheckCircle2, Home as HomeIcon, AlertCircle, Loader2, Sparkles, Menu, X, Building2, Camera, BookOpen } from 'lucide-react';
import { submitQuoteRequest } from '../lib/supabase';
import { trackFormSubmission, trackEstimateRequest } from '../utils/analytics';

interface EstimateProps {
  onHomeClick: () => void;
  onCaseStudiesClick?: () => void;
  onCommercialClick?: () => void;
  onBlogClick?: () => void;
}

export default function Estimate({ onHomeClick, onCaseStudiesClick, onCommercialClick, onBlogClick }: EstimateProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const validateForm = () => {
    const errors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    } else if (formData.fullName.trim().length < 2) {
      errors.fullName = 'Full name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const success = await submitQuoteRequest({
        full_name: formData.fullName,
        email: formData.email
      });

      if (success) {
        trackFormSubmission('estimate_form');
        trackEstimateRequest();

        window.location.replace('https://services.leafleeclean.com');
      } else {
        setError('Unable to submit your request. Please try again.');
        setIsSubmitting(false);
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('An unexpected error occurred. Please try again later.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      {/* Navigation */}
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
            <button
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 duration-200"
            >
              Get My Free Estimate
            </button>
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
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 w-full text-left px-4 py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-lg font-semibold shadow-lg hover:from-emerald-600 hover:to-emerald-700 transition-all"
              >
                <Sparkles className="w-5 h-5" />
                Get My Free Estimate
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Estimate Section */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1 sm:mb-2">100%</div>
              <div className="text-emerald-800 text-xs sm:text-sm font-medium">Satisfaction guarantee</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1 sm:mb-2">Fully</div>
              <div className="text-emerald-800 text-xs sm:text-sm font-medium">Insured & bonded</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 text-center border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white">
              <div className="text-2xl sm:text-3xl font-bold text-emerald-700 mb-1 sm:mb-2">Freedom</div>
              <div className="text-emerald-800 text-xs sm:text-sm font-medium">To cancel anytime</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 shadow-2xl">
            <div className="text-center mb-6 sm:mb-8">
              <div className="inline-block mb-4 sm:mb-6 px-4 sm:px-5 py-1.5 sm:py-2 bg-emerald-100 text-emerald-700 rounded-full text-xs sm:text-sm font-bold">
                Limited Availability
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
                Get my free estimate today
              </h1>
              <p className="text-gray-600 mb-6 sm:mb-8 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto px-2">
                Join our growing list of happy clients. We're currently accepting new customers, but spots are filling up fast.
              </p>
              <div className="bg-emerald-50 rounded-2xl p-4 sm:p-6 mb-6 sm:mb-8 border-2 border-emerald-200">
                <p className="text-emerald-900 font-semibold mb-2 text-sm sm:text-base">Bonus: Free Guide Included</p>
                <p className="text-emerald-700 text-xs sm:text-sm">
                  Get instant access to our <span className="font-bold">5-Minute Tidy guide</span> - simple tips to keep your home fresh between professional cleans.
                </p>
              </div>
            </div>

            {/* Form Progress Indicator */}
            <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-white" strokeWidth={2.5} />
                </div>
                <div className={`h-0.5 w-24 ${submitted ? 'bg-emerald-600' : 'bg-gray-300'}`}></div>
              </div>
              <div className={`w-10 h-10 ${submitted ? 'bg-emerald-600' : 'bg-gray-300'} rounded-full flex items-center justify-center`}>
                {submitted ? (
                  <CheckCircle2 className="w-6 h-6 text-white" strokeWidth={2.5} />
                ) : (
                  <span className="text-white font-bold">2</span>
                )}
              </div>
            </div>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-12 h-12 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">Thank you!</h3>
                <p className="text-gray-600 leading-relaxed text-lg mb-8">
                  We've received your request and will be in touch shortly with your personalized estimate and free guide.
                </p>
                <button
                  onClick={onHomeClick}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-3 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold shadow-lg"
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                {error && (
                  <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4 flex items-start gap-3 mb-6">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <p className="text-red-800 font-medium">{error}</p>
                  </div>
                )}

                <div className="mb-6">
                  <label htmlFor="fullName" className="block text-gray-900 mb-2 font-semibold">
                    Full Name*
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    required
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      setValidationErrors({ ...validationErrors, fullName: '' });
                    }}
                    className={`w-full px-4 py-3 bg-white border-2 ${
                      validationErrors.fullName ? 'border-red-500' : 'border-gray-300'
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900 transition-colors`}
                    placeholder="ex. Jane Smith"
                  />
                  {validationErrors.fullName && (
                    <p className="text-red-600 text-sm mt-1 font-medium">{validationErrors.fullName}</p>
                  )}
                </div>

                <div className="mb-6">
                  <label htmlFor="email" className="block text-gray-900 mb-2 font-semibold">
                    Email*
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      setValidationErrors({ ...validationErrors, email: '' });
                    }}
                    className={`w-full px-4 py-3 bg-white border-2 ${
                      validationErrors.email ? 'border-red-500' : 'border-gray-300'
                    } rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-gray-900 transition-colors`}
                    placeholder="ex. jane.smith@example.com"
                  />
                  {validationErrors.email && (
                    <p className="text-red-600 text-sm mt-1 font-medium">{validationErrors.email}</p>
                  )}
                </div>

                <p className="text-xs text-gray-500 mb-6">
                  By entering your email address, you agree to receive emails about services, updates or promotions, and you agree to the Terms and Privacy Policy. You may unsubscribe at any time.
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-4 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all text-lg font-bold shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:-translate-y-0.5 duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-3"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-6 h-6 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send My Request
                      <span className="text-xl">→</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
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
          </div>
        </div>
      </footer>
    </div>
  );
}
