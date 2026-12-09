import React, { useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  MapPin,
  Phone,
  MessageCircle,
  Mail,
  ArrowRight,
  ArrowLeft,
  Info,
  Building2,
  ChevronDown
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import {
  buildBreadcrumbSchema,
  buildLocalBusinessSchema,
  buildFaqSchema
} from '../utils/schema';

export default function CityLocationPage() {
  const { citySlug } = useParams();
  const { upCities, services, company } = useSite();
  const [openFaq, setOpenFaq] = useState(0);

  if (citySlug === 'lucknow') {
    return <Navigate to="/lucknow" replace />;
  }

  const cityData = upCities.find(c => c.slug === citySlug);

  // If city doesn't exist OR is still an unconfirmed draft, never render thin/indexed doorway content
  if (!cityData || !cityData.published) {
    return (
      <div className="pt-32 pb-24 bg-charcoal-950 min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
        <SeoHead
          title={`Regional Coverage Enquiry | ${company.name}`}
          description="Check MNL GROUP regional architectural design and construction availability across Uttar Pradesh."
          canonicalPath={`/locations/${citySlug || ''}`}
          robots="noindex, follow"
        />
        <div className="max-w-lg p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 space-y-4">
          <Info className="w-10 h-10 text-gold-400 mx-auto" />
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50">
            {cityData ? `${cityData.city} Regional Coverage Enquiry` : 'Location Page Not Published'}
          </h1>
          <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
            {cityData
              ? `On-site civil execution in ${cityData.city} (${cityData.region}) is currently handled on an enquiry basis. Remote 2D/3D architectural blueprints and consultations are available across Uttar Pradesh.`
              : 'This regional page is not currently active. Explore our active Lucknow and Uttar Pradesh service coverage directory below.'}
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-3">
            <Link
              to="/locations"
              className="px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold text-xs uppercase tracking-wider flex items-center gap-2 transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Active UP Service Areas</span>
            </Link>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-xl bg-charcoal-850 border border-charcoal-700 text-warm-200 hover:text-gold-400 font-semibold text-xs uppercase tracking-wider transition"
            >
              <span>Request Availability</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const cleanPhone = company.phone ? company.phone.replace(/[^0-9+]/g, '') : '+917668415684';
  const cleanWhatsApp = company.whatsapp ? company.whatsapp.replace(/[^0-9]/g, '') : '918303719864';
  const officialEmail = company.email || 'amannishad6476@gmail.com';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'UP Service Areas', url: '/locations' },
    { name: cityData.city, url: `/locations/${cityData.slug}` },
  ];

  const linkedServices = services.filter(s => (cityData.priorityServices || []).includes(s.slug));

  const waCityMsg = encodeURIComponent(
    `Hello MNL GROUP! I am looking for House Construction / Architecture / Interior services in ${cityData.city}, Uttar Pradesh. Please guide me with next steps.`
  );

  const mailtoCityHref = `mailto:${officialEmail}?subject=${encodeURIComponent(
    `MNL GROUP Enquiry - ${cityData.city}, UP Project`
  )}&body=${encodeURIComponent(
    `Hello MNL GROUP,\n\nI would like to enquire about construction / design services in ${cityData.city}, UP.\nService Needed:\nPlot Details:\nPhone:`
  )}`;

  return (
    <div className="pt-28 pb-24 bg-charcoal-950 min-h-screen">
      <SeoHead
        title={cityData.seoTitle}
        description={cityData.seoDescription}
        keywords={cityData.keywords}
        canonicalPath={`/locations/${cityData.slug}`}
        schemas={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildLocalBusinessSchema(company, [cityData.city, 'Lucknow', 'Uttar Pradesh']),
          buildFaqSchema(cityData.faqs),
        ]}
      />

      {/* City Hero Header */}
      <div className="relative py-16 bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>{cityData.region} • {cityData.district} District</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-warm-50 leading-tight">
              Home Construction, Architecture & Interior Design in {cityData.city}
            </h1>

            <p className="mt-4 text-warm-300 text-base md:text-lg leading-relaxed">
              {cityData.distanceNote}. MNL GROUP delivers structured civil construction, 2D/3D home planning, interior design, waterproofing, and turnkey remodeling for homeowners in {cityData.city}.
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
                href={`https://wa.me/${cleanWhatsApp}?text=${waCityMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp for {cityData.city}</span>
              </a>

              <a
                href={mailtoCityHref}
                className="px-6 py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-gold-500/40 text-warm-100 hover:text-gold-400 font-semibold text-xs tracking-wider uppercase flex items-center gap-2 transition"
              >
                <Mail className="w-4 h-4 text-gold-400" />
                <span>Email: {officialEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        
        {/* Local Overview & Service Delivery Transparency */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="p-7 rounded-2xl bg-charcoal-900 border border-charcoal-800 space-y-3">
              <h2 className="text-xl font-serif font-bold text-warm-50">
                Residential Construction & Design Context in {cityData.city}
              </h2>
              <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
                {cityData.localOverview}
              </p>
              <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
                {cityData.architecturalFocus}
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-charcoal-900/70 border border-gold-500/25 flex items-start gap-3">
              <Info className="w-5 h-5 text-gold-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-serif font-bold text-warm-50">
                  Service Coordination & Operations Transparency
                </h3>
                <p className="text-xs text-warm-300 leading-relaxed">
                  {cityData.deliveryNote}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-charcoal-900 border border-charcoal-800 space-y-4">
            <h3 className="text-lg font-serif font-bold text-warm-50 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-gold-400" />
              <span>Book Consultation for {cityData.city}</span>
            </h3>
            <p className="text-xs text-warm-300 leading-relaxed">
              Engage MNL GROUP for a single specialized trade or an integrated home construction and interior design package.
            </p>
            <div className="space-y-2.5 pt-2">
              <Link
                to={`/contact?service=${encodeURIComponent(`Construction / Design in ${cityData.city}`)}`}
                className="w-full py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-charcoal-950 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <span>Open Consultation Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/lucknow"
                className="w-full py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <span>View Lucknow Operations Hub</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Linked Service Detail Pages */}
        <div className="space-y-6">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Recommended Services
            </span>
            <h2 className="text-2xl font-serif font-bold text-warm-50 mt-1">
              Available Disciplines for {cityData.city} Projects
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {linkedServices.map((srv) => (
              <Link
                key={srv.id}
                to={`/services/${srv.slug}`}
                className="p-6 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition flex flex-col justify-between group space-y-4"
              >
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                    Category {srv.categoryCode} • {srv.categoryName}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-warm-50 group-hover:text-gold-400 transition mt-1">
                    {srv.title} in {cityData.city}
                  </h3>
                  <p className="text-xs text-warm-400 line-clamp-2 mt-1.5">{srv.shortDesc}</p>
                </div>
                <div className="pt-3 border-t border-charcoal-800 flex items-center justify-between text-xs text-gold-400 font-semibold">
                  <span>Explore Service Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Local FAQs */}
        {cityData.faqs && cityData.faqs.length > 0 && (
          <div className="space-y-6 max-w-4xl mx-auto">
            <div className="text-center">
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                {cityData.city} FAQs
              </span>
              <h2 className="text-2xl font-serif font-bold text-warm-50 mt-1">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-3">
              {cityData.faqs.map((faq, idx) => {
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
        )}

      </div>
    </div>
  );
}
