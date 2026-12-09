import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  ArrowRight,
  CheckCircle2,
  Building2,
  Compass,
  ChevronDown,
  SlidersHorizontal
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildFaqSchema,
  SITE_BASE_URL
} from '../utils/schema';

export default function LucknowPage() {
  const { lucknowInfo, company, services, upCities } = useSite();
  const [openFaq, setOpenFaq] = useState(0);

  const cleanPhone = company.phone ? company.phone.replace(/[^0-9+]/g, '') : '+917668415684';
  const cleanWhatsApp = company.whatsapp ? company.whatsapp.replace(/[^0-9]/g, '') : '918303719864';
  const officialEmail = company.email || 'amannishad6476@gmail.com';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Lucknow Services', url: '/lucknow' },
  ];

  const publishedUpCities = upCities.filter(c => c.published);

  const waLucknowMsg = encodeURIComponent(
    'Hello MNL GROUP! I am looking for House Construction / Architecture / Interior Design services in Lucknow. Please share consultation availability.'
  );

  const mailtoLucknowHref = `mailto:${officialEmail}?subject=${encodeURIComponent(
    'MNL GROUP Enquiry - Lucknow Project Consultation'
  )}&body=${encodeURIComponent(
    'Hello MNL GROUP,\n\nI am looking for construction / design / renovation services in Lucknow.\nLocality:\nService Required:\nPlot Area / Details:\nPhone:'
  )}`;

  return (
    <div className="pt-28 pb-24 bg-charcoal-950 min-h-screen">
      <SeoHead
        title={lucknowInfo.seoTitle}
        description={lucknowInfo.seoDescription}
        keywords={lucknowInfo.keywords}
        canonicalPath="/lucknow"
        schemas={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildLocalBusinessSchema(company, ['Lucknow', 'Uttar Pradesh']),
          buildFaqSchema(lucknowInfo.faqs),
        ]}
      />

      {/* Page Hero Header */}
      <div className="relative py-16 bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>{lucknowInfo.heroBadge}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-warm-50 leading-tight">
              {lucknowInfo.heroTitle}
            </h1>

            <p className="mt-4 text-warm-300 text-base md:text-lg leading-relaxed max-w-3xl">
              {lucknowInfo.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`tel:${cleanPhone}`}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 shadow-gold-glow transition"
              >
                <Phone className="w-4 h-4" />
                <span>Call: {company.phone}</span>
              </a>

              <a
                href={`https://wa.me/${cleanWhatsApp}?text=${waLucknowMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp Lucknow Team</span>
              </a>

              <a
                href={mailtoLucknowHref}
                className="px-6 py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-gold-500/40 text-warm-100 hover:text-gold-400 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition"
              >
                <Mail className="w-4 h-4 text-gold-400" />
                <span>Email: {officialEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-20">
        {/* Intro & Positioning */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Home Construction Company in Lucknow
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50">
              {lucknowInfo.introHeading}
            </h2>
            <p className="text-warm-300 text-sm sm:text-base leading-relaxed">
              {lucknowInfo.introText}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to="/#build-your-home"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-850 border border-gold-500/40 text-gold-400 hover:bg-gold-500 hover:text-charcoal-950 text-xs font-semibold uppercase tracking-wider transition"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>Choose Single or Multiple Services</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-900 border border-charcoal-700 text-warm-200 hover:text-gold-400 text-xs font-semibold uppercase tracking-wider transition"
              >
                <span>Explore 13 Service Disciplines</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-charcoal-900 border border-gold-500/30 space-y-4">
            <h3 className="text-lg font-serif font-bold text-warm-50 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-gold-400" />
              <span>Popular Lucknow Search Solutions</span>
            </h3>
            <ul className="space-y-2.5">
              {lucknowInfo.recommendedServices.map((srv) => (
                <li key={srv.slug}>
                  <Link
                    to={`/services/${srv.slug}`}
                    className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-800 hover:border-gold-500/40 text-xs text-warm-200 hover:text-gold-400 transition group"
                  >
                    <span>{srv.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 4 Structured Lucknow Service Corridors */}
        <div className="space-y-8" id="localities">
          <div className="max-w-3xl">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Serviceable Lucknow Localities
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50 mt-1">
              Neighborhood Coverage & Engineering Approach Across Lucknow
            </h2>
            <p className="text-warm-300 text-sm mt-2 leading-relaxed">
              Construction and renovation needs vary significantly between expanding township plots and heritage residential colonies. Explore how we support projects across all major zones of Lucknow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {lucknowInfo.corridors.map((corridor) => (
              <div
                key={corridor.id}
                id={corridor.id}
                className="p-7 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/40 transition flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gold-400 text-xs font-semibold uppercase tracking-wider">
                    <Compass className="w-4 h-4" />
                    <span>{corridor.title}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-warm-50">
                    {corridor.focusTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
                    {corridor.guidance}
                  </p>
                </div>

                <div className="pt-4 border-t border-charcoal-800">
                  <span className="text-[11px] uppercase tracking-wider text-warm-400 font-semibold block mb-2.5">
                    Covered Localities & Roads:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {corridor.localities.map((loc) => (
                      <span
                        key={loc}
                        className="px-3 py-1 rounded-lg bg-charcoal-850 border border-charcoal-700 text-xs text-warm-200"
                      >
                        {loc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Linked Core Services Grid */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                Direct Service Pages
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50 mt-1">
                Core Services Available in Lucknow
              </h2>
            </div>
            <Link to="/services" className="text-xs font-semibold text-gold-400 hover:underline flex items-center gap-1">
              <span>View All Service Details</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.slice(0, 8).map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.slug}`}
                className="p-5 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition group flex flex-col justify-between space-y-3"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                    Category {srv.categoryCode} • {srv.categoryName}
                  </span>
                  <h3 className="text-base font-serif font-bold text-warm-50 group-hover:text-gold-400 transition mt-1">
                    {srv.title}
                  </h3>
                  <p className="text-xs text-warm-400 line-clamp-2 mt-1.5">{srv.shortDesc}</p>
                </div>
                <div className="pt-3 border-t border-charcoal-800 text-xs text-gold-400 font-semibold flex items-center justify-between">
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Neighboring UP Cities Quick Links */}
        <div className="p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                Regional UP Expansion
              </span>
              <h2 className="text-2xl font-serif font-bold text-warm-50 mt-0.5">
                Also Serving Neighboring Uttar Pradesh Cities
              </h2>
            </div>
            <Link
              to="/locations"
              className="text-xs font-semibold text-gold-400 hover:underline flex items-center gap-1"
            >
              <span>View UP Service Coverage Map</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {publishedUpCities.map((cityObj) => (
              <Link
                key={cityObj.slug}
                to={`/locations/${cityObj.slug}`}
                className="px-4 py-2 rounded-xl bg-charcoal-850 hover:bg-gold-500 text-warm-200 hover:text-charcoal-950 border border-charcoal-700 text-xs font-semibold transition flex items-center gap-1.5"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{cityObj.city}, UP</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Lucknow Local FAQs */}
        <div className="space-y-6 max-w-4xl mx-auto">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Lucknow Project FAQs
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50 mt-1">
              Common Questions From Lucknow Homeowners
            </h2>
          </div>

          <div className="space-y-3">
            {lucknowInfo.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-2xl border overflow-hidden transition ${
                    isOpen ? 'bg-charcoal-850 border-gold-500/60' : 'bg-charcoal-900 border-charcoal-800'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4"
                  >
                    <span className={`text-sm sm:text-base font-serif font-bold ${isOpen ? 'text-gold-400' : 'text-warm-100'}`}>
                      {faq.question}
                    </span>
                    <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-gold-400' : 'text-warm-400'}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-charcoal-800 text-xs sm:text-sm text-warm-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
