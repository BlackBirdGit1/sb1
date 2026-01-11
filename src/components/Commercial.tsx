import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2, Clock, Shield, Sparkles, Menu, X, Home, BookOpen, Camera, Building2, ClipboardCheck, DollarSign } from 'lucide-react';

export default function Commercial() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <Helmet>
        <title>Commercial Apartment Turnover Cleaning - Leaflee Clean</title>
        <meta name="description" content="Expert apartment turnover cleaning services for property managers in Savannah. Reliable rent-ready cleaning with 72-hour standard completion and volume discounts." />
        <link rel="canonical" href="https://leafleeclean.com/commercial" />
      </Helmet>

      <div className="min-h-screen bg-white">
        <nav className="fixed left-0 right-0 top-0 bg-white/98 backdrop-blur-md z-40 border-b border-gray-200 shadow-sm">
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
                className="flex items-center gap-2 text-emerald-600 font-semibold transition-colors"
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
                  className="flex items-center gap-3 w-full text-left px-4 py-3 text-emerald-600 bg-emerald-50 rounded-lg font-semibold transition-colors"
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

        <section className="pt-28 sm:pt-32 pb-16 sm:pb-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-emerald-50 via-white to-white">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-block mb-4 sm:mb-6 px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm sm:text-base font-semibold">
                  For Property Managers
                </div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.15] tracking-tight">
                  Apartment Turnover Services
                </h1>
                <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed">
                  Reliable "Rent-Ready" cleaning to get your units move-in ready. We leave things better than we found them.
                </p>
                <button
                  onClick={() => {
                    const formElement = document.getElementById('commercial-quote-form');
                    formElement?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white px-8 py-4 rounded-xl hover:from-emerald-600 hover:to-emerald-700 transition-all text-lg font-bold shadow-xl shadow-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/40 hover:-translate-y-1 duration-200"
                >
                  Request a Commercial Quote
                </button>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Clean modern apartment interior"
                  className="rounded-2xl shadow-2xl w-full h-auto"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                The <span className="text-emerald-600">Leaflee Standard</span> for Commercial
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                We understand property management demands reliability, speed, and consistency. That's why we've built our commercial service around your needs.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 shadow-lg border-2 border-emerald-200 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <Clock className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">72-Hour Standard</h3>
                <p className="text-gray-700 leading-relaxed">
                  We aim to complete standard turnover units within 72 hours of your request, subject to volume and access.
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 shadow-lg border-2 border-emerald-200 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <ClipboardCheck className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">"Rent-Ready" Checklist</h3>
                <p className="text-gray-700 leading-relaxed">
                  Every turnover follows our comprehensive "Rent-Ready" Move-Out Checklist covering general areas, kitchens, bathrooms, and floors.
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-white rounded-2xl p-8 shadow-lg border-2 border-emerald-200 hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-emerald-100 rounded-xl flex items-center justify-center mb-6">
                  <DollarSign className="w-8 h-8 text-emerald-600" strokeWidth={2.5} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Volume Incentive</h3>
                <p className="text-gray-700 leading-relaxed">
                  5+ units per month? Receive $20 OFF every unit (back-dated to the first unit of the month).
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                What's Included in Every <span className="text-emerald-600">"Rent-Ready" Clean</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Flat-rate pricing for a move-in ready finish with deep-cleaning of all appliances, baseboards, and window tracks
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-emerald-100 rounded-xl flex-shrink-0">
                    <Home className="w-6 h-6 text-emerald-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">General Areas (All Rooms)</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Ceiling fans, vents, and light fixtures dusted</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Baseboards wiped corner to corner</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Windows, tracks, sills, and blinds cleaned</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Walls and doors spot-cleaned</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Closet shelves and high-touch surfaces sanitized</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-xl flex-shrink-0">
                    <Sparkles className="w-6 h-6 text-blue-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">The Kitchen</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Oven cleaned inside and out</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Refrigerator/freezer cleaned inside and on top</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Dishwasher and microwave deep cleaned</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Cabinets and drawers cleaned inside and out</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Countertops and sink scrubbed and polished</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-purple-100 rounded-xl flex-shrink-0">
                    <Shield className="w-6 h-6 text-purple-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Bathrooms</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Tub/shower grout scrubbed, soap scum removed</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Toilet sanitized inside, out, and behind tank</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Vanity cabinets and mirror polished</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-purple-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Exhaust fan dusted and vacuumed</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-orange-100 rounded-xl flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6 text-orange-600" strokeWidth={2.5} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">Floors</h3>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Hard floors swept and deep-mopped</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Neutralizing agent removes all residue</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Carpets vacuumed edge-to-edge</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" strokeWidth={2} />
                        <span>Baseboards and closet floors included</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="commercial-quote-form" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-gray-50 to-emerald-50">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Get a <span className="text-emerald-600">Commercial Quote</span>
              </h2>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed mb-8">
                Interested in our commercial services? Reach out to discuss your property management needs.
              </p>
              <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-2xl inline-block">
                <p className="text-xl sm:text-2xl text-gray-900 font-semibold mb-4">
                  Email us for an inquiry:
                </p>
                <a
                  href="mailto:contact@leafleeclean.com"
                  className="text-2xl sm:text-3xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
                >
                  contact@leafleeclean.com
                </a>
              </div>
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
