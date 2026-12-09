import React from 'react';
import { Instagram, ArrowUpRight } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export default function InstagramSection() {
  const { socialLinks } = useSite();
  const ig = (socialLinks || []).find(s => s.id === 'instagram' && s.active);
  const igUrl = ig?.url || 'https://www.instagram.com/mnl.group/';
  const igHandle = ig?.handle || '@mnl.group';

  return (
    <section className="py-12 bg-charcoal-950 border-t border-charcoal-800 relative overflow-hidden" id="instagram">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-charcoal-900 via-charcoal-850 to-charcoal-900 border border-gold-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 border border-gold-500/45 text-gold-400 flex items-center justify-center shrink-0 shadow-gold-glow/30">
              <Instagram className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-widest text-gold-400 font-semibold block">
                Follow Us on Instagram
              </span>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-warm-50">
                Connect with MNL GROUP ({igHandle})
              </h2>
              <p className="text-xs text-warm-300 mt-0.5">
                Explore architectural concepts, interior styling ideas, and design updates on our official Instagram page.
              </p>
            </div>
          </div>

          <a
            href={igUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-bold text-xs uppercase tracking-wider shrink-0 flex items-center justify-center gap-2 gold-glow-btn transition-all duration-300 hover:-translate-y-0.5"
          >
            <Instagram className="w-4 h-4" />
            <span>Follow {igHandle}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
