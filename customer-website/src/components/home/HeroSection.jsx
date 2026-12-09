import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, PhoneCall, ChevronLeft, ChevronRight, Award, ShieldCheck, Sparkles } from 'lucide-react';
import { useSite } from '../../context/SiteContext';

export default function HeroSection() {
  const { banners, company } = useSite();
  const [currentSlide, setCurrentSlide] = useState(0);

  const activeBanners = banners.filter(b => b.active);

  useEffect(() => {
    if (activeBanners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % activeBanners.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [activeBanners.length]);

  if (!activeBanners.length) return null;

  const current = activeBanners[currentSlide] || activeBanners[0];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 lg:py-32">
      {activeBanners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          }`}
          style={{ transitionProperty: 'opacity, transform' }}
        >
          <img
            src={banner.imageUrl}
            alt={banner.title}
            className="w-full h-full object-cover object-center brightness-95 contrast-[1.03]"
          />
        </div>
      ))}

      {/* Balanced gradient overlay (~35-45% overall tint) so architectural imagery shines clearly while text stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/70 via-charcoal-950/35 to-charcoal-950/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/70 via-charcoal-950/15 to-charcoal-950/30" />
      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-charcoal-950 to-transparent pointer-events-none" />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-charcoal-900/80 border border-gold-500/40 text-gold-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-6 shadow-lg backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-gold-400" />
            <span>Complete Home Construction, Design & Renovation Solutions</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold text-warm-50 leading-[1.1] tracking-tight mb-6 drop-shadow-[0_4px_16px_rgba(0,0,0,0.7)]">
            Building Dreams.{' '}
            <span className="block gold-gradient-text mt-1">Creating Futures.</span>
          </h1>

          <p className="text-warm-100 text-base sm:text-lg md:text-xl font-normal leading-relaxed mb-8 max-w-2xl drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            From plot planning and 3D architectural blueprints to turnkey civil construction, luxury interiors, and full home renovation. Choose individual specialized services or complete turnkey living spaces.
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-12">
            <Link
              to="/services"
              className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-charcoal-950 font-semibold text-sm tracking-wider uppercase flex items-center gap-2.5 gold-glow-btn transition-all duration-300"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="px-7 py-3.5 rounded-xl bg-charcoal-900/80 hover:bg-charcoal-850 border border-gold-500/45 hover:border-gold-400 text-warm-50 font-semibold text-sm tracking-wider uppercase flex items-center gap-2.5 backdrop-blur-md transition-all duration-300 shadow-lg"
            >
              <PhoneCall className="w-4 h-4 text-gold-400" />
              <span>Get Free Consultation</span>
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-gold-500/25 text-xs sm:text-sm">
            <div className="flex items-center gap-2.5 text-warm-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              <ShieldCheck className="w-5 h-5 text-gold-400 shrink-0" />
              <div>
                <p className="font-semibold text-warm-50">Turnkey Quality</p>
                <p className="text-xs text-warm-200">Structural integrity guarantee</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-warm-100 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              <Award className="w-5 h-5 text-gold-400 shrink-0" />
              <div>
                <p className="font-semibold text-warm-50">Precision Planning</p>
                <p className="text-xs text-warm-200">2D/3D BIM architectural design</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 text-warm-100 col-span-2 sm:col-span-1 drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              <Sparkles className="w-5 h-5 text-gold-400 shrink-0" />
              <div>
                <p className="font-semibold text-warm-50">Locked BOQ</p>
                <p className="text-xs text-warm-200">Zero hidden cost surprises</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {activeBanners.length > 1 && (
        <div className="absolute bottom-8 right-8 z-20 hidden md:flex items-center gap-2">
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + activeBanners.length) % activeBanners.length)}
            className="w-10 h-10 rounded-full bg-charcoal-900/80 border border-gold-500/30 text-warm-200 hover:text-gold-400 hover:border-gold-400 flex items-center justify-center transition"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-1.5 px-2">
            {activeBanners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === currentSlide ? 'w-6 bg-gold-400' : 'w-2 bg-charcoal-700'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % activeBanners.length)}
            className="w-10 h-10 rounded-full bg-charcoal-900/80 border border-gold-500/30 text-warm-200 hover:text-gold-400 hover:border-gold-400 flex items-center justify-center transition"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
