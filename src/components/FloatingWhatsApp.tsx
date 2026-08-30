import React, { useState } from 'react';
import { MessageCircle, X, Send, CheckCheck, Sparkles } from 'lucide-react';
import { generateWhatsAppUrl } from '../utils/bookingUtils';
import { Car } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface FloatingWhatsAppProps {
  selectedCarForInquiry?: Car | null;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ selectedCarForInquiry }) => {
  const { t, formatPrice, language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const defaultTemplate = selectedCarForInquiry
    ? (language === 'ar'
        ? `مرحباً أبيكس الجزائر! 🚗 أود الاستفسار حول توفر سيارة *${selectedCarForInquiry.name}* (${formatPrice(selectedCarForInquiry.dailyRate)} / يوم). هل هي متوفرة للحجز؟`
        : `Hello Apex Drive! 🚗 I'm interested in booking the *${selectedCarForInquiry.name}* (${formatPrice(selectedCarForInquiry.dailyRate)}/day). Could you please confirm availability?`)
    : (language === 'ar'
        ? `مرحباً أبيكس الجزائر! 🚗 أود الاستفسار حول السيارات المتوفرة للإيجار والأسعار.`
        : `Hello Apex Drive! 🚗 I would like to inquire about booking a car from your fleet.`);

  const activeMessage = customMsg || defaultTemplate;

  const handleOpenWhatsApp = () => {
    const url = generateWhatsAppUrl(activeMessage);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="floating-whatsapp-container" className="fixed bottom-6 start-6 z-50 flex flex-col items-start">
      
      {/* Quick Chat Popup Card */}
      {isOpen && (
        <div
          id="whatsapp-chat-popup"
          className="mb-3 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200 text-slate-900"
        >
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-emerald-700 flex items-center justify-center font-bold text-white border-2 border-emerald-400">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="absolute bottom-0 end-0 w-3 h-3 bg-emerald-300 border-2 border-emerald-700 rounded-full"></span>
              </div>
              <div>
                <h4 className="font-bold text-sm font-['Cairo','Outfit',sans-serif]">خدمة عملاء أبيكس 24/7</h4>
                <p className="text-[11px] text-emerald-100 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse"></span>
                  متصل الآن • الرد فوري
                </p>
              </div>
            </div>
            <button
              id="close-whatsapp-popup-btn"
              onClick={() => setIsOpen(false)}
              className="text-emerald-100 hover:text-white p-1 rounded-lg hover:bg-emerald-700/50 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-4 bg-slate-50 space-y-3">
            {/* Agent greeting speech bubble */}
            <div className="flex items-start gap-2 max-w-[90%]">
              <div className="bg-white p-3 rounded-2xl rounded-tr-none rtl:rounded-tr-2xl rtl:rounded-tl-none shadow-sm border border-slate-200 text-xs text-slate-700 space-y-1">
                <p className="font-semibold text-emerald-800 text-[11px] font-['Cairo','Outfit',sans-serif]">مستشار حجوزات أبيكس</p>
                <p>{language === 'ar' ? 'مرحباً بك! يسعدنا مساعدتك في اختيار السيارة وتأكيد حجزك بأفضل سعر.' : 'Hello! Welcome to Apex Car Rental. How can we help you plan your journey today?'}</p>
                <div className="text-[10px] text-slate-400 text-end flex items-center justify-end gap-1">
                  <span>الآن</span>
                  <CheckCheck className="w-3 h-3 text-emerald-600" />
                </div>
              </div>
            </div>

            {selectedCarForInquiry && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 flex items-center gap-3">
                <img
                  src={selectedCarForInquiry.images[0]}
                  alt={selectedCarForInquiry.name}
                  className="w-12 h-10 object-cover rounded-lg"
                />
                <div className="text-xs">
                  <div className="font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">{selectedCarForInquiry.name}</div>
                  <div className="text-amber-700 font-semibold">{formatPrice(selectedCarForInquiry.dailyRate)} / {t.day}</div>
                </div>
              </div>
            )}

            {/* Editable message draft */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-semibold text-slate-600 flex items-center gap-1 font-['Cairo','Outfit',sans-serif]">
                <Sparkles className="w-3 h-3 text-amber-500" />
                رسالتك المباشرة:
              </label>
              <textarea
                id="whatsapp-message-input"
                rows={2}
                value={customMsg || defaultTemplate}
                onChange={(e) => setCustomMsg(e.target.value)}
                className="w-full text-xs p-2.5 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none text-slate-800"
              />
            </div>

            {/* Send button */}
            <button
              id="send-whatsapp-direct-btn"
              onClick={handleOpenWhatsApp}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2.5 px-4 rounded-xl text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-600/25 transition-colors cursor-pointer font-['Cairo','Outfit',sans-serif]"
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
              <span>بدء المحادثة على واتساب الآن</span>
            </button>
            <p className="text-[10px] text-center text-slate-400">
              اتصال مباشر عبر رقم الواتساب الرسمي +213 555 12 34 56
            </p>
          </div>
        </div>
      )}

      {/* Floating Main Button */}
      <button
        id="floating-whatsapp-btn"
        onClick={() => setIsOpen(!isOpen)}
        className="relative group flex items-center gap-3 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 sm:px-4 sm:py-3.5 rounded-full shadow-xl shadow-emerald-500/35 hover:shadow-emerald-500/50 hover:scale-105 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="Chat on WhatsApp 24/7"
      >
        {/* Pulsing radar ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-400 opacity-70 animate-ping"></span>
        
        <div className="relative flex items-center gap-2.5">
          <MessageCircle className="w-6 h-6 stroke-[2.2]" />
          <span className="hidden sm:inline font-bold text-sm tracking-wide font-['Cairo','Outfit',sans-serif]">
            واتساب 24/7
          </span>
        </div>

        {/* Live indicator dot */}
        <span className="absolute -top-1 -end-1 w-4 h-4 bg-amber-400 border-2 border-white rounded-full flex items-center justify-center">
          <span className="w-1.5 h-1.5 bg-slate-950 rounded-full animate-pulse"></span>
        </span>
      </button>
    </div>
  );
};
