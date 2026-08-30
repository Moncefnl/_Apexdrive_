import React, { useState } from 'react';
import {
  X,
  Calendar,
  Clock,
  MapPin,
  Shield,
  Check,
  User,
  Phone,
  Mail,
  FileText,
  MessageCircle,
  Download,
  CheckCircle,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Car, BookingAddon, BookingCustomer, BookingDetails } from '../types';
import { BOOKING_ADDONS, RENTAL_LOCATIONS } from '../data/addons';
import { calculateBookingPrice, calculateDaysBetween, generateBookingCode, saveBooking, generateWhatsAppUrl } from '../utils/bookingUtils';
import { useLanguage } from '../context/LanguageContext';

interface BookingModalProps {
  car: Car | null;
  isOpen: boolean;
  onClose: () => void;
  onBookingComplete: (booking: BookingDetails) => void;
  initialValues?: {
    pickupDate?: string;
    dropoffDate?: string;
    pickupTime?: string;
    dropoffTime?: string;
    pickupLocation?: string;
    dropoffLocation?: string;
    selectedAddons?: BookingAddon[];
  };
}

export const BookingModal: React.FC<BookingModalProps> = ({
  car,
  isOpen,
  onClose,
  onBookingComplete,
  initialValues,
}) => {
  if (!isOpen || !car) return null;

  const { t, formatPrice, language } = useLanguage();

  // Defaults: tomorrow to +4 days
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dropDate = new Date();
  dropDate.setDate(dropDate.getDate() + 4);

  const [pickupDate, setPickupDate] = useState(
    initialValues?.pickupDate || tomorrow.toISOString().split('T')[0]
  );
  const [dropoffDate, setDropoffDate] = useState(
    initialValues?.dropoffDate || dropDate.toISOString().split('T')[0]
  );
  const [pickupTime, setPickupTime] = useState(initialValues?.pickupTime || '10:00');
  const [dropoffTime, setDropoffTime] = useState(initialValues?.dropoffTime || '10:00');
  const [pickupLocation, setPickupLocation] = useState(
    initialValues?.pickupLocation || RENTAL_LOCATIONS[0].name
  );
  const [dropoffLocation, setDropoffLocation] = useState(
    initialValues?.dropoffLocation || RENTAL_LOCATIONS[0].name
  );
  const [selectedAddons, setSelectedAddons] = useState<BookingAddon[]>(
    initialValues?.selectedAddons || [BOOKING_ADDONS[0]]
  );

  // Customer details
  const [customer, setCustomer] = useState<BookingCustomer>({
    fullName: '',
    email: '',
    phone: '',
    licenseNumber: '',
    specialRequests: '',
    flightNumber: '',
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [step, setStep] = useState<'details' | 'confirmation'>('details');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);

  const days = calculateDaysBetween(pickupDate, dropoffDate);
  const pricing = calculateBookingPrice(car, days, selectedAddons);

  const toggleAddon = (addon: BookingAddon) => {
    if (selectedAddons.some((a) => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter((a) => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!customer.fullName.trim()) {
      errors.fullName = language === 'ar' ? 'يرجى كتابة الاسم الكامل' : 'Full name is required';
    }
    if (!customer.email.trim() || !customer.email.includes('@')) {
      errors.email = language === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح' : 'Valid email address is required';
    }
    if (!customer.phone.trim() || customer.phone.length < 8) {
      errors.phone = language === 'ar' ? 'يرجى إدخال رقم هاتف صحيح للتواصل' : 'Valid phone number is required';
    }
    if (!customer.licenseNumber.trim()) {
      errors.licenseNumber = language === 'ar' ? 'يرجى إدخال رقم رخصة السياقة' : 'Driver license number is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmitBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newBooking: BookingDetails = {
      id: generateBookingCode(),
      carId: car.id,
      car,
      pickupLocation,
      dropoffLocation,
      pickupDate,
      pickupTime,
      dropoffDate,
      dropoffTime,
      totalDays: days,
      basePrice: pricing.baseTotal,
      selectedAddons,
      addonsCost: pricing.addonsTotal,
      taxAmount: pricing.taxAmount,
      totalPrice: pricing.grandTotal,
      customer,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };

    saveBooking(newBooking);
    setConfirmedBooking(newBooking);
    setStep('confirmation');
    onBookingComplete(newBooking);

    // Confetti effect
    try {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch {
      // ignore
    }
  };

  const handleShareWhatsAppBooking = () => {
    if (!confirmedBooking) return;
    let msg = '';
    if (language === 'ar') {
      msg = `🚗 *وصل تأكيد حجز سيارة - أبيكس الجزائر*\n\n` +
        `رقم الحجز: *${confirmedBooking.id}*\n` +
        `السيارة: *${confirmedBooking.car.name}*\n` +
        `اسم المستأجر: ${confirmedBooking.customer.fullName}\n` +
        `رقم الهاتف: ${confirmedBooking.customer.phone}\n` +
        `رقم رخصة السياقة: ${confirmedBooking.customer.licenseNumber}\n` +
        `مكان وتاريخ الاستلام: ${confirmedBooking.pickupDate} (${confirmedBooking.pickupTime}) - ${confirmedBooking.pickupLocation}\n` +
        `مكان وتاريخ الإرجاع: ${confirmedBooking.dropoffDate} (${confirmedBooking.dropoffTime}) - ${confirmedBooking.dropoffLocation}\n` +
        `مدة الإيجار: ${confirmedBooking.totalDays} أيام\n` +
        `المبلغ الإجمالي المستحق: *${formatPrice(confirmedBooking.totalPrice)}*\n\n` +
        `يرجى تأكيد التجهيز وتوقيت التسليم. شكراً لكم!`;
    } else {
      msg = `🚗 *Apex Car Rental Booking Voucher - Algeria*\n\n` +
        `Booking ID: *${confirmedBooking.id}*\n` +
        `Vehicle: *${confirmedBooking.car.name}*\n` +
        `Name: ${confirmedBooking.customer.fullName}\n` +
        `Phone: ${confirmedBooking.customer.phone}\n` +
        `Pick-up: ${confirmedBooking.pickupDate} (${confirmedBooking.pickupTime}) at ${confirmedBooking.pickupLocation}\n` +
        `Drop-off: ${confirmedBooking.dropoffDate} (${confirmedBooking.dropoffTime}) at ${confirmedBooking.dropoffLocation}\n` +
        `Duration: ${confirmedBooking.totalDays} Days\n` +
        `Total Amount: ${formatPrice(confirmedBooking.totalPrice)}\n\n` +
        `Please confirm dispatch and handover. Thank you!`;
    }
    window.open(generateWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id="booking-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200"
    >
      <div
        id="booking-dialog-window"
        className="relative bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[94vh] flex flex-col"
      >
        {/* Modal Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold tracking-tight font-['Cairo','Outfit',sans-serif]">
                {step === 'details' ? t.bookingModalTitle : t.bookingSuccessTitle}
              </h2>
              <p className="text-xs text-slate-400">
                {step === 'details' ? t.noUpfrontReq : t.bookingSuccessDesc}
              </p>
            </div>
          </div>
          <button
            id="close-booking-modal-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-4 sm:p-6 lg:p-8">
          {step === 'details' ? (
            <form onSubmit={handleSubmitBooking} className="space-y-8">
              
              {/* Selected Car Quick Preview Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <img
                    src={car.images[0]}
                    alt={car.name}
                    referrerPolicy="no-referrer"
                    className="w-24 h-16 object-cover rounded-xl border border-slate-200 shadow-sm shrink-0"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-50 text-blue-700">
                        {car.category}
                      </span>
                      <span className="text-xs text-slate-500">{t.modelYear} {car.year}</span>
                    </div>
                    <h3 className="font-bold text-slate-900 text-base font-['Cairo','Outfit',sans-serif]">{car.name}</h3>
                    <p className="text-xs text-slate-500">
                      {car.specs.transmission === 'Automatic' ? (language === 'ar' ? 'أوتوماتيك' : 'Automatic') : (language === 'ar' ? 'يدوي' : 'Manual')} • {car.specs.seats} {t.seats}
                    </p>
                  </div>
                </div>
                <div className="text-end sm:border-s sm:border-slate-200 sm:ps-6">
                  <span className="text-xs text-slate-400">{t.dailyRateLabel}</span>
                  <div className="text-xl sm:text-2xl font-bold text-blue-600 font-['Outfit','Cairo',sans-serif]">
                    {formatPrice(car.dailyRate)}<span className="text-xs font-normal text-slate-500">{t.perDay}</span>
                  </div>
                </div>
              </div>

              {/* Section 1: Dates & Locations */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 font-['Cairo','Outfit',sans-serif]">
                  <Clock className="w-4 h-4 text-blue-600" />
                  1. {t.step1Title}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Pick-up Date & Time */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <label className="block text-xs font-bold text-slate-800">{t.pickupDate} و {t.pickupTime}</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        value={pickupDate}
                        onChange={(e) => setPickupDate(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      />
                      <input
                        type="time"
                        value={pickupTime}
                        onChange={(e) => setPickupTime(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.pickupLocation}</label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      >
                        {RENTAL_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name} {loc.fee > 0 ? `(+${formatPrice(loc.fee)})` : `(${language === 'ar' ? 'مجاناً' : 'Free'})`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Drop-off Date & Time */}
                  <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                    <label className="block text-xs font-bold text-slate-800">{t.dropoffDate} و {t.dropoffTime}</label>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="date"
                        value={dropoffDate}
                        onChange={(e) => setDropoffDate(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      />
                      <input
                        type="time"
                        value={dropoffTime}
                        onChange={(e) => setDropoffTime(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.dropoffLocation}</label>
                      <select
                        value={dropoffLocation}
                        onChange={(e) => setDropoffLocation(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      >
                        {RENTAL_LOCATIONS.map((loc) => (
                          <option key={loc.id} value={loc.name}>
                            {loc.name} {loc.fee > 0 ? `(+${formatPrice(loc.fee)})` : `(${language === 'ar' ? 'مجاناً' : 'Free'})`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-center justify-between text-xs text-blue-900 font-semibold">
                  <span>{t.rentalPeriod}: <span className="font-bold">{days} {days === 1 ? t.day : t.days} ({days * 24} ساعة)</span></span>
                  <span>{t.baseRental}: {formatPrice(car.dailyRate)} × {days} = <span className="font-bold text-blue-950">{formatPrice(pricing.baseTotal)}</span></span>
                </div>
              </div>

              {/* Section 2: Protection & Add-ons */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 font-['Cairo','Outfit',sans-serif]">
                  <Shield className="w-4 h-4 text-blue-600" />
                  2. {t.selectAddonsTitle}
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {BOOKING_ADDONS.map((addon) => {
                    const isChecked = selectedAddons.some((a) => a.id === addon.id);
                    return (
                      <div
                        key={addon.id}
                        onClick={() => toggleAddon(addon)}
                        className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                          isChecked
                            ? 'bg-blue-50/60 border-blue-500 ring-1 ring-blue-500/30 shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="mt-1 rounded text-blue-600 focus:ring-blue-500 accent-blue-600 cursor-pointer"
                          />
                          <div>
                            <span className="font-bold text-xs text-slate-900 block">{addon.name}</span>
                            <p className="text-[11px] text-slate-500 leading-tight mt-0.5">{addon.description}</p>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-blue-600 shrink-0">
                          +{formatPrice(addon.pricePerDay)}{addon.priceType === 'per_day' ? ` / ${t.day}` : ''}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Section 3: Customer Details Form */}
              <div className="space-y-4">
                <h4 className="font-bold text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2 font-['Cairo','Outfit',sans-serif]">
                  <User className="w-4 h-4 text-blue-600" />
                  3. {t.customerInfoTitle}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.fullNameLabel}
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
                      <input
                        type="text"
                        placeholder="مثال: محمد العماري / Mohamed El Amari"
                        value={customer.fullName}
                        onChange={(e) => {
                          setCustomer({ ...customer, fullName: e.target.value });
                          if (formErrors.fullName) setFormErrors({ ...formErrors, fullName: '' });
                        }}
                        className={`w-full text-xs ps-9 pe-3 py-2.5 rounded-xl border ${
                          formErrors.fullName ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
                        } focus:ring-2 focus:ring-blue-500 outline-none`}
                      />
                    </div>
                    {formErrors.fullName && (
                      <span className="text-[11px] text-red-500 mt-1 block">{formErrors.fullName}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.emailLabel}
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
                      <input
                        type="email"
                        placeholder="client@example.com"
                        value={customer.email}
                        onChange={(e) => {
                          setCustomer({ ...customer, email: e.target.value });
                          if (formErrors.email) setFormErrors({ ...formErrors, email: '' });
                        }}
                        className={`w-full text-xs ps-9 pe-3 py-2.5 rounded-xl border ${
                          formErrors.email ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
                        } focus:ring-2 focus:ring-blue-500 outline-none`}
                      />
                    </div>
                    {formErrors.email && (
                      <span className="text-[11px] text-red-500 mt-1 block">{formErrors.email}</span>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.phoneLabel}
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
                      <input
                        type="tel"
                        placeholder="0555 12 34 56 أو +213 555 12 34 56"
                        value={customer.phone}
                        onChange={(e) => {
                          setCustomer({ ...customer, phone: e.target.value });
                          if (formErrors.phone) setFormErrors({ ...formErrors, phone: '' });
                        }}
                        className={`w-full text-xs ps-9 pe-3 py-2.5 rounded-xl border ${
                          formErrors.phone ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
                        } focus:ring-2 focus:ring-blue-500 outline-none`}
                      />
                    </div>
                    {formErrors.phone && (
                      <span className="text-[11px] text-red-500 mt-1 block">{formErrors.phone}</span>
                    )}
                  </div>

                  {/* Driver License */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t.licenseLabel}
                    </label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-slate-400 absolute start-3 top-3" />
                      <input
                        type="text"
                        placeholder="16/123456"
                        value={customer.licenseNumber}
                        onChange={(e) => {
                          setCustomer({ ...customer, licenseNumber: e.target.value });
                          if (formErrors.licenseNumber) setFormErrors({ ...formErrors, licenseNumber: '' });
                        }}
                        className={`w-full text-xs ps-9 pe-3 py-2.5 rounded-xl border ${
                          formErrors.licenseNumber ? 'border-red-400 bg-red-50' : 'border-slate-200 bg-white'
                        } focus:ring-2 focus:ring-blue-500 outline-none`}
                      />
                    </div>
                    {formErrors.licenseNumber && (
                      <span className="text-[11px] text-red-500 mt-1 block">{formErrors.licenseNumber}</span>
                    )}
                  </div>
                </div>

                {/* Special requests / flight number */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.flightNumberLabel}
                    </label>
                    <input
                      type="text"
                      placeholder="مثلاً: AH 1000 / AF 1484"
                      value={customer.flightNumber}
                      onChange={(e) => setCustomer({ ...customer, flightNumber: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      {t.specialRequestsLabel}
                    </label>
                    <input
                      type="text"
                      placeholder={t.specialRequestsPlaceholder}
                      value={customer.specialRequests}
                      onChange={(e) => setCustomer({ ...customer, specialRequests: e.target.value })}
                      className="w-full text-xs px-3 py-2.5 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: Dynamic Price Calculation & Grand Total Breakdown */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 border border-slate-800 space-y-3">
                <h4 className="font-bold text-xs uppercase tracking-wider text-blue-400 flex items-center justify-between font-['Cairo','Outfit',sans-serif]">
                  <span>{t.reviewBookingTitle}</span>
                  <span>أسعار مضمونة بالدينار الجزائري</span>
                </h4>

                <div className="space-y-2 text-xs border-b border-slate-800 pb-3">
                  <div className="flex justify-between text-slate-300">
                    <span>{t.baseRental} ({days} {days === 1 ? t.day : t.days} @ {formatPrice(car.dailyRate)}/{t.day})</span>
                    <span className="font-bold text-white">{formatPrice(pricing.baseTotal)}</span>
                  </div>

                  {selectedAddons.map((addon) => (
                    <div key={addon.id} className="flex justify-between text-slate-400">
                      <span>• {addon.name}</span>
                      <span className="text-blue-300">
                        +{formatPrice(addon.priceType === 'per_day' ? addon.pricePerDay * days : addon.pricePerDay)}
                      </span>
                    </div>
                  ))}

                  <div className="flex justify-between text-slate-400">
                    <span>{t.taxesFees}</span>
                    <span className="text-white">{formatPrice(pricing.taxAmount)}</span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between pt-1">
                  <div>
                    <span className="text-xs text-slate-400 block">{t.grandTotalLabel}</span>
                    <span className="text-xs text-emerald-400 font-semibold">{t.paymentNotice}</span>
                  </div>
                  <div className="text-end">
                    <span className="text-2xl sm:text-3xl font-bold text-blue-400 font-['Outfit','Cairo',sans-serif]">
                      {formatPrice(pricing.grandTotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Submission Button */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  id="confirm-reservation-submit-btn"
                  type="submit"
                  className="w-full sm:flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-full text-sm flex items-center justify-center gap-2 shadow-xl shadow-blue-500/25 transition-all cursor-pointer"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>{t.confirmBookingBtn} ({formatPrice(pricing.grandTotal)})</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-bold cursor-pointer"
                >
                  {t.cancel}
                </button>
              </div>

            </form>
          ) : (
            /* Confirmation Voucher Screen */
            <div className="space-y-6 text-slate-900 animate-in zoom-in-95 duration-200">
              
              {/* Success Badge */}
              <div className="text-center space-y-2 py-4">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto border-4 border-blue-100">
                  <Check className="w-8 h-8 stroke-[3]" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">
                  {t.bookingSuccessTitle}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  {t.bookingSuccessDesc}
                </p>
              </div>

              {/* Voucher Ticket Box */}
              {confirmedBooking && (
                <div className="bg-slate-50 border-2 border-dashed border-slate-300 rounded-3xl p-6 relative overflow-hidden space-y-6">
                  {/* Watermark badge */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">
                        وصل حجز رسمي ومؤكد • OFFICIAL VOUCHER
                      </span>
                      <h4 className="text-lg font-bold text-slate-900 mt-1 font-['Cairo','Outfit',sans-serif]">
                        {t.bookingRefLabel} <span className="text-blue-600">{confirmedBooking.id}</span>
                      </h4>
                    </div>
                    <div className="sm:text-end">
                      <span className="text-xs text-slate-400 block">حالة الحجز</span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                        {t.bookingStatusConfirmed}
                      </span>
                    </div>
                  </div>

                  {/* Vehicle Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-white p-4 rounded-2xl border border-slate-200">
                    <div>
                      <span className="text-xs text-slate-400 uppercase font-semibold">السيارة المحجوزة</span>
                      <h5 className="font-bold text-base text-slate-900 font-['Cairo','Outfit',sans-serif]">{confirmedBooking.car.name}</h5>
                      <p className="text-xs text-slate-500">
                        {confirmedBooking.car.specs.transmission === 'Automatic' ? 'أوتوماتيك' : 'يدوي'} • {confirmedBooking.car.specs.seats} مقاعد • {confirmedBooking.car.year}
                      </p>
                    </div>
                    <div className="sm:text-end">
                      <span className="text-xs text-slate-400 uppercase font-semibold">{t.grandTotalLabel}</span>
                      <div className="text-2xl font-bold text-blue-600 font-['Outfit','Cairo',sans-serif]">
                        {formatPrice(confirmedBooking.totalPrice)}
                      </div>
                      <span className="text-[11px] text-slate-500">متضمن كافة الرسوم والتأمينات لمدة {confirmedBooking.totalDays} أيام</span>
                    </div>
                  </div>

                  {/* Schedule details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        {t.pickupDate} والمكان:
                      </span>
                      <p className="text-slate-700 font-bold">{confirmedBooking.pickupDate} ({confirmedBooking.pickupTime})</p>
                      <p className="text-slate-500 font-medium">{confirmedBooking.pickupLocation}</p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-bold text-slate-800 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-blue-600" />
                        {t.dropoffDate} والمكان:
                      </span>
                      <p className="text-slate-700 font-bold">{confirmedBooking.dropoffDate} ({confirmedBooking.dropoffTime})</p>
                      <p className="text-slate-500 font-medium">{confirmedBooking.dropoffLocation}</p>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="pt-2 border-t border-slate-200 text-xs flex flex-wrap items-center justify-between gap-2 text-slate-600">
                    <div>
                      <span className="font-bold text-slate-900">المستأجر:</span> {confirmedBooking.customer.fullName}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">الهاتف:</span> {confirmedBooking.customer.phone}
                    </div>
                    <div>
                      <span className="font-bold text-slate-900">الرخصة:</span> {confirmedBooking.customer.licenseNumber}
                    </div>
                  </div>

                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <button
                  id="voucher-share-whatsapp-btn"
                  onClick={handleShareWhatsAppBooking}
                  className="w-full sm:flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3.5 px-4 rounded-full text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.sendWhatsAppVoucherBtn}</span>
                </button>

                <button
                  onClick={() => {
                    window.print();
                  }}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full border border-slate-300 hover:bg-slate-100 text-slate-800 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>{t.printVoucherBtn}</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-5 py-3.5 rounded-full bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold cursor-pointer"
                >
                  {t.backToHomeBtn}
                </button>
              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
