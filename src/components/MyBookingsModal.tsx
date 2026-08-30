import React from 'react';
import { X, Calendar, MessageCircle, Trash2, Car } from 'lucide-react';
import { BookingDetails } from '../types';
import { generateWhatsAppUrl } from '../utils/bookingUtils';
import { useLanguage } from '../context/LanguageContext';

interface MyBookingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookings: BookingDetails[];
  onCancelBooking: (id: string) => void;
  onExploreFleet: () => void;
}

export const MyBookingsModal: React.FC<MyBookingsModalProps> = ({
  isOpen,
  onClose,
  bookings,
  onCancelBooking,
  onExploreFleet,
}) => {
  if (!isOpen) return null;

  const { t, formatPrice, language } = useLanguage();

  const handleWhatsAppBookingSupport = (booking: BookingDetails) => {
    const msg = language === 'ar'
      ? `مرحباً خدمة زبائن أبيكس 🚗 أستفسر بخصوص حجزي رقم *#${booking.id}* لسيارة *${booking.car.name}*.`
      : `Hello Apex Support! 🚗 I am inquiring about my booking *#${booking.id}* for the *${booking.car.name}*.`;
    window.open(generateWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      id="my-bookings-modal-overlay"
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 lg:p-6 animate-in fade-in duration-200"
    >
      <div
        id="my-bookings-dialog"
        className="relative bg-white w-full max-w-3xl rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg font-bold tracking-tight font-['Cairo','Outfit',sans-serif]">
                {t.myBookingsTitle}
              </h2>
              <p className="text-xs text-slate-400">
                {bookings.length} {bookings.length === 1 ? t.reservationCountSingular : t.reservationCountPlural}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bookings List */}
        <div className="overflow-y-auto p-4 sm:p-6 space-y-4">
          {bookings.length > 0 ? (
            bookings.map((b) => (
              <div
                key={b.id}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors space-y-4"
              >
                {/* Top status */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900 font-['Cairo','Outfit',sans-serif]">
                      {t.bookingRefLabel} <span className="text-blue-600">{b.id}</span>
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                      {b.status === 'Confirmed' ? t.bookingStatusConfirmed : b.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-500">
                    {new Date(b.createdAt).toLocaleDateString(language === 'ar' ? 'ar-DZ' : 'en-US')}
                  </div>
                </div>

                {/* Car details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={b.car.images[0]}
                      alt={b.car.name}
                      referrerPolicy="no-referrer"
                      className="w-20 h-14 object-cover rounded-xl border border-slate-200 shrink-0"
                    />
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 font-['Cairo','Outfit',sans-serif]">{b.car.name}</h4>
                      <p className="text-xs text-slate-500">
                        {b.car.category} • {b.car.specs.transmission === 'Automatic' ? (language === 'ar' ? 'أوتوماتيك' : 'Automatic') : (language === 'ar' ? 'يدوي' : 'Manual')} • {b.car.specs.seats} {t.seats}
                      </p>
                      <p className="text-xs font-bold text-blue-600 mt-0.5 font-['Outfit','Cairo',sans-serif]">
                        {formatPrice(b.totalPrice)} {t.totalDue} ({b.totalDays} {b.totalDays === 1 ? t.day : t.days})
                      </p>
                    </div>
                  </div>

                  <div className="text-xs space-y-1 sm:text-end text-slate-600">
                    <div>
                      <strong>{t.pickupDate}:</strong> {b.pickupDate} ({b.pickupTime})
                    </div>
                    <div className="text-slate-500">{b.pickupLocation}</div>
                    <div>
                      <strong>{t.dropoffDate}:</strong> {b.dropoffDate} ({b.dropoffTime})
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs text-slate-500">
                    المستأجر: <span className="font-semibold text-slate-800">{b.customer.fullName}</span> ({b.customer.phone})
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleWhatsAppBookingSupport(b)}
                      className="px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{t.whatsappSupportBtn}</span>
                    </button>
                    <button
                      onClick={() => onCancelBooking(b.id)}
                      className="px-3.5 py-1.5 rounded-full border border-rose-200 text-rose-600 hover:bg-rose-50 font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>{t.cancelReservationBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
                <Car className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">{t.noBookingsTitle}</h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mt-1">
                  {t.noBookingsDesc}
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onExploreFleet();
                }}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2.5 rounded-full text-xs cursor-pointer shadow-md shadow-blue-500/20 font-['Cairo','Outfit',sans-serif]"
              >
                {t.browseFleetBtn}
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 text-end shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer font-['Cairo','Outfit',sans-serif]"
          >
            {t.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
