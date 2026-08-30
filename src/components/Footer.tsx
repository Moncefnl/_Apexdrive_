import React from 'react';
import { Car, Phone, Mail, MapPin, Clock, ShieldCheck, CreditCard, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (tab: 'home' | 'fleet' | 'contact' | 'bookings') => void;
  onSelectCategory: (category: 'All' | 'SUV' | 'Sedan' | 'Luxury' | 'Sports' | 'Electric') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onSelectCategory }) => {
  const { t, language } = useLanguage();

  return (
    <footer id="app-footer" className="bg-slate-950 text-slate-400 border-t border-slate-800">
      {/* Upper features ribbon */}
      <div className="border-b border-slate-900 bg-slate-900/60 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm font-['Cairo','Outfit',sans-serif]">{t.feature1Title}</h4>
              <p className="text-xs text-slate-400">{t.feature1Desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm font-['Cairo','Outfit',sans-serif]">{t.feature2Title}</h4>
              <p className="text-xs text-slate-400">{t.feature2Desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm font-['Cairo','Outfit',sans-serif]">{t.feature3Title}</h4>
              <p className="text-xs text-slate-400">{t.feature3Desc}</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-sm font-['Cairo','Outfit',sans-serif]">{t.feature4Title}</h4>
              <p className="text-xs text-slate-400">{t.feature4Desc}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
                <Car className="w-6 h-6 stroke-[2.5]" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight font-['Cairo','Outfit',sans-serif]">
                APEX<span className="text-blue-500">DZ</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t.footerTagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300">
                ⭐ 4.9 / 5.0 (2,400+ {t.customerReviews})
              </div>
            </div>
          </div>

          {/* Fleet Categories */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Cairo','Outfit',sans-serif]">{t.navFleet}</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('SUV');
                    onNavigate('fleet');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.catSUV}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Luxury');
                    onNavigate('fleet');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.catLuxury}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Sedan');
                    onNavigate('fleet');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.catSedan}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Electric');
                    onNavigate('fleet');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.catElectric}
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('Sports');
                    onNavigate('fleet');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-blue-400 transition-colors cursor-pointer"
                >
                  {t.catSports}
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Cairo','Outfit',sans-serif]">روابط سريعة</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => { onNavigate('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {t.navHome}
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('fleet'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {t.navFleet}
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {t.navContact}
                </button>
              </li>
              <li>
                <button onClick={() => { onNavigate('bookings'); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="hover:text-blue-400 transition-colors cursor-pointer">
                  {t.myBookings}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm tracking-wider uppercase font-['Cairo','Outfit',sans-serif]">{t.navContact}</h4>
            <div className="space-y-2.5 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <span>{language === 'ar' ? 'مطار هواري بومدين، وسط مدينة الجزائر، وهران، سطيف' : 'Houari Boumediene Airport & Downtown Hubs, Algiers'}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="tel:+213555123456" className="hover:text-white transition-colors dir-ltr font-mono">
                  +213 (0) 555 12 34 56
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="mailto:contact@apexrent-dz.com" className="hover:text-white transition-colors">
                  contact@apexrent-dz.com
                </a>
              </div>
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                  {language === 'ar' ? 'فريق الدعم متصل عبر واتساب 24/7' : 'WhatsApp Agents Live'}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Apex Car Rental Algeria. جميع الحقوق محفوظة.Creted By Moncef Boucheloukh</p>
          <div className="flex flex-wrap items-center gap-6">
            <span>سياسة الخصوصية</span>
            <span>شروط الاستخدام</span>
            <span>تأمين شامل بدون مفاجآت</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
