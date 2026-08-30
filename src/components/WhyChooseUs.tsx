import React from 'react';
import { Clock, ShieldCheck, Award, CheckCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const WhyChooseUs: React.FC = () => {
  const { t, language } = useLanguage();

  return (
    <section id="why-choose-us-section" className="py-16 sm:py-24 bg-white relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-0 end-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-14">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full uppercase tracking-wider border border-blue-100 font-['Cairo','Outfit',sans-serif]">
            <Award className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.whyChooseTag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif] tracking-tight">
            {t.whyChooseHeading}
          </h2>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            {t.whyChooseSubtitle}
          </p>
        </div>

        {/* 3 Core Highlight Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          
          {/* 1. 24/7 Online Booking */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold mb-6 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Clock className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-['Cairo','Outfit',sans-serif]">
              {t.pillar1Title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {t.pillar1Desc}
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'تأكيد فوري للحجز بدون انتظار' : 'Instant confirmation, no waiting'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'تسليم السيارة في المطار حتى في الرحلات المتأخرة' : 'Late-night airport curbside handovers'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'دعم مستمر عبر واتساب 24/7' : '24/7 live WhatsApp concierge support'}</span>
              </li>
            </ul>
          </div>

          {/* 2. Best Price Guarantee */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-slate-900 text-blue-400 flex items-center justify-center font-bold mb-6 shadow-md shadow-slate-950/20 group-hover:scale-105 transition-transform">
              <Award className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-['Cairo','Outfit',sans-serif]">
              {t.pillar2Title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {t.pillar2Desc}
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'بدون أي رسوم خفية أو زيادات' : 'Zero hidden service surcharges'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'إلغاء مجاني حتى 24 ساعة قبل الموعد' : 'Free cancellation up to 24h before'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'الدفع نقداً أو بالبطاقة عند الاستلام' : 'Flexible payment on car handover'}</span>
              </li>
            </ul>
          </div>

          {/* 3. Clean & Inspected Fleet */}
          <div className="bg-slate-50 rounded-3xl p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow relative overflow-hidden group">
            <div className="w-14 h-14 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold mb-6 shadow-md shadow-emerald-600/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-7 h-7 stroke-[2.2]" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 font-['Cairo','Outfit',sans-serif]">
              {t.pillar3Title}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed mb-4">
              {t.pillar3Desc}
            </p>
            <ul className="space-y-2 text-xs text-slate-700 font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'فحص تقني وميكانيكي شامل قبل كل تسليم' : '100-point safety & brake check'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'تنظيف وتعقيم داخلي وخارجي فائق الجودة' : 'Odorless, detailed hospital-grade clean'}</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{language === 'ar' ? 'سيارات حديثة ونظيفة بحالة الوكالة' : 'New models & modern fleet'}</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Confidence Stats Ribbon */}
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 shadow-xl border border-slate-800">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x lg:rtl:divide-x-reverse divide-slate-800">
            <div className="p-2">
              <div className="text-3xl sm:text-4xl font-black text-blue-400 font-['Outfit','Cairo',sans-serif]">
                100%
              </div>
              <span className="text-xs text-slate-400 font-medium mt-1 block">
                {t.stat1Label}
              </span>
            </div>

            <div className="p-2">
              <div className="text-3xl sm:text-4xl font-black text-blue-400 font-['Outfit','Cairo',sans-serif]">
                24/7
              </div>
              <span className="text-xs text-slate-400 font-medium mt-1 block">
                {t.stat2Label}
              </span>
            </div>

            <div className="p-2 pt-6 lg:pt-2">
              <div className="text-3xl sm:text-4xl font-black text-blue-400 font-['Outfit','Cairo',sans-serif]">
                0 د.ج
              </div>
              <span className="text-xs text-slate-400 font-medium mt-1 block">
                {t.stat3Label}
              </span>
            </div>

            <div className="p-2 pt-6 lg:pt-2">
              <div className="text-3xl sm:text-4xl font-black text-blue-400 font-['Outfit','Cairo',sans-serif]">
                4.9 ★
              </div>
              <span className="text-xs text-slate-400 font-medium mt-1 block">
                {t.stat4Label}
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
