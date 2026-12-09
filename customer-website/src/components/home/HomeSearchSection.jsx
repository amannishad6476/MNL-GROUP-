import React from 'react';
import SmartSearchBar from '../common/SmartSearchBar';
import { Sparkles } from 'lucide-react';

export default function HomeSearchSection() {
  return (
    <section
      className="py-10 sm:py-12 bg-charcoal-950 border-y border-gold-500/20 relative z-30"
      aria-label="Quick Service and Location Finder"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-widest text-gold-400 font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Quick Service & Location Finder</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-warm-50">
            Find Any Home Construction, Design or Local Service Instantly
          </h2>
        </div>

        <SmartSearchBar variant="homepage" showChips />
      </div>
    </section>
  );
}
