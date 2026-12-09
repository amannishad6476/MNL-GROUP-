import React, { useState, useMemo, useEffect } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  MapPin,
  Layers,
  Briefcase,
  Image as ImageIcon,
  FileText,
  SlidersHorizontal,
  Phone,
  MessageCircle,
  Mail,
  Sparkles
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import SmartSearchBar from '../components/common/SmartSearchBar';
import ImageWithFallback from '../components/common/ImageWithFallback';
import { useSite } from '../context/SiteContext';
import { searchWebsite } from '../utils/searchEngine';
import { ServiceIcon } from './ServiceDetailPage';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const siteData = useSite();
  const { services, company } = siteData;

  const query = searchParams.get('q') || '';
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
    setActiveTab('All');
  }, [query]);

  const allResults = useMemo(() => {
    if (!query.trim()) return [];
    return searchWebsite(query, siteData, 40);
  }, [query, siteData]);

  const tabFiltered = useMemo(() => {
    if (activeTab === 'All') return allResults;
    if (activeTab === 'Services') {
      return allResults.filter((r) => r.type === 'Service' || r.type === 'Service Category');
    }
    if (activeTab === 'Locations') {
      return allResults.filter((r) => r.type === 'Location');
    }
    if (activeTab === 'Portfolio') {
      return allResults.filter((r) => r.type === 'Project' || r.type === 'Gallery');
    }
    return allResults;
  }, [allResults, activeTab]);

  const counts = useMemo(() => ({
    All: allResults.length,
    Services: allResults.filter((r) => r.type === 'Service' || r.type === 'Service Category').length,
    Locations: allResults.filter((r) => r.type === 'Location').length,
    Portfolio: allResults.filter((r) => r.type === 'Project' || r.type === 'Gallery').length,
  }), [allResults]);

  const cleanPhone = company.phone ? company.phone.replace(/[^0-9+]/g, '') : '+917668415684';
  const cleanWhatsApp = company.whatsapp ? company.whatsapp.replace(/[^0-9]/g, '') : '918303719864';
  const officialEmail = company.email || 'amannishad6476@gmail.com';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Search', url: '/search' },
  ];

  const handleCardNavigate = (url) => {
    if (url.includes('#')) {
      const [basePath, hash] = url.split('#');
      navigate(basePath || '/');
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      navigate(url);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-charcoal-950 min-h-screen">
      {/* Dynamic search pages must use noindex, follow */}
      <SeoHead
        title={query ? `Search: ${query} | ${company.name}` : `Search Services & Locations | ${company.name}`}
        description="Search MNL GROUP home construction, architectural design, interior design, renovation services, and serviceable locations in Lucknow & Uttar Pradesh."
        canonicalPath="/search"
        robots="noindex, follow"
      />

      {/* Search Header */}
      <div className="relative py-14 bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="flex justify-center">
            <Breadcrumbs items={breadcrumbItems} />
          </div>

          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold tracking-widest uppercase">
              <Search className="w-3.5 h-3.5" />
              <span>Site Search</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-warm-50">
              {query ? (
                <>
                  Results for <span className="gold-gradient-text">&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                <>
                  Find Your <span className="gold-gradient-text">Home Solution</span>
                </>
              )}
            </h1>
          </div>

          <SmartSearchBar variant="page" initialQuery={query} showChips />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        {query.trim() ? (
          <>
            {/* Tabs & Count */}
            {allResults.length > 0 && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-charcoal-800 pb-4">
                <div className="flex items-center gap-2 flex-wrap">
                  {['All', 'Services', 'Locations', 'Portfolio'].map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition ${
                        activeTab === tab
                          ? 'bg-gold-500 text-charcoal-950 shadow-gold-glow'
                          : 'bg-charcoal-900 text-warm-300 hover:text-gold-400 border border-charcoal-800'
                      }`}
                    >
                      {tab} ({counts[tab]})
                    </button>
                  ))}
                </div>

                <span className="text-xs text-warm-400">
                  Showing <strong className="text-gold-400">{tabFiltered.length}</strong> genuine matches
                </span>
              </div>
            )}

            {/* Results Grid or Helpful Empty State */}
            {tabFiltered.length === 0 ? (
              <div className="space-y-12">
                <div className="p-8 sm:p-10 rounded-3xl bg-charcoal-900 border border-charcoal-800 text-center max-w-2xl mx-auto space-y-4">
                  <Sparkles className="w-10 h-10 text-gold-400 mx-auto opacity-80" />
                  <h2 className="text-2xl font-serif font-bold text-warm-50">
                    No Results Found for &ldquo;{query}&rdquo;
                  </h2>
                  <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
                    We couldn&apos;t find an exact match for your query on our website. Try searching for a broader discipline (such as &ldquo;Construction&rdquo;, &ldquo;Modular Kitchen&rdquo;, &ldquo;Painting&rdquo;, or &ldquo;Lucknow&rdquo;) or contact our team directly for custom home requirements.
                  </p>

                  <div className="pt-3 flex flex-wrap justify-center gap-3">
                    <a
                      href={`tel:${cleanPhone}`}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-charcoal-950 font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Advisory</span>
                    </a>
                    <a
                      href={`https://wa.me/${cleanWhatsApp}?text=${encodeURIComponent(
                        `Hello MNL GROUP! I searched for "${query}" on your website and would like to know if you offer this service.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 fill-current" />
                      <span>Ask on WhatsApp</span>
                    </a>
                    <a
                      href={`mailto:${officialEmail}?subject=${encodeURIComponent(`Enquiry regarding ${query}`)}`}
                      className="px-5 py-2.5 rounded-xl bg-charcoal-850 border border-gold-500/40 text-warm-200 hover:text-gold-400 font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-gold-400" />
                      <span>Email Us</span>
                    </a>
                  </div>
                </div>

                {/* Suggest Related Real Services when no match exists */}
                <div className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold">
                      Explore Popular Solutions
                    </span>
                    <h3 className="text-2xl font-serif font-bold text-warm-50 mt-1">
                      Suggested Core Services from MNL GROUP
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.slice(0, 6).map((srv) => (
                      <Link
                        key={srv.id}
                        to={`/services/${srv.slug}`}
                        className="p-6 rounded-2xl bg-charcoal-900 border border-charcoal-800 hover:border-gold-500/50 transition flex flex-col justify-between group space-y-4"
                      >
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                            Category {srv.categoryCode} • {srv.categoryName}
                          </span>
                          <h4 className="text-lg font-serif font-bold text-warm-50 group-hover:text-gold-400 transition mt-1">
                            {srv.title}
                          </h4>
                          <p className="text-xs text-warm-400 line-clamp-2 mt-1.5">{srv.shortDesc}</p>
                        </div>
                        <div className="pt-3 border-t border-charcoal-800 text-xs text-gold-400 font-semibold flex items-center justify-between">
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tabFiltered.map((item) => (
                  <div
                    key={item.id}
                    className="group bg-charcoal-900 rounded-2xl border border-charcoal-800 hover:border-gold-500/50 transition-all duration-300 overflow-hidden flex flex-col justify-between shadow-xl hover:-translate-y-1"
                  >
                    <div>
                      {item.image ? (
                        <div className="relative h-44 w-full overflow-hidden bg-charcoal-850">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/65 via-transparent to-transparent" />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-charcoal-950/85 border border-gold-500/30 text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                            {item.type}
                          </span>
                        </div>
                      ) : (
                        <div className="p-6 pb-0 flex items-center justify-between">
                          <div className="w-11 h-11 rounded-xl bg-charcoal-850 border border-gold-500/30 text-gold-400 flex items-center justify-center group-hover:bg-gold-500 group-hover:text-charcoal-950 transition">
                            {item.type === 'Location' ? (
                              <MapPin className="w-5 h-5" />
                            ) : item.type === 'Tool' ? (
                              <SlidersHorizontal className="w-5 h-5" />
                            ) : item.icon ? (
                              <ServiceIcon name={item.icon} className="w-5 h-5" />
                            ) : (
                              <FileText className="w-5 h-5" />
                            )}
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-charcoal-850 border border-gold-500/30 text-[10px] uppercase tracking-wider text-gold-400 font-semibold">
                            {item.type}
                          </span>
                        </div>
                      )}

                      <div className="p-6 space-y-2">
                        <span className="text-[11px] uppercase tracking-wider text-gold-400 font-medium block">
                          {item.subtitle}
                        </span>
                        <h2 className="text-lg font-serif font-bold text-warm-50 group-hover:text-gold-400 transition">
                          {item.title}
                        </h2>
                        <p className="text-xs text-warm-300 line-clamp-3 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0">
                      <button
                        type="button"
                        onClick={() => handleCardNavigate(item.url)}
                        className="w-full py-3 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-warm-200 hover:text-charcoal-950 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* Default state when landing on /search with no ?q= */
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-2xl font-serif font-bold text-warm-50">
                Browse Core Services & Service Locations
              </h2>
              <p className="text-xs sm:text-sm text-warm-300 mt-1">
                Start typing above or select a popular home construction, design, or Lucknow locality option.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.slice(0, 6).map((srv) => (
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
                      {srv.title}
                    </h3>
                    <p className="text-xs text-warm-400 line-clamp-2 mt-1.5">{srv.shortDesc}</p>
                  </div>
                  <div className="pt-3 border-t border-charcoal-800 text-xs text-gold-400 font-semibold flex items-center justify-between">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
