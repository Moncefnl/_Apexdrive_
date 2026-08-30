import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, RefreshCw, Car as CarIcon, Sparkles } from 'lucide-react';
import { Car, CarCategory, SearchFilterState } from '../types';
import { CarCard } from './CarCard';
import { useLanguage } from '../context/LanguageContext';

interface FleetGridProps {
  cars: Car[];
  initialFilters?: Partial<SearchFilterState>;
  onViewDetails: (car: Car) => void;
  onBookNow: (car: Car) => void;
}

export const FleetGrid: React.FC<FleetGridProps> = ({
  cars,
  initialFilters,
  onViewDetails,
  onBookNow,
}) => {
  const { t, formatPrice } = useLanguage();

  const [searchQuery, setSearchQuery] = useState(initialFilters?.searchQuery || '');
  const [selectedCategory, setSelectedCategory] = useState<CarCategory>(initialFilters?.category || 'All');
  const [transmission, setTransmission] = useState<'All' | 'Automatic' | 'Manual'>(initialFilters?.transmission || 'All');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-asc' | 'price-desc' | 'rating'>('recommended');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const categories: { id: CarCategory; label: string }[] = [
    { id: 'All', label: t.catAll },
    { id: 'SUV', label: t.catSUV },
    { id: 'Sedan', label: t.catSedan },
    { id: 'Luxury', label: t.catLuxury },
    { id: 'Sports', label: t.catSports },
    { id: 'Electric', label: t.catElectric },
  ];

  // Filtering Logic
  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      // Category
      if (selectedCategory !== 'All' && car.category !== selectedCategory) {
        return false;
      }
      // Transmission
      if (transmission !== 'All' && car.specs.transmission !== transmission) {
        return false;
      }
      // Price
      if (car.dailyRate > maxPrice) {
        return false;
      }
      // Search text
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchName = car.name.toLowerCase().includes(query);
        const matchBrand = car.brand.toLowerCase().includes(query);
        const matchModel = car.model.toLowerCase().includes(query);
        const matchCategory = car.category.toLowerCase().includes(query);
        if (!matchName && !matchBrand && !matchModel && !matchCategory) {
          return false;
        }
      }
      return true;
    });
  }, [cars, selectedCategory, transmission, maxPrice, searchQuery]);

  // Sorting Logic
  const sortedCars = useMemo(() => {
    const list = [...filteredCars];
    if (sortBy === 'price-asc') {
      return list.sort((a, b) => a.dailyRate - b.dailyRate);
    }
    if (sortBy === 'price-desc') {
      return list.sort((a, b) => b.dailyRate - a.dailyRate);
    }
    if (sortBy === 'rating') {
      return list.sort((a, b) => b.rating - a.rating);
    }
    // Default recommended: featured first then highest rating
    return list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }, [filteredCars, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setTransmission('All');
    setMaxPrice(100000);
    setSortBy('recommended');
  };

  return (
    <div id="fleet-page-container" className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Header */}
        <div className="mb-8">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">
            {t.fleetBreadcrumb}
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tight font-['Cairo','Outfit',sans-serif] mt-1">
            {t.fleetTitle}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-2 max-w-2xl">
            {t.fleetSubtitle}
          </p>
        </div>

        {/* Filter Control Bar */}
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs mb-8">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute start-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="fleet-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl ps-10 pe-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
              />
            </div>

            {/* Sort & Filter Toggle Controls */}
            <div className="flex items-center gap-2.5">
              
              {/* Sort Dropdown */}
              <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-xs font-semibold text-slate-700">
                <ArrowUpDown className="w-3.5 h-3.5 text-slate-500" />
                <span className="hidden sm:inline text-slate-500">{t.sortByLabel}:</span>
                <select
                  id="fleet-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent text-slate-800 font-bold focus:outline-none cursor-pointer"
                >
                  <option value="recommended">{t.sortRecommended}</option>
                  <option value="price-asc">{t.sortPriceAsc}</option>
                  <option value="price-desc">{t.sortPriceDesc}</option>
                  <option value="rating">{t.sortRating}</option>
                </select>
              </div>

              {/* Mobile Filter Toggle */}
              <button
                id="mobile-filters-toggle-btn"
                onClick={() => setShowFiltersMobile(!showFiltersMobile)}
                className="lg:hidden flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold transition-colors cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-blue-600" />
                <span>{t.filtersBtn}</span>
              </button>

              {/* Reset Button */}
              <button
                id="reset-filters-btn"
                onClick={handleResetFilters}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                title={t.resetAll}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Expanded Filter Panel (Always visible on Desktop, collapsible on mobile) */}
          <div className={`mt-5 pt-5 border-t border-slate-100 ${showFiltersMobile ? 'block' : 'hidden lg:block'}`}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Category Pills */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-2">{t.carType}</label>
                <div className="flex flex-wrap gap-1.5">
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        selectedCategory === cat.id
                          ? 'bg-blue-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transmission Filter */}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-2">{t.transmission}</label>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setTransmission('All')}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      transmission === 'All'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.transmissionAll}
                  </button>
                  <button
                    onClick={() => setTransmission('Automatic')}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      transmission === 'Automatic'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.transmissionAuto}
                  </button>
                  <button
                    onClick={() => setTransmission('Manual')}
                    className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                      transmission === 'Manual'
                        ? 'bg-blue-600 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {t.transmissionManual}
                  </button>
                </div>
              </div>

              {/* Max Daily Rate Slider (in DZD) */}
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-2">
                  <span>{t.maxDailyRate}</span>
                  <span className="text-blue-600 font-extrabold">{formatPrice(maxPrice)} / {t.day}</span>
                </div>
                <input
                  id="fleet-price-slider"
                  type="range"
                  min={5000}
                  max={100000}
                  step={2000}
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                  <span>{formatPrice(5000)}</span>
                  <span>{formatPrice(100000)}</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-bold text-slate-500">
            {t.showingVehicles} <span className="text-slate-900 font-extrabold">{sortedCars.length}</span> {t.carType}
          </p>
          {(selectedCategory !== 'All' || transmission !== 'All' || searchQuery || maxPrice < 100000) && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-blue-600 hover:underline font-bold cursor-pointer"
            >
              {t.resetAll}
            </button>
          )}
        </div>

        {/* Fleet Grid / Empty State */}
        {sortedCars.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {sortedCars.map((car) => (
              <CarCard
                key={car.id}
                car={car}
                onViewDetails={onViewDetails}
                onBookNow={onBookNow}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto shadow-xs">
            <div className="w-14 h-14 bg-slate-100 text-slate-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <CarIcon className="w-7 h-7" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1 font-['Cairo',sans-serif]">
              {t.noMatchingTitle}
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              {t.noMatchingDesc}
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 cursor-pointer"
            >
              {t.resetAll}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
