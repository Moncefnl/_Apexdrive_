import React, { useState } from 'react';
import {
  X,
  Star,
  Gauge,
  Snowflake,
  Users,
  Fuel,
  DoorOpen,
  Briefcase,
  Zap,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Clock,
  ArrowRight,
  MessageCircle,
  Share2,
  Check,
} from 'lucide-react';
import { Car, BookingAddon } from '../types';
import { BOOKING_ADDONS, RENTAL_LOCATIONS } from '../data/addons';
import { calculateBookingPrice, calculateDaysBetween, generateWhatsAppUrl, getCarWhatsAppInquiry } from '../utils/bookingUtils';
import { useLanguage } from '../context/LanguageContext';

interface CarDetailsModalProps {
  car: Car | null;
  isOpen: boolean;
  onClose: () => void;
  onProceedToBooking: (
    car: Car,
    bookingState: {
      pickupDate: string;
      dropoffDate: string;
      pickupTime: string;
      dropoffTime: string;
      pickupLocation: string;
      dropoffLocation: string;
      selectedAddons: BookingAddon[];
    }
  ) => void;
}

export const CarDetailsModal: React.FC<CarDetailsModalProps> = ({
  car,
  isOpen,
  onClose,
  onProceedToBooking,
}) => {
  if (!isOpen || !car) return null;

  const { t, formatPrice, language } = useLanguage();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Quick booking sidebar state
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 4);

  const [pickupDate, setPickupDate] = useState(tomorrow.toISOString().split('T')[0]);
  const [dropoffDate, setDropoffDate] = useState(nextWeek.toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState('10:00');
  const [dropoffTime, setDropoffTime] = useState('10:00');
  const [pickupLocation, setPickupLocation] = useState(RENTAL_LOCATIONS[0].name);
  const [dropoffLocation, setDropoffLocation] = useState(RENTAL_LOCATIONS[0].name);
  const [selectedAddons, setSelectedAddons] = useState<BookingAddon[]>([BOOKING_ADDONS[0]]);
  const [copiedLink, setCopiedLink] = useState(false);

  const days = calculateDaysBetween(pickupDate, dropoffDate);
  const pricing = calculateBookingPrice(car, days, selectedAddons);

  const toggleAddon = (addon: BookingAddon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleBookNow = () => {
    onProceedToBooking(car, {
      pickupDate,
      dropoffDate,
      pickupTime,
      dropoffTime,
      pickupLocation,
      dropoffLocation,
      selectedAddons,
    });
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleDirectWhatsApp = () => {
    const msg = getCarWhatsAppInquiry(
      car,
      {
        pickupDate,
        dropoffDate,
        pickupLocation,
        dropoffLocation,
      },
      language
    );
    window.open(generateWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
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

  return (
    <div
      id="car-details-modal-backdrop"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200"
    >
      <div
        id="car-details-dialog"
        className="relative bg-white w-full max-w-6xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Header bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-600 text-white">
              {car.category}
            </span>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight font-['Cairo','Outfit',sans-serif]">
              {car.name} ({car.year})
            </h2>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              title={t.share}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors flex items-center gap-1 text-xs cursor-pointer"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
              <span className="hidden sm:inline">{copiedLink ? t.copied : t.share}</span>
            </button>
            <button
              id="close-car-details-btn"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Col: Image Gallery & Specs & Description (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              {/* Main Image Stage */}
              <div className="space-y-3">
                <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-inner group">
                  <img
                    src={car.images[activeImageIndex] || car.images[0]}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-all duration-300"
                  />
                  <div className="absolute top-4 start-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-amber-400 border border-slate-700 flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{car.rating}</span>
                    <span className="text-slate-300 font-normal">({car.reviewCount} {t.customerReviews})</span>
                  </div>
                  {car.tag && (
                    <div className="absolute bottom-4 start-4 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-lg shadow">
                      {car.tag}
                    </div>
                  )}
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-4 gap-2.5">
                  {car.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        activeImageIndex === idx
                          ? 'border-blue-600 ring-2 ring-blue-400/40'
                          : 'border-slate-200 opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt={`view-${idx}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Technical Specifications Grid */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 tracking-tight font-['Cairo','Outfit',sans-serif]">
                  {t.vehicleSpecs}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  
                  {/* Transmission */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Gauge className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.transmission}</span>
                      <span className="text-xs font-bold text-slate-800">{getTransmissionLabel(car.specs.transmission)}</span>
                    </div>
                  </div>

                  {/* Air Conditioning */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Snowflake className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.climateControl}</span>
                      <span className="text-xs font-bold text-slate-800">{car.specs.airConditioning ? (language === 'ar' ? 'متوفر (مكيّف إلكتروني)' : 'Yes (Climate Control)') : 'No'}</span>
                    </div>
                  </div>

                  {/* Doors */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <DoorOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.doors}</span>
                      <span className="text-xs font-bold text-slate-800">{car.specs.doors} {t.doors}</span>
                    </div>
                  </div>

                  {/* Seating Capacity */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.passengers}</span>
                      <span className="text-xs font-bold text-slate-800">{car.specs.seats} {t.passengers}</span>
                    </div>
                  </div>

                  {/* Fuel Type */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Fuel className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.fuelPowertrain}</span>
                      <span className="text-xs font-bold text-slate-800">{getFuelLabel(car.specs.fuelType)}</span>
                    </div>
                  </div>

                  {/* Luggage */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.luggageCapacity}</span>
                      <span className="text-xs font-bold text-slate-800">{car.specs.luggageCapacity} {t.luggageCapacity}</span>
                    </div>
                  </div>

                  {/* Extra specs if available */}
                  {car.specs.fuelEconomy && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.efficiencyRange}</span>
                        <span className="text-xs font-bold text-slate-800">{car.specs.fuelEconomy}</span>
                      </div>
                    </div>
                  )}

                  {car.specs.horsepower && (
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                        <Gauge className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">{t.horsepower}</span>
                        <span className="text-xs font-bold text-slate-800">{car.specs.horsepower} حصان ({car.specs.acceleration})</span>
                      </div>
                    </div>
                  )}

                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-base font-bold text-slate-900 tracking-tight font-['Cairo','Outfit',sans-serif]">
                  {t.aboutVehicle}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {car.description}
                </p>
              </div>

              {/* Key Features checklist */}
              <div className="space-y-3">
                <h3 className="text-base font-bold text-slate-900 tracking-tight font-['Cairo','Outfit',sans-serif]">
                  {t.keyFeatures}
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {car.features.map((feat, i) => (
                    <div key={i} className="flex items-center gap-2 text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Included perks */}
              <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-100 text-xs space-y-2">
                <h4 className="font-bold text-blue-950 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-blue-700" />
                  {t.includedFree}
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-blue-900">
                  {car.includedPerks.map((perk, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Right Col: Embedded Quick Booking Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-4 bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-6">
                
                {/* Rate banner in DZD */}
                <div className="flex items-baseline justify-between border-b border-slate-800 pb-4">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold">{t.rentalPrice}</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl sm:text-3xl font-bold text-blue-400 font-['Outfit','Cairo',sans-serif]">
                        {formatPrice(car.dailyRate)}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{t.perDay}</span>
                    </div>
                  </div>
                  <div className="text-end">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {t.availableNow}
                    </span>
                  </div>
                </div>

                {/* Date & Time Selectors */}
                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        {t.pickupDate}
                      </label>
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        {t.pickupTime}
                      </label>
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-400" />
                        {t.dropoffDate}
                      </label>
                      <input
                        type="date"
                        value={dropoffDate}
                        onChange={(e) => setDropoffDate(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-300 font-semibold mb-1 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-blue-400" />
                        {t.dropoffTime}
                      </label>
                      <input
                        type="time"
                        value={dropoffTime}
                        onChange={(e) => setDropoffTime(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-300 font-semibold mb-1">{t.pickupLocation}</label>
                    <select
                      value={pickupLocation}
                      onChange={(e) => setPickupLocation(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-blue-400 outline-none cursor-pointer"
                    >
                      {RENTAL_LOCATIONS.map((loc) => (
                        <option key={loc.id} value={loc.name}>
                          {loc.name} {loc.fee > 0 ? `(+${formatPrice(loc.fee)})` : `(${language === 'ar' ? 'مجاناً' : 'Free'})`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Quick Add-ons toggle */}
                <div className="space-y-2">
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-wide">{t.popularAddons}</span>
                  <div className="space-y-1.5">
                    {BOOKING_ADDONS.slice(0, 3).map((addon) => {
                      const isSelected = selectedAddons.some((a) => a.id === addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon)}
                          className={`w-full text-start p-2.5 rounded-xl border text-xs flex items-center justify-between transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-blue-500/20 border-blue-500/50 text-blue-200'
                              : 'bg-slate-800/60 border-slate-700 text-slate-400 hover:text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              checked={isSelected}
                              readOnly
                              className="rounded accent-blue-500"
                            />
                            <span className="font-medium text-[11px] text-white">{addon.name}</span>
                          </div>
                          <span className="font-bold text-blue-400 text-[11px]">
                            +{formatPrice(addon.pricePerDay)}{addon.priceType === 'per_day' ? ` / ${t.day}` : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Dynamic Price Calculation in DZD */}
                <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>{t.baseRental} ({days} {days === 1 ? t.day : t.days} × {formatPrice(car.dailyRate)})</span>
                    <span className="text-white font-semibold">{formatPrice(pricing.baseTotal)}</span>
                  </div>
                  {pricing.addonsTotal > 0 && (
                    <div className="flex justify-between text-slate-400">
                      <span>{t.selectedAddonsTotal}</span>
                      <span className="text-blue-400 font-semibold">+{formatPrice(pricing.addonsTotal)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-400">
                    <span>{t.taxesFees}</span>
                    <span className="text-white font-semibold">{formatPrice(pricing.taxAmount)}</span>
                  </div>
                  <div className="border-t border-slate-800 pt-2 flex items-baseline justify-between">
                    <span className="font-bold text-sm text-white">{t.estimatedTotal}</span>
                    <span className="text-xl font-bold text-blue-400 font-['Outfit','Cairo',sans-serif]">
                      {formatPrice(pricing.grandTotal)}
                    </span>
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-2.5">
                  <button
                    id="modal-proceed-booking-cta"
                    onClick={handleBookNow}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-full text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all cursor-pointer"
                  >
                    <span>{t.proceedToBookBtn}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>

                  <button
                    onClick={handleDirectWhatsApp}
                    className="w-full bg-emerald-700/50 hover:bg-emerald-600/80 border border-emerald-500/30 text-emerald-200 hover:text-white font-semibold py-2.5 px-4 rounded-full text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>{t.inquireWhatsAppBtn}</span>
                  </button>
                </div>

                <p className="text-[10px] text-center text-slate-400">
                  {t.noUpfrontReq}
                </p>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
