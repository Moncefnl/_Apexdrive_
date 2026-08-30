import React, { useState } from 'react';
import { Car, CarCategory } from '../types';
import { CarCard } from './CarCard';
import { Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FeaturedCarsProps {
  cars: Car[];
  onViewDetails: (car: Car) => void;
  onBookNow: (car: Car) => void;
  onViewAllFleet: () => void;
}

export const FeaturedCars: React.FC<FeaturedCarsProps> = ({
  cars,
  onViewDetails,
  onBookNow,
  onViewAllFleet,
}) => {
  const [activeCategory, setActiveCategory] = useState<CarCategory>('All');
  const { t } = useLanguage();

  const categories: { id: CarCategory; label: string }[] = [
    { id: 'All', label: t.catAll },
    { id: 'SUV', label: t.catSUV },
    { id: 'Sedan', label: t.catSedan },
    { id: 'Luxury', label: t.catLuxury },
    { id: 'Sports', label: t.catSports },
    { id: 'Electric', label: t.catElectric },
  ];

  const featuredCars = cars.filter((car) => {
    if (!car.featured) return false;
    if (activeCategory === 'All') return true;
    return car.category === activeCategory;
  });

  return (
    <section id="featured-cars-section" className="py-16 bg-slate-50 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold mb-3 border border-blue-200/60">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.featuredBadge}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight font-['Cairo','Outfit',sans-serif]">
              {t.featuredTitle}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
              {t.featuredSubtitle}
            </p>
          </div>

          {/* View All CTA */}
          <button
            id="featured-view-all-btn"
            onClick={onViewAllFleet}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 hover:border-blue-600 bg-white hover:bg-blue-50 text-slate-800 hover:text-blue-700 text-xs font-bold transition-all shadow-2xs group cursor-pointer"
          >
            <span>{t.exploreAllFleetBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {featuredCars.map((car) => (
            <CarCard
              key={car.id}
              car={car}
              onViewDetails={onViewDetails}
              onBookNow={onBookNow}
            />
          ))}
        </div>

        {/* Mobile View All CTA */}
        <div className="mt-8 text-center md:hidden">
          <button
            id="featured-mobile-view-all-btn"
            onClick={onViewAllFleet}
            className="w-full py-3 rounded-full bg-white border border-slate-300 text-slate-800 font-bold text-xs shadow-xs"
          >
            {t.exploreAllFleetBtn}
          </button>
        </div>

      </div>
    </section>
  );
};
