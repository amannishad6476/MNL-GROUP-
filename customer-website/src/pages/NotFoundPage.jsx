import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass, Home, MapPin, Phone } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { useSite } from '../context/SiteContext';

export default function NotFoundPage() {
  const { company } = useSite();

  return (
    <div className="pt-32 pb-24 bg-charcoal-950 min-h-[75vh] flex flex-col items-center justify-center text-center px-4">
      <SeoHead
        title={`404 Page Not Found | ${company.name}`}
        description="The requested page could not be found. Return to MNL GROUP home construction, architectural design, and interior services."
        canonicalPath="/404"
        robots="noindex, follow"
      />

      <div className="max-w-xl p-8 sm:p-10 rounded-3xl bg-charcoal-900 border border-gold-500/30 space-y-6 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-400 text-xs font-bold uppercase tracking-widest">
          Error 404
        </div>

        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-warm-50">
          Page Not Found
        </h1>

        <p className="text-sm text-warm-300 leading-relaxed">
          The link you followed may be outdated or moved during our recent platform upgrade. Explore MNL GROUP&apos;s home construction, architectural design, and interior solutions below.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Link
            to="/"
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <Home className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>

          <Link
            to="/services"
            className="px-5 py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 hover:text-gold-400 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <Compass className="w-4 h-4 text-gold-400" />
            <span>Explore Services</span>
          </Link>

          <Link
            to="/lucknow"
            className="px-5 py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 hover:text-gold-400 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <MapPin className="w-4 h-4 text-gold-400" />
            <span>Lucknow Coverage</span>
          </Link>

          <Link
            to="/contact"
            className="px-5 py-3 rounded-xl bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 hover:text-gold-400 font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition"
          >
            <Phone className="w-4 h-4 text-gold-400" />
            <span>Contact Advisory</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
