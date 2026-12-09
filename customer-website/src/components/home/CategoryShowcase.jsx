import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionTitle from '../common/SectionTitle';
import CategoryCard from '../common/CategoryCard';
import { useSite } from '../../context/SiteContext';

export default function CategoryShowcase() {
  const { serviceCategories } = useSite();

  return (
    <section className="py-20 md:py-28 bg-charcoal-900 relative overflow-hidden" id="categories">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          badge="13 Master Disciplines"
          title="Explore Our Core Service Categories"
          subtitle="Organized into 13 engineering and architectural disciplines (A through M), covering every phase of your property from ground foundation to bespoke interior furnishing."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 items-stretch">
          {serviceCategories.map((cat) => (
            <CategoryCard
              key={cat.id}
              category={cat}
              to={`/services?cat=${encodeURIComponent(cat.name)}`}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-charcoal-800 hover:bg-gold-500 text-warm-100 hover:text-charcoal-950 font-semibold text-xs tracking-wider uppercase border border-charcoal-700 hover:border-gold-500 transition duration-300"
          >
            <span>View All Detailed Services Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
