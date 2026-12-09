import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ServiceIcon } from '../../pages/ServiceDetailPage';

const DOMAIN_META = {
  A: {
    groupLabel: 'Structural & Civil',
    topAccent: 'from-gold-500/70 via-gold-400/40 to-transparent',
    badgeClass: 'text-gold-300 border-gold-500/35 bg-gold-500/10',
  },
  B: {
    groupLabel: 'Design & Planning',
    topAccent: 'from-gold-400/70 via-gold-300/40 to-transparent',
    badgeClass: 'text-gold-200 border-gold-400/35 bg-gold-400/10',
  },
  C: {
    groupLabel: 'Luxury Interiors',
    topAccent: 'from-gold-300/65 via-gold-500/35 to-transparent',
    badgeClass: 'text-gold-200 border-gold-300/35 bg-gold-300/10',
  },
  D: {
    groupLabel: 'Facade & Exterior',
    topAccent: 'from-gold-500/65 via-gold-600/35 to-transparent',
    badgeClass: 'text-gold-300 border-gold-500/35 bg-gold-500/10',
  },
  E: {
    groupLabel: 'Finishes & Coatings',
    topAccent: 'from-gold-600/70 via-gold-500/35 to-transparent',
    badgeClass: 'text-gold-300 border-gold-600/40 bg-gold-600/10',
  },
  F: {
    groupLabel: 'Modular Kitchens',
    topAccent: 'from-gold-300/65 via-gold-500/35 to-transparent',
    badgeClass: 'text-gold-200 border-gold-300/35 bg-gold-300/10',
  },
  G: {
    groupLabel: 'Custom Woodwork',
    topAccent: 'from-gold-500/65 via-gold-400/35 to-transparent',
    badgeClass: 'text-gold-300 border-gold-500/35 bg-gold-500/10',
  },
  H: {
    groupLabel: 'Ceiling & Lighting',
    topAccent: 'from-gold-400/65 via-gold-200/35 to-transparent',
    badgeClass: 'text-gold-200 border-gold-400/35 bg-gold-400/10',
  },
  I: {
    groupLabel: 'Electrical Systems',
    topAccent: 'from-gold-600/70 via-gold-400/35 to-transparent',
    badgeClass: 'text-gold-300 border-gold-600/40 bg-gold-600/10',
  },
  J: {
    groupLabel: 'Plumbing & Sanitary',
    topAccent: 'from-gold-600/70 via-gold-500/35 to-transparent',
    badgeClass: 'text-gold-300 border-gold-600/40 bg-gold-600/10',
  },
  K: {
    groupLabel: 'Moisture Defense',
    topAccent: 'from-gold-500/70 via-gold-600/40 to-transparent',
    badgeClass: 'text-gold-300 border-gold-500/35 bg-gold-500/10',
  },
  L: {
    groupLabel: 'Surface & Stone',
    topAccent: 'from-gold-400/65 via-gold-500/35 to-transparent',
    badgeClass: 'text-gold-200 border-gold-400/35 bg-gold-400/10',
  },
  M: {
    groupLabel: 'Turnkey Remodel',
    topAccent: 'from-gold-500/75 via-gold-300/40 to-transparent',
    badgeClass: 'text-gold-300 border-gold-500/40 bg-gold-500/15',
  },
};

export default function CategoryCard({ category, onClick, to }) {
  const domain = DOMAIN_META[category.code] || DOMAIN_META.A;

  const cardInner = (
    <div className="relative h-full flex flex-col justify-between p-6 sm:p-7 rounded-2xl bg-charcoal-850/95 border border-charcoal-700/90 group-hover:border-gold-500/65 transition-all duration-300 ease-out group-hover:-translate-y-1.5 group-hover:shadow-[0_16px_36px_-12px_rgba(0,0,0,0.65),0_0_24px_-8px_rgba(197,160,89,0.22)] overflow-hidden">
      {/* Subtle Top Gold Hairline Accent */}
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${domain.topAccent} opacity-55 group-hover:opacity-100 transition-opacity duration-300`}
      />

      <div className="flex-1 flex flex-col">
        {/* Icon + Domain Tag + A-M Label */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 border border-gold-500/45 text-gold-300 flex items-center justify-center group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-charcoal-950 group-hover:scale-105 transition-all duration-300 shadow-sm shrink-0">
            <ServiceIcon name={category.icon} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[10px] uppercase tracking-wider text-warm-400 font-medium hidden sm:inline truncate">
              {domain.groupLabel}
            </span>
            <span
              className={`min-w-[2rem] h-8 px-2 rounded-lg border font-serif font-extrabold text-sm flex items-center justify-center shrink-0 transition-colors ${domain.badgeClass}`}
              title={`Category ${category.code}`}
            >
              {category.code}
            </span>
          </div>
        </div>

        {/* Heading & Full Readable Description */}
        <div className="mb-5">
          <h3 className="text-lg sm:text-[19px] font-serif font-bold text-warm-50 group-hover:text-gold-300 transition-colors leading-snug">
            {category.name}
          </h3>
          <p className="text-[13px] text-warm-200/95 mt-2.5 leading-relaxed">
            {category.shortDesc}
          </p>
        </div>

        {/* Sub-service Tags */}
        <div className="mt-auto pt-4 border-t border-charcoal-750">
          <span className="text-[11px] text-warm-400 uppercase tracking-wider block mb-2.5 font-semibold">
            Includes:
          </span>
          <div className="flex flex-wrap gap-2">
            {category.subServices.slice(0, 3).map((sub, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-charcoal-900/95 text-[11px] font-medium text-warm-100 border border-charcoal-700/80 group-hover:border-gold-500/25 transition-colors"
              >
                {sub}
              </span>
            ))}
            {category.subServices.length > 3 && (
              <span className="px-2.5 py-1 rounded-lg bg-gold-500/10 border border-gold-500/25 text-[11px] font-semibold text-gold-300">
                +{category.subServices.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer Action */}
      <div className="mt-6 pt-4 border-t border-charcoal-750/70 flex items-center justify-between text-xs text-gold-400 group-hover:text-gold-300 font-semibold">
        <span>View Category Details</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
      </div>
    </div>
  );

  if (to) {
    return (
      <Link to={to} className="block h-full group focus:outline-none">
        {cardInner}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className="block w-full h-full text-left group focus:outline-none"
    >
      {cardInner}
    </button>
  );
}
