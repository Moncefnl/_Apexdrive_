import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuickSearchHero } from './components/QuickSearchHero';
import { FeaturedCars } from './components/FeaturedCars';
import { WhyChooseUs } from './components/WhyChooseUs';
import { FleetGrid } from './components/FleetGrid';
import { CarDetailsModal } from './components/CarDetailsModal';
import { BookingModal } from './components/BookingModal';
import { ContactSection } from './components/ContactSection';
import { MyBookingsModal } from './components/MyBookingsModal';
import { CARS_DATA } from './data/cars';
import { TESTIMONIALS } from './data/addons';
import { Car, CarCategory, BookingDetails, BookingAddon } from './types';
import { getStoredBookings } from './utils/bookingUtils';
import { Star, CheckCircle } from 'lucide-react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';

function MainAppContent() {
  const { t, language } = useLanguage();
  const [currentTab, setCurrentTab] = useState<'home' | 'fleet' | 'contact' | 'bookings'>('home');
  const [selectedCategory, setSelectedCategory] = useState<CarCategory>('All');
  
  // Modals state
  const [selectedCarForDetails, setSelectedCarForDetails] = useState<Car | null>(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  
  const [selectedCarForBooking, setSelectedCarForBooking] = useState<Car | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingInitialState, setBookingInitialState] = useState<{
    pickupDate?: string;
    dropoffDate?: string;
    pickupTime?: string;
    dropoffTime?: string;
    pickupLocation?: string;
    dropoffLocation?: string;
    selectedAddons?: BookingAddon[];
  }>({});

  const [isMyBookingsOpen, setIsMyBookingsOpen] = useState(false);
  const [bookings, setBookings] = useState<BookingDetails[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load stored bookings
  useEffect(() => {
    setBookings(getStoredBookings());
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Handlers
  const handleViewDetails = (car: Car) => {
    setSelectedCarForDetails(car);
    setIsDetailsOpen(true);
  };

  const handleBookNow = (car: Car) => {
    setSelectedCarForBooking(car);
    setIsBookingOpen(true);
  };

  const handleHeroSearch = (params: {
    category: CarCategory;
    pickupDate: string;
    dropoffDate: string;
    pickupLocation: string;
    dropoffLocation: string;
  }) => {
    setSelectedCategory(params.category);
    setBookingInitialState({
      pickupDate: params.pickupDate,
      dropoffDate: params.dropoffDate,
      pickupLocation: params.pickupLocation,
      dropoffLocation: params.dropoffLocation,
    });
    setCurrentTab('fleet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(language === 'ar' ? `تم تحديد السيارات المتاحة من ${params.pickupDate} إلى ${params.dropoffDate}` : `Showing vehicles for ${params.pickupDate} to ${params.dropoffDate}`);
  };

  const handleProceedFromDetailsToBooking = (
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
  ) => {
    setIsDetailsOpen(false);
    setSelectedCarForBooking(car);
    setBookingInitialState(bookingState);
    setIsBookingOpen(true);
  };

  const handleBookingCompleted = (booking: BookingDetails) => {
    setBookings((prev) => [booking, ...prev.filter((b) => b.id !== booking.id)]);
    showToast(language === 'ar' ? `تم تأكيد حجزك رقم #${booking.id} بنجاح!` : `Reservation #${booking.id} confirmed!`);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.filter((b) => b.id !== bookingId);
    setBookings(updated);
    try {
      localStorage.setItem('apex_car_bookings', JSON.stringify(updated));
    } catch {
      // ignore
    }
    showToast(language === 'ar' ? `تم إلغاء الحجز #${bookingId}` : `Booking #${bookingId} was cancelled.`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Cairo','Plus_Jakarta_Sans',sans-serif]">
      
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed top-24 end-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-slate-700 flex items-center gap-3 animate-in fade-in slide-in-from-top-3 duration-200">
          <CheckCircle className="w-5 h-5 text-emerald-400" />
          <span className="text-xs font-bold font-['Cairo','Outfit',sans-serif]">{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <Header
        currentTab={currentTab}
        onNavigate={(tab) => {
          if (tab === 'bookings') {
            setIsMyBookingsOpen(true);
          } else {
            setCurrentTab(tab);
          }
        }}
        onOpenQuickBooking={() => {
          setSelectedCarForBooking(CARS_DATA[0]);
          setIsBookingOpen(true);
        }}
        onOpenMyBookings={() => setIsMyBookingsOpen(true)}
        bookingsCount={bookings.length}
      />

      {/* Main Content Area based on Tab */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <div>
            {/* Hero Section with Quick Booking Search Bar */}
            <QuickSearchHero
              onSearch={handleHeroSearch}
              onExploreFleet={() => {
                setCurrentTab('fleet');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Featured Cars Section */}
            <FeaturedCars
              cars={CARS_DATA}
              onViewDetails={handleViewDetails}
              onBookNow={handleBookNow}
              onExploreAll={() => {
                setCurrentTab('fleet');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Why Choose Us Section */}
            <WhyChooseUs />

            {/* Customer Testimonials Section */}
            <section className="py-16 sm:py-20 bg-slate-100/60 border-t border-slate-200/80">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto space-y-2 mb-12">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase font-['Cairo','Outfit',sans-serif]">
                    <Star className="w-3.5 h-3.5 fill-blue-600 text-blue-600" />
                    <span>{t.testimonialsTag}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">
                    {t.testimonialsHeading}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500">
                    {t.testimonialsSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {TESTIMONIALS.map((tItem) => (
                    <div
                      key={tItem.id}
                      className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(tItem.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                          ))}
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed italic">
                          "{tItem.comment}"
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-100 mt-4 flex items-center gap-3">
                        <img
                          src={tItem.avatar}
                          alt={tItem.name}
                          className="w-10 h-10 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <h4 className="font-bold text-xs text-slate-900 font-['Cairo','Outfit',sans-serif]">{tItem.name}</h4>
                          <span className="text-[11px] text-slate-400 block">{tItem.role}</span>
                          <span className="text-[10px] text-blue-600 font-bold">السيارة: {tItem.car}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Quick Banner CTA */}
            <section className="py-16 bg-slate-900 text-white relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
                <h2 className="text-2xl sm:text-4xl font-bold font-['Cairo','Outfit',sans-serif]">
                  {t.ctaReadyTitle} <span className="text-blue-400">Apex Car Rental</span>؟
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
                  {t.ctaReadySubtitle}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                  <button
                    onClick={() => {
                      setCurrentTab('fleet');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-full text-xs sm:text-sm shadow-xl shadow-blue-600/25 transition-all cursor-pointer font-['Cairo','Outfit',sans-serif]"
                  >
                    {t.viewAllFleetBtn}
                  </button>
                  <button
                    onClick={() => {
                      setCurrentTab('contact');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white font-bold px-6 py-3.5 rounded-full text-xs sm:text-sm transition-colors cursor-pointer font-['Cairo','Outfit',sans-serif]"
                  >
                    {t.contactSupportBtn}
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentTab === 'fleet' && (
          <FleetGrid
            cars={CARS_DATA}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onViewDetails={handleViewDetails}
            onBookNow={handleBookNow}
          />
        )}

        {currentTab === 'contact' && <ContactSection />}
      </main>

      {/* Footer */}
      <Footer
        onNavigate={(tab) => {
          if (tab === 'bookings') {
            setIsMyBookingsOpen(true);
          } else {
            setCurrentTab(tab);
          }
        }}
        onSelectCategory={(cat) => setSelectedCategory(cat)}
      />

      {/* Persistent Floating WhatsApp Integration */}
      <FloatingWhatsApp
        selectedCarForInquiry={selectedCarForDetails || selectedCarForBooking}
      />

      {/* Car Details Modal */}
      <CarDetailsModal
        car={selectedCarForDetails}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onProceedToBooking={handleProceedFromDetailsToBooking}
      />

      {/* 24/7 Online Booking System & Price Calculator Modal */}
      <BookingModal
        car={selectedCarForBooking}
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onBookingComplete={handleBookingCompleted}
        initialValues={bookingInitialState}
      />

      {/* My Bookings Modal */}
      <MyBookingsModal
        isOpen={isMyBookingsOpen}
        onClose={() => setIsMyBookingsOpen(false)}
        bookings={bookings}
        onCancelBooking={handleCancelBooking}
        onExploreFleet={() => {
          setCurrentTab('fleet');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}
