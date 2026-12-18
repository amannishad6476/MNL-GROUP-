import React from 'react';
import HeroSection from '../components/home/HeroSection';
import HomeSearchSection from '../components/home/HomeSearchSection';
import AboutPreview from '../components/home/AboutPreview';
import CompleteHomeSolutions from '../components/home/CompleteHomeSolutions';
import CategoryShowcase from '../components/home/CategoryShowcase';
import ProjectsSection from '../components/home/ProjectsSection';
import ArchitectureShowcase from '../components/home/ArchitectureShowcase';
import InteriorShowcase from '../components/home/InteriorShowcase';
import ConstructionRenovationShowcase from '../components/home/ConstructionRenovationShowcase';
import WhyChooseUs from '../components/home/WhyChooseUs';
import WorkingProcess from '../components/home/WorkingProcess';
import BuildYourHome from '../components/home/BuildYourHome';
import CustomerReviews from '../components/home/CustomerReviews';
import FaqSection from '../components/home/FaqSection';
import InstagramSection from '../components/home/InstagramSection';
import ContactSection from '../components/home/ContactSection';
import SeoHead from '../components/common/SeoHead';
import DataStatusBanner from '../components/common/DataStatusBanner';
import { useSite } from '../context/SiteContext';
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildLocalBusinessSchema,
  buildFaqSchema
} from '../utils/schema';

export default function HomePage() {
  const { seo, company, socialLinks, faqs } = useSite();

  return (
    <div className="space-y-0">
      <SeoHead
        title={seo?.metaTitle}
        description={seo?.metaDescription}
        keywords={seo?.keywords}
        canonicalPath="/"
        ogImage={seo?.ogImage}
        schemas={[
          buildOrganizationSchema(company, socialLinks),
          buildWebSiteSchema(company),
          buildLocalBusinessSchema(company, ['Lucknow', 'Kanpur', 'Barabanki', 'Ayodhya', 'Uttar Pradesh']),
          buildFaqSchema(faqs),
        ]}
      />
      {/* 1. Hero Carousel & Tagline */}
      <HeroSection />

      {/* Live API Sync Status / Error Retry Banner (only visible when loading/errored) */}
      <DataStatusBanner />

      {/* Quick Smart Search Finder */}
      <HomeSearchSection />

      {/* 2. Trust & Introduction */}
      <AboutPreview />

      {/* 3. Complete Home Solutions Section (Individual, Multiple, or Turnkey) */}
      <CompleteHomeSolutions />

      {/* 4. 13 Master Service Categories (A through M) */}
      <CategoryShowcase />

      {/* 5. Featured Projects Showcase */}
      <ProjectsSection />

      {/* 6. Architecture & 3D Design Deep Dive */}
      <ArchitectureShowcase />

      {/* 7. Interior Elegance & Modular Kitchens Showcase */}
      <InteriorShowcase />

      {/* 8. Civil Construction & Renovation Showcase */}
      <ConstructionRenovationShowcase />

      {/* 9. Why Choose MNL GROUP (Standards & Guarantees) */}
      <WhyChooseUs />

      {/* 10. Our Working Process (5 Milestone Stages) */}
      <WorkingProcess />

      {/* 11. "Build Your Home With MNL GROUP" Multi-Service Selector */}
      <BuildYourHome />

      {/* 12. Client Reviews (Clearly Marked Sample Formats) */}
      <CustomerReviews />

      {/* 13. Frequently Asked Questions */}
      <FaqSection />

      {/* Official Instagram Strip */}
      <InstagramSection />

      {/* 14. Contact & Consultation Section */}
      <ContactSection />
    </div>
  );
}
