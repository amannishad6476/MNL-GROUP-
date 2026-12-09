import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Phone, MessageCircle, Mail, Info, CheckCircle2 } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import { buildBreadcrumbSchema, buildLocalBusinessSchema } from '../utils/schema';

export default function LocationsPage() {
  const { upCities, company } = useSite();

  const publishedCities = upCities.filter(c => c.published);
  const draftCities = upCities.filter(c => !c.published);

  const cleanPhone = company.phone ? company.phone.replace(/[^0-9+]/g, '') : '+917668415684';
  const cleanWhatsApp = company.whatsapp ? company.whatsapp.replace(/[^0-9]/g, '') : '918303719864';
  const officialEmail = company.email || 'amannishad6476@gmail.com';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Uttar Pradesh Service Areas', url: '/locations' },
  ];

  return (
    <div className="pt-28 pb-24 bg-charcoal-950 min-h-screen">
      <SeoHead
        title="Service Areas in Lucknow & Uttar Pradesh | MNL GROUP Construction & Interiors"
        description="Explore active MNL GROUP house construction, architectural 2D/3D design, interior design, and renovation service coverage across Lucknow, Kanpur, Barabanki, Ayodhya, Unnao, Sitapur, Rae Bareli, Sultanpur & Hardoi."
        keywords="Home Construction Uttar Pradesh, Builders in Lucknow, House Construction Kanpur Barabanki Ayodhya, MNL GROUP Service Areas"
        canonicalPath="/locations"
        schemas={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildLocalBusinessSchema(company, ['Lucknow', ...publishedCities.map(c => c.city), 'Uttar Pradesh']),
        ]}
      />

      {/* Header Banner */}
      <div className="relative py-16 bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6 flex justify-center">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="text-center max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-4">
              <MapPin className="w-3.5 h-3.5" />
              <span>Regional Operations</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-warm-50">
              Uttar Pradesh <span className="gold-gradient-text">Service Areas</span>
            </h1>
            <p className="mt-4 text-warm-300 text-base md:text-lg leading-relaxed">
              Operating primarily from Lucknow, MNL GROUP accepts turnkey residential construction, 3D architectural design, interior styling, and renovation projects across verified neighboring districts of Uttar Pradesh.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        
        {/* Primary Hub: Lucknow */}
        <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-charcoal-900 via-charcoal-850 to-charcoal-900 border border-gold-500/40 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-[11px] font-semibold uppercase tracking-wider">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Primary Operational Hub</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50">
              Lucknow, Uttar Pradesh (Full Locality Coverage)
            </h2>
            <p className="text-sm text-warm-300 leading-relaxed">
              Full turnkey house construction, 2D/3D architecture, interiors, modular kitchens, painting, waterproofing & renovation across 25+ Lucknow zones including Gomti Nagar, Gomti Nagar Extension, Indira Nagar, Aliganj, Hazratganj, Shaheed Path & Sultanpur Road.
            </p>
          </div>

          <Link
            to="/lucknow"
            className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-bold text-xs tracking-wider uppercase shrink-0 flex items-center gap-2 shadow-gold-glow transition"
          >
            <span>Explore Lucknow Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Active Published UP Districts */}
        <div className="space-y-8">
          <div>
            <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
              Active Regional Cities
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-warm-50 mt-1">
              Confirmed Uttar Pradesh Service Coverage ({publishedCities.length} Cities)
            </h2>
            <p className="text-xs sm:text-sm text-warm-300 mt-1.5">
              These cities are served through centralized architectural planning in Lucknow and scheduled on-site civil supervision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {publishedCities.map((cityObj) => (
              <Link
                key={cityObj.slug}
                to={`/locations/${cityObj.slug}`}
                className="p-6 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                      {cityObj.region}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 text-[10px] font-semibold">
                      Active
                    </span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-warm-50 group-hover:text-gold-400 transition">
                    {cityObj.city}
                  </h3>
                  <p className="text-xs text-warm-400 line-clamp-3 leading-relaxed">
                    {cityObj.localOverview}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-charcoal-800 flex items-center justify-between text-xs text-gold-400 font-semibold">
                  <span>View {cityObj.city} Details</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Expansion / By-Enquiry Regional Cities (Honest disclosure, no doorway pages) */}
        <div className="p-8 rounded-3xl bg-charcoal-900 border border-charcoal-800 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-gold-400 uppercase tracking-wider">
              <Info className="w-4 h-4" />
              <span>On-Enquiry & Upcoming Regional Districts</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-warm-50">
              Architectural 2D/3D Design & Select Turnkey Inquiries Across Uttar Pradesh
            </h2>
            <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
              For cities outside our immediate daily Central UP operational belt, 2D/3D architectural blueprints and virtual design planning are available remotely, while on-site turnkey execution is evaluated per project scale. Contact our advisory team to confirm execution availability in your district:
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {draftCities.map((c) => (
              <span
                key={c.slug}
                className="px-3 py-1.5 rounded-lg bg-charcoal-850 border border-charcoal-800 text-xs text-warm-300"
              >
                {c.city}
              </span>
            ))}
          </div>

          <div className="pt-4 border-t border-charcoal-800 flex flex-wrap items-center gap-3">
            <a
              href={`tel:${cleanPhone}`}
              className="px-5 py-2.5 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-gold-500/40 text-warm-100 hover:text-gold-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>Call: {company.phone}</span>
            </a>
            <a
              href={`https://wa.me/${cleanWhatsApp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp Enquiry</span>
            </a>
            <a
              href={`mailto:${officialEmail}`}
              className="px-5 py-2.5 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 hover:text-gold-400 text-xs font-semibold uppercase tracking-wider flex items-center gap-2 transition"
            >
              <Mail className="w-3.5 h-3.5 text-gold-400" />
              <span>Email: {officialEmail}</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
