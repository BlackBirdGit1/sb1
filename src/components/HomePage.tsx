import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Clock, Home, Sparkles, BookOpen, Camera, ChevronDown, Menu, X, Calendar, Star, Shield, XCircle, Building2 } from 'lucide-react';

interface HomePageProps {
  envMissing?: boolean;
}

export default function HomePage({ envMissing = false }: HomePageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedServiceIndex, setExpandedServiceIndex] = useState<number | null>(null);
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Leaflee Clean - Best Professional Cleaning Services in Georgia</title>
        <meta name="description" content="Expert cleaning services for homes. Experience spotless results with our professional team using sustainable cleaning solutions. Get your free quote today!" />
        <link rel="canonical" href="https://leafleeclean.com/" />
      </Helmet>

      <div className="min-h-screen bg-white">
      {envMissing && (
        <div className="fixed top-0 left-0 right-0 bg-yellow-500 text-white px-4 py-3 z-50 text-center text-sm">
          <strong>⚠️ Configuration Missing:</strong> .env file not found. Form submissions will not work. Check console for details.
        </div>
      )}

      <nav className={`fixed left-0 right-0 bg-white/98 backdrop-blur-md z-40 border-b border-gray-200 shadow-sm ${envMissing ? 'top-[52px]' : 'top-0'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-3 sm:py-4 flex items-center justify-between h-20 sm:h-24">
          <div className="flex items-center overflow-visible">
            <img
              src="/green minimalist leaf shovel logo.png"
              alt="Leaflee Clean Logo"
              className="h-32 sm:h-40 md:h-48 w-auto cursor-pointer"
              onClick={() => navigate('/')}
            />
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <Home className="w-5 h-5" />
              Home
            </button>
            <button
              onClick={() => navigate('/case-studies')}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <Camera className="w-5 h-5" />
              Our Work
            </button>
            <button
              onClick={() => navigate('/blog')}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <BookOpen className="w-5 h-5" />
              Blog
            </button>
            <button
              onClick={() => navigate('/commercial')}
              className="flex items-center gap-2 text-gray-700 hover:text-emerald-600 font-semibold transition-colors"
            >
              <Building2 className="w-5 h-5" />
              Commercial
            </button>
            <button
              onClick={() => navigate('/estimate')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-2.5 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold text-sm shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5 duration-200"
            >
              Get My Free Estimate
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-emerald-600 transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-3 space-y-1">
              <button
                onClick={() => {
                  navigate('/');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <Home className="w-5 h-5" />
                Home
              </button>
              <button
                onClick={() => {
                  navigate('/case-studies');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <Camera className="w-5 h-5" />
                Our Work
              </button>
              <button
                onClick={() => {
                  navigate('/blog');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <BookOpen className="w-5 h-5" />
                Blog
              </button>
              <button
                onClick={() => {
                  navigate('/commercial');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 w-full text-left px-4 py-3 text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-lg font-semibold transition-colors"
              >
                <Building2 className="w-5 h-5" />
                Commercial
              </button>
              <button
                onClick={() => {
                  navigate('/estimate');
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold text-base shadow-lg mt-2"
              >
                Get My Free Estimate
              </button>
            </div>
          </div>
        )}
      </nav>

      <section className={`pb-16 sm:pb-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-emerald-50 via-white to-white ${envMissing ? 'pt-32 sm:pt-40' : 'pt-28 sm:pt-32'}`}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-block mb-4 sm:mb-6 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm sm:text-base font-semibold">
            Are you tired?
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-gray-900 mb-6 sm:mb-8 leading-[1.15] sm:leading-[1.1] tracking-tight px-2">
            Effortless Cleaning <br />
            <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
              Starts Here.
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 mb-8 sm:mb-12 font-normal leading-relaxed max-w-3xl mx-auto px-2">
            Get your weekend back with our 100% Spotless Guarantee. We're the owners, we're the cleaners, and we'll handle the rest.
          </p>
          <button
            onClick={() => navigate('/estimate')}
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:from-emerald-600 hover:to-emerald-700 transition-all text-lg sm:text-xl font-bold shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 duration-200 w-full sm:w-auto"
          >
            Get My Free Estimate
          </button>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
              Pick the clean that <span className="text-emerald-600">fits your life</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
              Every home is different. Click to see what's included in each service.
            </p>
          </div>

          <div className="space-y-6 pt-6">
            <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl shadow-lg border-2 border-emerald-200 hover:border-emerald-300 transition-all overflow-hidden relative">
              <button
                onClick={() => setExpandedServiceIndex(expandedServiceIndex === 0 ? null : 0)}
                className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors active:bg-white/70"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-2.5 sm:p-3 bg-emerald-100 rounded-xl flex-shrink-0">
                    <CheckCircle2 className="w-7 h-7 text-emerald-600" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-emerald-700 mb-1">
                      The Standard Clean
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      Your weekly or bi-weekly refresh
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 sm:w-7 sm:h-7 text-emerald-600 flex-shrink-0 transition-transform duration-300 ml-3 ${
                    expandedServiceIndex === 0 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${expandedServiceIndex === 0 ? 'max-h-[500px]' : 'max-h-0'}`}>
                <div className="px-5 sm:px-6 pb-6 pt-2">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Dust all surfaces & ceiling fans</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Vacuum carpets & mop floors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Wipe kitchen counters & sink</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Clean exterior of appliances</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Clean & sanitize all bathrooms</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Empty wastebaskets</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-lg border-2 border-blue-200 hover:border-blue-300 transition-all overflow-hidden relative">
              <button
                onClick={() => setExpandedServiceIndex(expandedServiceIndex === 1 ? null : 1)}
                className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors active:bg-white/70"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-2.5 sm:p-3 bg-blue-100 rounded-xl flex-shrink-0">
                    <Sparkles className="w-7 h-7 text-blue-600" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-blue-700 mb-1">
                      The Deep Clean
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      Our top-to-bottom transformation
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 sm:w-7 sm:h-7 text-blue-600 flex-shrink-0 transition-transform duration-300 ml-3 ${
                    expandedServiceIndex === 1 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${expandedServiceIndex === 1 ? 'max-h-[500px]' : 'max-h-0'}`}>
                <div className="px-5 sm:px-6 pb-6 pt-2">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700 font-semibold">Includes everything in The Standard Clean, PLUS:</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Wipe all baseboards, window sills & doors</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Wipe down cabinet exteriors (kitchen & bath)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Scrub shower/bath & tile grout</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Clean inside of the microwave</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Spot clean walls for scuffs</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl shadow-lg border-2 border-purple-200 hover:border-purple-300 transition-all relative">
              <div className="absolute -top-3 right-6 bg-gradient-to-r from-purple-600 to-purple-500 text-white px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-lg z-10">
                Most Popular
              </div>
              <button
                onClick={() => setExpandedServiceIndex(expandedServiceIndex === 2 ? null : 2)}
                className={`w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors active:bg-white/70 ${expandedServiceIndex === 2 ? 'rounded-t-2xl' : 'rounded-2xl'}`}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-2.5 sm:p-3 bg-purple-100 rounded-xl flex-shrink-0">
                    <Home className="w-7 h-7 text-purple-600" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-purple-700 mb-1">
                      The Move-Out Clean
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      Your "empty home" special
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 sm:w-7 sm:h-7 text-purple-600 flex-shrink-0 transition-transform duration-300 ml-3 ${
                    expandedServiceIndex === 2 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className={`overflow-hidden transition-all duration-300 rounded-b-2xl ${expandedServiceIndex === 2 ? 'max-h-[500px]' : 'max-h-0'}`}>
                <div className="px-5 sm:px-6 pb-6 pt-2">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700 font-semibold">Includes everything in The Deep Clean, PLUS:</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">(For Empty Homes Only)</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Inside all cabinets & drawers</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Inside all closets</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Inside the oven</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Inside the refrigerator</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl shadow-lg border-2 border-orange-200 hover:border-orange-300 transition-all overflow-hidden relative">
              <button
                onClick={() => setExpandedServiceIndex(expandedServiceIndex === 3 ? null : 3)}
                className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/50 transition-colors active:bg-white/70"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="p-2.5 sm:p-3 bg-orange-100 rounded-xl flex-shrink-0">
                    <Sparkles className="w-7 h-7 text-orange-600" strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl sm:text-2xl font-bold text-orange-700 mb-1">
                      The Custom Clean
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      For events, offices, or special requests
                    </p>
                  </div>
                </div>
                <ChevronDown
                  className={`w-6 h-6 sm:w-7 sm:h-7 text-orange-600 flex-shrink-0 transition-transform duration-300 ml-3 ${
                    expandedServiceIndex === 3 ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${expandedServiceIndex === 3 ? 'max-h-[500px]' : 'max-h-0'}`}>
                <div className="px-5 sm:px-6 pb-6 pt-2">
                  <ul className="space-y-2.5">
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Post-event cleanup</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Small office / Commercial spaces</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">School or gathering spaces</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mt-0.5 flex-shrink-0" strokeWidth={2} />
                      <span className="text-sm sm:text-base text-gray-700">Any other custom job!</span>
                    </li>
                  </ul>
                  <div className="mt-4 pt-3 border-t border-orange-200">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      Just request a free walkthrough to discuss your needs.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10 sm:mt-12 px-4">
            <button
              onClick={() => navigate('/estimate')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:from-emerald-600 hover:to-emerald-700 transition-all text-lg sm:text-xl font-bold shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 duration-200 w-full sm:w-auto"
            >
              Get My Free Estimate
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 md:mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
              A Clean Home is <span className="text-emerald-600">Just the Beginning.</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 font-normal leading-relaxed px-2">
              It's about what you get back.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 sm:gap-8 md:gap-10">
            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl group-hover:shadow-emerald-200 transition-shadow">
                <Clock className="w-10 h-10 text-emerald-600" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">
                Get Your Weekends Back
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Stop spending Saturday mornings with a vacuum. Whether it's coffee at cafe, out on a hike, or just relaxing... we give you your free time back.
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl group-hover:shadow-emerald-200 transition-shadow">
                <Home className="w-10 h-10 text-emerald-600" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">
                A Home You're Proud Of
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Feel that sigh of relief when you walk into a space that's calm, fresh, and ready for you—whether you're hosting friends or just enjoying a night in
              </p>
            </div>

            <div className="text-center group hover:scale-105 transition-transform duration-300">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:shadow-xl group-hover:shadow-emerald-200 transition-shadow">
                <CheckCircle2 className="w-10 h-10 text-emerald-600" strokeWidth={2} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-5">
                Total Peace of Mind
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                We're not a faceless crew; we're your personal cleaning team. Fully insured, owner-operated, and accountable to you. Relax—we'll handle the rest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-gray-50 to-emerald-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Getting Started is <span className="text-emerald-600">Simple.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border border-gray-100">
              <div className="absolute -top-5 left-8 w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-lg">
                1
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">
                Get Your Instant Estimate.
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Get your estimate now alongside our free cleaning guide and checklist.
              </p>
            </div>

            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border border-gray-100">
              <div className="absolute -top-5 left-8 w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-lg">
                2
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">
                Book Your Time
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                Schedule a brief walkthrough at your convenience. We'll meet you in person, see your space, and answer any questions you have.
              </p>
            </div>

            <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow border border-gray-100">
              <div className="absolute -top-5 left-8 w-12 h-12 bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-xl flex items-center justify-center text-xl font-bold shadow-lg">
                3
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 mt-4">
                Enjoy an effortless clean home.
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg">
                We'll lock in your transparent pricing and schedule your first clean. We'll arrive on time and get to work. All you have to do is come home to that "Leaflee feeling." That's it!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6 px-2">
              Your Escape: <span className="text-emerald-600">From Cleaning Chaos</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-2">
              You've been through the "Franchise Fails" and the "Craigslist Commotion." Here's how Leaflee delivers the relief you deserve.
            </p>
          </div>

          <div className="space-y-8 sm:space-y-10">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 sm:p-8 border-2 border-gray-200 relative">
                <div className="absolute -top-4 left-6 bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Them
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gray-200 rounded-xl flex-shrink-0">
                    <XCircle className="w-7 h-7 text-gray-500" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Booking</h3>
                    <p className="text-gray-600 leading-relaxed">
                      "Fill out a form." Wait 24 hours for a quote. Hope for a 4-hour arrival window.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 sm:p-8 border-2 border-emerald-300 shadow-lg relative">
                <div className="absolute -top-4 left-6 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Us
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-emerald-100 rounded-xl flex-shrink-0">
                    <Calendar className="w-7 h-7 text-emerald-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-emerald-900 mb-2">Instant Estimate, Easy Walkthrough</h3>
                    <p className="text-gray-700 leading-relaxed font-medium">
                      See your transparent estimate right away. Book your convenient walkthrough in 60 seconds.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 sm:p-8 border-2 border-gray-200 relative">
                <div className="absolute -top-4 left-6 bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Them
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gray-200 rounded-xl flex-shrink-0">
                    <XCircle className="w-7 h-7 text-gray-500" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Quality</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Inconsistent crews and rotating strangers. You never know who's coming.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 sm:p-8 border-2 border-emerald-300 shadow-lg relative">
                <div className="absolute -top-4 left-6 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Us
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-emerald-100 rounded-xl flex-shrink-0">
                    <Star className="w-7 h-7 text-emerald-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-emerald-900 mb-2">Guaranteed Owner-Quality</h3>
                    <p className="text-gray-700 leading-relaxed font-medium">
                      We are the owners and the cleaners. You get the highest standard of clean, every time.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 sm:p-8 border-2 border-gray-200 relative">
                <div className="absolute -top-4 left-6 bg-red-100 text-red-700 px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Them
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-gray-200 rounded-xl flex-shrink-0">
                    <XCircle className="w-7 h-7 text-gray-500" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Trust</h3>
                    <p className="text-gray-600 leading-relaxed">
                      "Ghosted" by a call center. No one to call when it's wrong.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-6 sm:p-8 border-2 border-emerald-300 shadow-lg relative">
                <div className="absolute -top-4 left-6 bg-emerald-600 text-white px-4 py-1.5 rounded-full text-sm font-bold shadow-md">
                  Us
                </div>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-emerald-100 rounded-xl flex-shrink-0">
                    <Shield className="w-7 h-7 text-emerald-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-emerald-900 mb-2">Total Owner Accountability</h3>
                    <p className="text-gray-700 leading-relaxed font-medium">
                      We handle your walkthrough, your clean, and your questions. We make it right—guaranteed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <button
              onClick={() => navigate('/estimate')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-2xl hover:from-emerald-600 hover:to-emerald-700 transition-all text-lg sm:text-xl font-bold shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 duration-200 w-full sm:w-auto"
            >
              Experience the Leaflee Difference - Book Now!
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-white to-emerald-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 px-2">
              Your Questions, Answered
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 px-2">
              Everything you need to know about our services
            </p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {[
              {
                question: "What are your rates?",
                answer: "Our pricing is a flat-rate, all-inclusive investment in your home and time. It covers our trained/insured team and our satisfaction guarantee. We recommend you get your free estimate today to gauge expectations. We'll lock in a final price after a walkthrough of your home."
              },
              {
                question: "Are you insured and bonded?",
                answer: "Yes. We are fully insured and bonded for your total peace of mind. This protects your home and belongings, ensuring you never have to worry. We handle all the risk so you can relax."
              },
              {
                question: "What services are included in a standard clean?",
                answer: "Our standard clean uses a detailed multi-point checklist to ensure your home is not just \"surface clean\" but truly healthy. We focus on removing dust, allergens, and sanitizing high-touch surfaces. We're happy to share the full checklist!"
              },
              {
                question: "Do you bring your own cleaning supplies?",
                answer: "Yes, we bring all our own professional-grade supplies. This saves you money and hassle, and our products are proven safe for kids, pets, and all your home's surfaces."
              },
              {
                question: "Will the same person clean my home every time?",
                answer: "All cleanings are done by us—the owners. You will get to meet us during the walkthrough. This builds trust, comfort, and ensures we learn the unique preferences of your home, leading to a more personalized and efficient clean every time."
              },
              {
                question: "What if I'm not happy with the clean?",
                answer: "We have a 100% satisfaction guarantee. If you're not completely happy, let us know within 24 hours, and we will return to re-clean the specific area for free. Our job isn't done until you're satisfied."
              },
              {
                question: "Do I need to be home for the cleaning?",
                answer: "No, you don't need to be home. Most clients love coming home to a perfectly clean space! You can use your time for work, family, or leisure."
              },
              {
                question: "How do you handle pets?",
                answer: "We are a pet-friendly service! We are trained to use pet-safe products and to work around your pet's needs. We do everything we can to make the experience stress-free for you and your furry family members."
              },
              {
                question: "Can you do extra tasks like inside the fridge or oven?",
                answer: "Yes! We offer a menu of deep-clean add-ons (like inside the oven, fridge, or cabinets) that you can add to any service. This gives you the flexibility to build a custom clean that fits your exact needs and budget."
              },
              {
                question: "Do you open drawers and cabinets?",
                answer: "Not unless you specifically point out a drawer/cabinet you would like us to clean (pots and pans cabinet as example) otherwise we will not open your cabinets and drawers for privacy"
              },
              {
                question: "Do you throw items away?",
                answer: "Unless it is obvious trash (wrappers, crumpled paper, ect) no, we will simply clean around the item and place it where it was or put it into a box with other misc items found around the home"
              },
              {
                question: "What if my furniture has a lot of clutter?",
                answer: "Things such as full book cases will not be emptied. We will dust the books and shelves but will not remove each book. If there is a lot of decor we will clean around and lift the items/dust"
              },
              {
                question: "What if there is an area I don't want cleaned?",
                answer: "Please let us know! If there is anything you do not want us to touch or don't feel comfortable having us clean we totally understand. Just let us know and we can accommodate."
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 transition-all hover:shadow-lg"
              >
                <button
                  onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                  className="w-full px-5 sm:px-6 md:px-8 py-5 sm:py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors active:bg-gray-100"
                >
                  <span className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 pr-3 sm:pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-6 h-6 text-emerald-600 flex-shrink-0 transition-transform duration-300 ${
                      openFaqIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaqIndex === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-5 sm:px-6 md:px-8 pb-5 sm:pb-6 text-gray-700 leading-relaxed text-base sm:text-base md:text-lg">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <p className="text-gray-600 mb-5 sm:mb-6 text-base sm:text-lg px-2">
              Still have questions? We're here to help.
            </p>
            <button
              onClick={() => navigate('/estimate')}
              className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-4 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 duration-200 w-full sm:w-auto"
            >
              Get My Free Estimate
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 py-10 sm:py-12 px-4 sm:px-6 md:px-12">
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
    </>
  );
}
