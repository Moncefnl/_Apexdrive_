import React from 'react';
import { Users, Fuel, Gauge, Snowflake, Shield, Star, ArrowRight, Eye, Zap } from 'lucide-react';
import { Car } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CarCardProps {
  car: Car;
  onViewDetails: (car: Car) => void;
  onBookNow: (car: Car) => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onViewDetails, onBookNow }) => {
  const { t, formatPrice, language } = useLanguage();

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'SUV': return language === 'ar' ? 'دفع رباعي SUV' : 'SUV 4x4';
      case 'Sedan': return language === 'ar' ? 'سيدان مريحة' : 'Comfort Sedan';
      case 'Luxury': return language === 'ar' ? 'فاخرة VIP' : 'Executive Luxury';
      case 'Sports': return language === 'ar' ? 'رياضية خارقة' : 'Sports Coupe';
      case 'Electric': return language === 'ar' ? 'كهربائية 100%' : '100% Electric';
      default: return category;
    }
  };

  const getTransmissionLabel = (trans: string) => {
    if (language === 'ar') {
      return trans === 'Automatic' ? 'أوتوماتيك' : 'يدوي';
    }
    return trans;
  };

  const getFuelLabel = (fuel: string) => {
    if (language === 'ar') {
      switch (fuel) {
        case 'Petrol': return 'بنزين';
        case 'Diesel': return 'مازوت (ديزل)';
        case 'Electric': return 'كهرباء';
        case 'Hybrid': return 'هجين';
        default: return fuel;
      }
    }
    return fuel;
  };

  const savings = car.originalRate ? car.originalRate - car.dailyRate : 0;

  return (
    <div
      id={`car-card-${car.id}`}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between hover:-translate-y-1"
    >
      <div>
        {/* Image Container with Badges */}
        <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-950">
          <img
            src={car.images[0]}
            alt={car.name}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60"></div>

          {/* Category Badge */}
          <div className="absolute top-3 start-3 flex items-center gap-1.5 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/95 backdrop-blur-md text-slate-800 border border-slate-200/80 shadow-xs">
              {getCategoryLabel(car.category)}
            </span>
            {car.tag && (
              <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-600 text-white shadow-xs flex items-center gap-1">
                <Zap className="w-3 h-3 fill-white" />
                {car.tag}
              </span>
            )}
          </div>

          {/* Rating Badge */}
          <div className="absolute top-3 end-3 flex items-center gap-1 bg-slate-900/85 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700/50 text-xs font-bold text-amber-400 z-10">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{car.rating}</span>
            <span className="text-slate-400 font-normal text-[10px]">({car.reviewCount})</span>
          </div>

          {/* Year & Model ribbon */}
          <div className="absolute bottom-3 start-3 text-xs font-semibold text-slate-200 drop-shadow-md z-10">
            <span>{t.modelYear} {car.year}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5">
          {/* Car Name & Brand */}
          <div className="mb-4">
            <span className="text-xs font-bold tracking-wider text-blue-600 uppercase">
              {car.brand}
            </span>
            <h3 className="text-lg font-bold text-slate-950 tracking-tight font-['Cairo','Outfit',sans-serif] group-hover:text-blue-600 transition-colors">
              {car.name}
            </h3>
          </div>

          {/* Specifications Pills */}
          <div className="grid grid-cols-2 gap-2 py-3 border-y border-slate-100 text-xs text-slate-600 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50/80 flex items-center justify-center text-blue-600 shrink-0">
                <Gauge className="w-3.5 h-3.5" />
              </div>
              <span className="truncate font-medium">{getTransmissionLabel(car.specs.transmission)}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50/80 flex items-center justify-center text-blue-600 shrink-0">
                <Users className="w-3.5 h-3.5" />
              </div>
              <span className="font-medium">{car.specs.seats} {t.seats}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50/80 flex items-center justify-center text-blue-600 shrink-0">
                <Fuel className="w-3.5 h-3.5" />
              </div>
              <span className="truncate font-medium">{getFuelLabel(car.specs.fuelType)}</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-blue-50/80 flex items-center justify-center text-blue-600 shrink-0">
                <Snowflake className="w-3.5 h-3.5" />
              </div>
              <span className="font-medium">{car.specs.airConditioning ? t.climateControl : t.standardAC}</span>
            </div>
          </div>

          {/* Highlight feature snippet */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4">
            <Shield className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <span className="truncate">{t.instantConfirmation}</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Pricing & Action Buttons */}
      <div className="p-5 pt-0 mt-auto">
        <div className="flex items-baseline justify-between mb-4">
          <div>
            <span className="text-xs text-slate-500 font-medium">{t.dailyRateLabel}</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl sm:text-2xl font-black text-slate-950 font-['Outfit','Cairo',sans-serif]">
                {formatPrice(car.dailyRate)}
              </span>
              <span className="text-xs font-semibold text-slate-500">{t.perDay}</span>
            </div>
          </div>
          {car.originalRate && savings > 0 && (
            <div className="text-end">
              <span className="text-xs text-slate-400 line-through">{formatPrice(car.originalRate)}</span>
              <span className="block text-[11px] font-bold text-emerald-600">
                {t.save} {formatPrice(savings)} {t.perDay}
              </span>
            </div>
          )}
        </div>

        {/* Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            id={`view-details-btn-${car.id}`}
            onClick={() => onViewDetails(car)}
            className="w-full py-2.5 px-3 rounded-xl border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 font-bold text-xs flex items-center justify-center gap-1.5 transition-colors bg-slate-50 hover:bg-slate-100 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-slate-500" />
            <span>{t.viewDetailsBtn}</span>
          </button>

          <button
            id={`book-now-btn-${car.id}`}
            onClick={() => onBookNow(car)}
            className="w-full py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-blue-500/20 cursor-pointer group/btn"
          >
            <span>{t.bookNowBtn}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 rtl:group-hover/btn:-translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};
