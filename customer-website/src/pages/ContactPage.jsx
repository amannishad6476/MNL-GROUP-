import React from 'react';
import { Link } from 'react-router-dom';
import ContactSection from '../components/home/ContactSection';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import { useSite } from '../context/SiteContext';
import { buildBreadcrumbSchema, buildLocalBusinessSchema, SITE_BASE_URL } from '../utils/schema';
import { MapPin, Mail, Phone, MessageCircle, ArrowRight, Instagram, Linkedin } from 'lucide-react';

export default function ContactPage() {
  const { company, socialLinks } = useSite();

  const cleanPhone = company.phone ? company.phone.replace(/[^0-9+]/g, '') : '+917668415684';
  const cleanWhatsApp = company.whatsapp ? company.whatsapp.replace(/[^0-9]/g, '') : '918303719864';
  const officialEmail = company.email || 'amannishad6476@gmail.com';
  const instagram = (socialLinks || []).find(s => s.id === 'instagram');
  const igUrl = instagram?.url || 'https://www.instagram.com/mnl.group/';
  const igHandle = instagram?.handle || '@mnl.group';
  const linkedin = (socialLinks || []).find(s => s.id === 'linkedin');
  const liUrl = linkedin?.url || 'https://www.linkedin.com/in/aman-nishad-b17a09343/';

  const breadcrumbItems = [
    { name: 'Home', url: '/' },
    { name: 'Contact', url: '/contact' },
  ];

  return (
    <div className="pt-28 pb-16 bg-charcoal-950 min-h-screen">
      <SeoHead
        title="Contact MNL GROUP | Free Construction & Design Consultation in Lucknow, UP"
        description="Contact MNL GROUP in Lucknow, Uttar Pradesh. Call +91 76684 15684, WhatsApp +91 83037 19864, or email amannishad6476@gmail.com for house construction, 3D design & interiors."
        keywords="Contact MNL GROUP, House Construction Consultation Lucknow, Interior Designer Contact Lucknow, Builders Email Lucknow"
        canonicalPath="/contact"
        schemas={[
          buildBreadcrumbSchema(breadcrumbItems),
          buildLocalBusinessSchema(company, ['Lucknow', 'Kanpur', 'Barabanki', 'Ayodhya', 'Uttar Pradesh']),
        ]}
      />

      <div className="relative py-16 bg-charcoal-900 border-b border-charcoal-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-6 flex justify-center">
            <Breadcrumbs items={breadcrumbItems} />
          </div>
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-semibold tracking-widest uppercase mb-4">
              Consultation & Estimations
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-warm-50">
              Contact <span className="gold-gradient-text">{company.name}</span>
            </h1>
            <p className="mt-4 text-warm-300 text-base md:text-lg max-w-2xl mx-auto">
              Schedule an architectural consultation, request an itemized BOQ estimate, or discuss your home construction & renovation project across Lucknow and Uttar Pradesh.
            </p>
          </div>
        </div>
      </div>

      <ContactSection />

      {/* Truthful Regional Coverage Card (Zero fabricated street address) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="rounded-3xl bg-charcoal-900 border border-charcoal-800 overflow-hidden shadow-2xl">
          <div className="p-6 sm:p-8 border-b border-charcoal-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-widest text-gold-400 font-semibold block mb-1">
                Service Coverage & Operations Base
              </span>
              <h2 className="text-xl font-serif font-bold text-warm-50">
                Serving Lucknow & Serviceable Districts of Uttar Pradesh
              </h2>
              <p className="text-xs text-warm-300 mt-1">
                {company.address} • {company.workingHours}
              </p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <Link
                to="/lucknow"
                className="px-4 py-2 rounded-lg bg-charcoal-850 hover:bg-charcoal-800 border border-gold-500/30 text-gold-400 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <span>Lucknow Localities</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                to="/locations"
                className="px-4 py-2 rounded-lg bg-charcoal-850 hover:bg-charcoal-800 border border-charcoal-700 text-warm-200 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <span>UP Service Areas</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="relative py-12 px-6 bg-charcoal-850 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#c5a059_1px,transparent_1px)] [background-size:18px_18px]" />
            <div className="relative z-10 text-center max-w-2xl space-y-4">
              <div className="w-12 h-12 rounded-full bg-gold-500/20 border border-gold-400 text-gold-400 flex items-center justify-center mx-auto shadow-gold-glow">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-serif font-bold text-warm-50">
                Direct Advisory Channels
              </h3>
              <p className="text-xs sm:text-sm text-warm-300 leading-relaxed">
                Reach out directly via phone, WhatsApp, or email to arrange an on-site plot visit or design briefing in Lucknow and surrounding UP cities.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`tel:${cleanPhone}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 border border-gold-500/40 text-warm-100 hover:text-gold-400 text-xs font-semibold transition"
                >
                  <Phone className="w-3.5 h-3.5 text-gold-400" />
                  <span>{company.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${cleanWhatsApp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp: {company.whatsapp}</span>
                </a>
                <a
                  href={`mailto:${officialEmail}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-charcoal-700 border border-gold-500/40 text-warm-100 hover:text-gold-400 text-xs font-semibold transition"
                >
                  <Mail className="w-3.5 h-3.5 text-gold-400" />
                  <span>{officialEmail}</span>
                </a>
                <a
                  href={igUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-gold-500/15 border border-gold-500/40 hover:border-gold-400 text-warm-100 hover:text-gold-300 text-xs font-semibold transition hover:-translate-y-0.5"
                >
                  <Instagram className="w-3.5 h-3.5 text-gold-400" />
                  <span>Instagram: {igHandle}</span>
                </a>
                <a
                  href={liUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-charcoal-800 hover:bg-gold-500/15 border border-gold-500/40 hover:border-gold-400 text-warm-100 hover:text-gold-300 text-xs font-semibold transition hover:-translate-y-0.5"
                >
                  <Linkedin className="w-3.5 h-3.5 text-gold-400" />
                  <span>LinkedIn Profile</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
