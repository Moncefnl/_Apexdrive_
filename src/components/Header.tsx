import React, { useState } from 'react';
import { Car as CarIcon, Phone, Calendar, Menu, X, Shield, Clock, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface HeaderProps {
  currentTab: 'home' | 'fleet' | 'contact' | 'bookings';
  onNavigate: (tab: 'home' | 'fleet' | 'contact' | 'bookings') => void;
  onOpenQuickBooking: () => void;
  onOpenMyBookings: () => void;
  bookingsCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onNavigate,
  onOpenQuickBooking,
  onOpenMyBookings,
  bookingsCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t, language, toggleLanguage } = useLanguage();

  const handleNav = (tab: 'home' | 'fleet' | 'contact' | 'bookings') => {
    onNavigate(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 transition-all shadow-xs">
      {/* Top Banner for Trust & 24/7 Hotline */}
      <div className="bg-slate-950 text-slate-200 text-xs font-medium px-4 py-1.5 hidden md:flex items-center justify-between border-b border-slate-800">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t.headerTopBanner1}</span>
            </span>
            <span className="text-slate-700">•</span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Shield className="w-3.5 h-3.5 text-blue-400 shrink-0" />
              <span>{t.headerTopBanner2}</span>
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a
              href="tel:+213555123456"
              className="hover:text-blue-400 flex items-center gap-1 font-semibold text-white transition-colors"
              dir="ltr"
            >
              <Phone className="w-3 h-3 text-blue-400 shrink-0" />
              <span>{t.call247}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <button
            id="brand-logo-btn"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 group text-start focus:outline-none cursor-pointer"
          >
            <div className="w-11 h-11 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-blue-500/20 transition-transform group-hover:scale-105">
              <CarIcon className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-bold tracking-tight text-slate-950 font-['Outfit','Cairo',sans-serif]">
                  APEX<span className="text-blue-600">DRIVE</span>
                </span>
                <span className="text-[10px] uppercase font-bold tracking-widest bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full border border-blue-100">
                  {t.rentals}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-wide">
                {t.brandTagline}
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav id="desktop-navigation" className="hidden md:flex items-center gap-1.5 lg:gap-2">
            <button
              id="nav-link-home"
              onClick={() => handleNav('home')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                currentTab === 'home'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              {t.navHome}
            </button>
            
            <button
              id="nav-link-fleet"
              onClick={() => handleNav('fleet')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                currentTab === 'fleet'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              {t.navFleet}
            </button>
            
            <button
              id="nav-link-contact"
              onClick={() => handleNav('contact')}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                currentTab === 'contact'
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-2xs'
                  : 'text-slate-600 hover:text-blue-600 hover:bg-slate-50'
              }`}
            >
              {t.navContact}
            </button>
            
            {/* My Bookings Tracker */}
            <button
              id="nav-link-my-bookings"
              onClick={onOpenMyBookings}
              className="relative px-3.5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-slate-50 transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-blue-600" />
              <span>{t.navMyBookings}</span>
              {bookingsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-blue-600 text-white text-[11px] font-bold flex items-center justify-center shadow-xs">
                  {bookingsCount}
                </span>
              )}
            </button>
          </nav>

          {/* Desktop Right CTA + Language Switcher */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language Switcher Toggle */}
            <button
              id="language-switcher-btn"
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-slate-200 hover:border-blue-300 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-blue-700 text-xs font-bold transition-all cursor-pointer shadow-2xs"
              title="تغيير اللغة / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{language === 'ar' ? 'English' : 'العربية'}</span>
            </button>

            {/* Book Now Button */}
            <button
              id="header-book-now-cta"
              onClick={onOpenQuickBooking}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-blue-300 transition-all duration-200 flex items-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.99]"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span>{t.bookNowBtn}</span>
            </button>
          </div>

          {/* Mobile Actions (Language Toggle + Quick Book + Hamburger) */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-language-btn"
              onClick={toggleLanguage}
              className="p-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-bold flex items-center gap-1"
            >
              <Globe className="w-3.5 h-3.5 text-blue-600" />
              <span>{language === 'ar' ? 'EN' : 'عربي'}</span>
            </button>

            <button
              id="mobile-quick-book-btn"
              onClick={onOpenQuickBooking}
              className="bg-blue-600 text-white font-bold px-3.5 py-2 rounded-full text-xs shadow-md shadow-blue-200"
            >
              {t.bookNowBtn}
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 hover:bg-slate-100 focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            id="mobile-nav-home"
            onClick={() => handleNav('home')}
            className={`w-full text-start px-4 py-3 rounded-xl text-sm font-semibold ${
              currentTab === 'home' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.navHome}
          </button>
          <button
            id="mobile-nav-fleet"
            onClick={() => handleNav('fleet')}
            className={`w-full text-start px-4 py-3 rounded-xl text-sm font-semibold ${
              currentTab === 'fleet' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.navFleet}
          </button>
          <button
            id="mobile-nav-contact"
            onClick={() => handleNav('contact')}
            className={`w-full text-start px-4 py-3 rounded-xl text-sm font-semibold ${
              currentTab === 'contact' ? 'bg-blue-50 text-blue-600' : 'text-slate-700 hover:bg-slate-50'
            }`}
          >
            {t.navContact}
          </button>
          <button
            id="mobile-nav-my-bookings"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenMyBookings();
            }}
            className="w-full text-start px-4 py-3 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center justify-between"
          >
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              {t.navMyBookings}
            </span>
            {bookingsCount > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600 text-white text-xs font-bold">
                {bookingsCount} {t.activeBookings}
              </span>
            )}
          </button>
          <div className="pt-2">
            <button
              id="mobile-nav-cta"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuickBooking();
              }}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-full text-center shadow-lg shadow-blue-200 cursor-pointer"
            >
              {t.bookNowBtn}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
