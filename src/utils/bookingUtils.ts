import { Car, BookingAddon, BookingDetails } from '../types';

export function calculateDaysBetween(pickupDate: string, dropoffDate: string): number {
  if (!pickupDate || !dropoffDate) return 1;
  const start = new Date(pickupDate);
  const end = new Date(dropoffDate);
  const diffTime = end.getTime() - start.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays > 0 ? diffDays : 1;
}

export function formatCurrency(amount: number, lang: 'ar' | 'en' = 'ar'): string {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'fr-DZ' : 'en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
  return lang === 'ar' ? `${formatted} د.ج` : `${formatted} DZD`;
}

export function calculateBookingPrice(
  car: Car,
  days: number,
  selectedAddons: BookingAddon[],
  pickupLocationFee: number = 0,
  dropoffLocationFee: number = 0
) {
  const baseTotal = car.dailyRate * days;
  
  let addonsTotal = 0;
  selectedAddons.forEach((addon) => {
    if (addon.priceType === 'per_day') {
      addonsTotal += addon.pricePerDay * days;
    } else {
      addonsTotal += addon.pricePerDay;
    }
  });

  const locationFees = pickupLocationFee + dropoffLocationFee;
  const subtotal = baseTotal + addonsTotal + locationFees;
  const taxRate = 0.08; // 8% standard service & insurance administration fee
  const taxAmount = Math.round(subtotal * taxRate);
  const grandTotal = subtotal + taxAmount;

  return {
    days,
    dailyRate: car.dailyRate,
    baseTotal,
    addonsTotal,
    locationFees,
    subtotal,
    taxAmount,
    grandTotal,
  };
}

export function generateBookingCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = 'DZ-APX-';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export function getStoredBookings(): BookingDetails[] {
  try {
    const data = localStorage.getItem('apex_car_bookings');
    if (data) {
      return JSON.parse(data);
    }
  } catch {
    // ignore
  }
  return [];
}

export function saveBooking(booking: BookingDetails): void {
  try {
    const current = getStoredBookings();
    const updated = [booking, ...current.filter((b) => b.id !== booking.id)];
    localStorage.setItem('apex_car_bookings', JSON.stringify(updated));
  } catch {
    // ignore
  }
}

export function generateWhatsAppUrl(message: string, phone: string = '+213555123456'): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone.replace(/[^0-9]/g, '')}?text=${encoded}`;
}

export function getCarWhatsAppInquiry(
  car?: Car,
  bookingDetails?: {
    pickupDate?: string;
    dropoffDate?: string;
    pickupLocation?: string;
    dropoffLocation?: string;
  },
  lang: 'ar' | 'en' = 'ar'
): string {
  if (lang === 'ar') {
    if (car) {
      let msg = `السلام عليكم أبيكس لتأجير السيارات 🚗🇩🇿\nأرغب في الاستفسار عن حجز سيارة *${car.name}* (بسعر: ${formatCurrency(car.dailyRate, 'ar')} / اليوم).`;
      if (bookingDetails?.pickupDate && bookingDetails?.dropoffDate) {
        msg += `\n📅 تاريخ الاستلام: ${bookingDetails.pickupDate} (${bookingDetails.pickupLocation || 'الجزائر العاصمة'})`;
        msg += `\n📅 تاريخ الإرجاع: ${bookingDetails.dropoffDate} (${bookingDetails.dropoffLocation || 'الجزائر العاصمة'})`;
      }
      msg += `\nيرجى تأكيد توفر السيارة وتفاصيل الحجز وشروط التسليم. شكراً لكم!`;
      return msg;
    }
    return `السلام عليكم أبيكس لتأجير السيارات 🚗🇩🇿\nأود الاستفسار عن كراء سيارة من أسطولكم في الجزائر. يرجى تزويدي بالسيارات المتاحة والأسعار.`;
  } else {
    if (car) {
      let msg = `Hello Apex Car Rental Algeria! 🚗🇩🇿\nI would like to inquire about renting the *${car.name}* (${formatCurrency(car.dailyRate, 'en')}/day).`;
      if (bookingDetails?.pickupDate && bookingDetails?.dropoffDate) {
        msg += `\n📅 Pick-up: ${bookingDetails.pickupDate} (${bookingDetails.pickupLocation || 'Algiers'})`;
        msg += `\n📅 Drop-off: ${bookingDetails.dropoffDate} (${bookingDetails.dropoffLocation || 'Algiers'})`;
      }
      msg += `\nPlease confirm vehicle availability and reservation details.`;
      return msg;
    }
    return `Hello Apex Car Rental Algeria! 🚗🇩🇿\nI would like to inquire about booking a vehicle from your fleet.`;
  }
}
