import React, { useState } from 'react';
import { Calendar, MapPin, Search, ShieldCheck, Zap, Sparkles, CheckCircle2, ChevronDown, Clock } from 'lucide-react';
import { CarCategory, SearchFilterState } from '../types';
import { RENTAL_LOCATIONS } from '../data/addons';
import { useLanguage } from '../context/LanguageContext';

interface QuickSearchHeroProps {
  onSearch: (filters: Partial<SearchFilterState>) => void;
  onExploreFleet: () => void;
}

export const QuickSearchHero: React.FC<QuickSearchHeroProps> = ({ onSearch, onExploreFleet }) => {
  const { t, language } = useLanguage();

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 3);
  const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

  const [pickupLocation, setPickupLocation] = useState(RENTAL_LOCATIONS[0].name);
  const [dropoffLocation, setDropoffLocation] = useState(RENTAL_LOCATIONS[0].name);
  const [pickupDate, setPickupDate] = useState(todayStr);
  const [dropoffDate, setDropoffDate] = useState(tomorrowStr);
  const [category, setCategory] = useState<CarCategory>('All');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({
      pickupLocation,
      dropoffLocation,
      pickupDate,
      dropoffDate,
      category,
    });
  };

  const categories: { id: CarCategory; label: string }[] = [
    { id: 'All', label: t.catAll },
    { id: 'SUV', label: t.catSUV },
    { id: 'Sedan', label: t.catSedan },
    { id: 'Luxury', label: t.catLuxury },
    { id: 'Sports', label: t.catSports },
    { id: 'Electric', label: t.catElectric },
  ];

  return (
    <section id="hero-section" className="relative bg-slate-950 text-white overflow-hidden py-14 lg:py-20">
      {/* Background Graphic Elements */}
      <div className="absolute inset-0 opacity-25">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Car Rental"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center filter brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-950/85 to-slate-950"></div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute -top-32 start-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/20 blur-[130px] rounded-full pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Copy / Badge / Headline */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-bold mb-6 tracking-wide backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.heroBadge}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight mb-4 font-['Cairo','Outfit',sans-serif]">
            {t.heroTitle1}{' '}
            <span className="text-blue-500 inline-block">
              {t.heroTitleHighlight}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
            {t.heroSubtitle}
          </p>

          {/* Quick Value Props in Hero */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-6 text-xs text-slate-300 font-medium">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.heroFeature1}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.heroFeature2}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{t.heroFeature3}</span>
            </div>
          </div>
        </div>

        {/* Quick Booking Search Bar Container */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white text-slate-900 rounded-3xl p-5 sm:p-7 shadow-2xl border border-slate-100/90 relative backdrop-blur-xl">
            
            {/* Category Quick Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-5 border-b border-slate-100 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    category === cat.id
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/20'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200/70'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Form Inputs */}
            <form onSubmit={handleSearchSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                
                {/* Pick-up Location */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.pickupLocation}</span>
                  </label>
                  <div className="relative">
                    <select
                      id="hero-pickup-location"
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white appearance-none cursor-pointer"
                    >
                      {RENTAL_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Drop-off Location */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.dropoffLocation}</span>
                  </label>
                  <div className="relative">
                    <select
                      id="hero-dropoff-location"
                      value={dropoffLocation}
                      onChange={(e) => setDropoffLocation(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white appearance-none cursor-pointer"
                    >
                      {RENTAL_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-slate-400 absolute end-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                {/* Pick-up Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.pickupDate}</span>
                  </label>
                  <input
                    id="hero-pickup-date"
                    type="date"
                    min={todayStr}
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white cursor-pointer"
                  />
                </div>

                {/* Drop-off Date */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-600 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-blue-600" />
                    <span>{t.dropoffDate}</span>
                  </label>
                  <input
                    id="hero-dropoff-date"
                    type="date"
                    min={pickupDate || todayStr}
                    value={dropoffDate}
                    onChange={(e) => setDropoffDate(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white cursor-pointer"
                  />
                </div>

              </div>

              {/* Submit CTA */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-xs text-slate-500 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t.instantConfirmation}</span>
                </div>

                <button
                  id="hero-search-submit-btn"
                  type="submit"
                  className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-full text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 cursor-pointer"
                >
                  <Search className="w-4 h-4 stroke-[2.5]" />
                  <span>{t.searchCarsBtn}</span>
                </button>
              </div>
            </form>

          </div>

          {/* Quick link below search bar */}
          <div className="text-center mt-4">
            <button
              id="hero-view-fleet-link"
              onClick={onExploreFleet}
              className="text-xs font-semibold text-slate-400 hover:text-white transition-colors underline underline-offset-4 cursor-pointer"
            >
              {t.viewAllFleetModels}
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
