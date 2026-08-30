import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle, MessageCircle, ChevronDown, HelpCircle } from 'lucide-react';
import { RENTAL_LOCATIONS } from '../data/addons';
import { generateWhatsAppUrl } from '../utils/bookingUtils';
import { useLanguage } from '../context/LanguageContext';

export const ContactSection: React.FC = () => {
  const { t, formatPrice, language } = useLanguage();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: language === 'ar' ? 'استفسار عام' : 'General Inquiry',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const faqs = language === 'ar' ? [
    {
      q: 'ما هي الوثائق المطلوبة لاستئجار سيارة في الجزائر؟',
      a: 'تحتاج إلى رخصة سياقة سارية المفعول (سنة أقدمية على الأقل)، بطاقة الهوية الوطنية أو جواز السفر للمغتربين والسياح، ومبلغ الضمان التأميني الذي يُرد بالكامل عند إرجاع السيارة.',
    },
    {
      q: 'هل يشترط دفع مسبق أو تسبيق عبر الموقع؟',
      a: 'لا! الحجز عبر موقعنا مجاني 100% وبدون أي دفع مسبق. الدفع يتم مباشرة عند استلام السيارة نقداً أو عبر البطاقة البنكية (CIB / الذهبية / Edahabia).',
    },
    {
      q: 'هل يمكن استلام السيارة في مطار الجزائر وتسليمها في وهران أو قسنطينة؟',
      a: 'نعم! نوفر خدمة التوصيل والاستلام بين مختلف المدن والمطارات الرئيسية (مطار هواري بومدين، وهران السانية، سطيف، قسنطينة) بمرونة تامة.',
    },
    {
      q: 'ماذا لو تأخرت رحلتي الجوية القادمة إلى الجزائر؟',
      a: 'إذا قمت بإدخال رقم رحلتك عند الحجز، فإن فريقنا في المطار يتابع مواعيد الرحلات مباشرة وسيتم انتظارك في قاعة الوصول دون أي رسوم إضافية.',
    },
    {
      q: 'ما هي سياسة الوقود المتبعة؟',
      a: 'نعتمد سياسة ممتلئ إلى ممتلئ (Full-to-Full). تستلم السيارة بخزان وقود ممتلئ بالكامل وتعيدها ممتلئة.',
    },
  ] : [
    {
      q: 'What documents do I need to rent a car?',
      a: 'You will need a valid driver’s license (held for at least 1 year), a passport or national ID, and a security deposit payable on handover. International drivers can use their national or international permit.',
    },
    {
      q: 'Is there a security deposit required upfront?',
      a: 'No upfront pre-payment or deposit is required at online booking! Payment and deposit are settled at vehicle handover, and fully released upon return.',
    },
    {
      q: 'Can I pick up at Algiers Airport and drop off in Oran?',
      a: 'Yes! We support flexible one-way rentals between all our airport terminals, downtown offices, and direct doorstep hotel deliveries across Algeria.',
    },
    {
      q: 'What happens if my flight is delayed?',
      a: 'If you provide your flight number when reserving, our 24/7 airport team monitors real-time flight tracking and adjusts your vehicle handover time automatically at no extra fee.',
    },
    {
      q: 'What is your fuel policy?',
      a: 'We operate on a fair Full-to-Full policy. You receive the vehicle with a 100% full tank and return it full.',
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
  };

  const handleWhatsAppContact = () => {
    const msg = language === 'ar'
      ? `مرحباً فريق أبيكس كارس الجزائر! 👋 أود الاستفسار حول كراء السيارات:\nالاسم: ${formData.name || 'عميل'}\nالرسالة: ${formData.message || 'أود معرفة السيارات المتوفرة للأسابيع القادمة.'}`
      : `Hello Apex Algeria Support! 👋 I have a question regarding car rentals:\nName: ${formData.name || 'Visitor'}\nMessage: ${formData.message || 'I would like more information about fleet availability.'}`;
    window.open(generateWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
  };

  return (
    <div id="contact-page-container" className="py-12 sm:py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-blue-50 px-3.5 py-1 rounded-full uppercase tracking-wider border border-blue-100">
            <Phone className="w-3.5 h-3.5 text-blue-600" />
            <span>{t.contactBadge}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif] tracking-tight">
            {t.contactTitle}
          </h1>
          <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto">
            {t.contactSubtitle}
          </p>
        </div>

        {/* Contact Grid: Info Cards + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Col: Contact Info & Hubs */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Box */}
            <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-8 space-y-6 border border-slate-800 shadow-xl">
              <div>
                <span className="text-xs uppercase font-bold text-blue-400 tracking-wider font-['Cairo','Outfit',sans-serif]">{t.alwaysAvailable}</span>
                <h3 className="text-xl font-bold font-['Cairo','Outfit',sans-serif] text-white mt-1">
                  {t.hotlineTitle}
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                <a
                  href="tel:+213555123456"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t.phoneSupport}</span>
                    <span className="text-white font-bold text-sm font-mono dir-ltr">+213 (0) 555 12 34 56</span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleWhatsAppContact}
                  className="w-full flex items-center gap-3 p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 hover:bg-emerald-900/40 text-start transition-colors cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-emerald-300 block text-[11px]">{t.whatsappLiveChat}</span>
                    <span className="text-white font-bold text-sm font-mono dir-ltr">+213 555 12 34 56 (متاح الآن)</span>
                  </div>
                </button>

                <a
                  href="mailto:contact@apexrent-dz.com"
                  className="flex items-center gap-3 p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-blue-400 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">{t.emailSupport}</span>
                    <span className="text-white font-bold text-sm font-mono">contact@apexrent-dz.com</span>
                  </div>
                </a>
              </div>

              <div className="pt-2 border-t border-slate-900 flex items-center gap-2 text-slate-400 text-xs">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>{t.workingHours247}</span>
              </div>
            </div>

            {/* Branch Hubs List */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-3">
              <h4 className="font-bold text-sm text-slate-900 font-['Cairo','Outfit',sans-serif] uppercase tracking-wider flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                {t.branchHubsTitle}
              </h4>
              <div className="space-y-2 text-xs">
                {RENTAL_LOCATIONS.map((loc) => (
                  <div
                    key={loc.id}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between"
                  >
                    <div>
                      <span className="font-bold text-slate-800 block">{loc.name}</span>
                      <span className="text-[10px] text-slate-400">{loc.tag} • مفتوح 24/7</span>
                    </div>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-100">
                      {loc.fee === 0 ? (language === 'ar' ? 'تسليم مجاني' : 'Free Handover') : `+${formatPrice(loc.fee)}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Col: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs">
              <div className="mb-6 space-y-1">
                <h3 className="text-xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">
                  {t.sendInquiryTitle}
                </h3>
                <p className="text-xs text-slate-500">
                  {t.sendInquirySubtitle}
                </p>
              </div>

              {submitted ? (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3 animate-in zoom-in-95 duration-200">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="font-bold text-base text-emerald-950 font-['Cairo','Outfit',sans-serif]">
                    {language === 'ar' ? `شكراً لك، ${formData.name}!` : `Thank You, ${formData.name}!`}
                  </h4>
                  <p className="text-xs text-emerald-800 max-w-sm mx-auto">
                    {language === 'ar'
                      ? `تم استلام رسالتك بنجاح. سيتصل بك فريق خدمة العملاء في أقرب وقت عبر البريد الإلكتروني (${formData.email}) أو الهاتف.`
                      : `Your message has been received. Our concierge will contact you shortly via email (${formData.email}) or phone.`}
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', phone: '', subject: language === 'ar' ? 'استفسار عام' : 'General Inquiry', message: '' });
                    }}
                    className="text-xs font-bold text-blue-600 hover:underline pt-2 cursor-pointer font-['Cairo','Outfit',sans-serif]"
                  >
                    {language === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">{t.fullNameLabel} *</label>
                      <input
                        type="text"
                        required
                        placeholder="الاسم الكامل"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">{t.emailLabel} *</label>
                      <input
                        type="email"
                        required
                        placeholder="example@mail.dz"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-1">{t.phoneLabel}</label>
                      <input
                        type="tel"
                        placeholder="0555 12 34 56"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 mb-1">{t.inquiryTopic}</label>
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none cursor-pointer"
                      >
                        <option value="General Inquiry">{language === 'ar' ? 'استفسار عام عن الأسطول' : 'General Fleet Inquiry'}</option>
                        <option value="Airport Pickup">{language === 'ar' ? 'استلام من المطار والتوصيل' : 'Airport Curbside Delivery'}</option>
                        <option value="Corporate / Long Term">{language === 'ar' ? 'كراء طويل المدى للشركات' : 'Long-Term / Corporate Rental'}</option>
                        <option value="Modify Existing Booking">{language === 'ar' ? 'تعديل أو استفسار عن حجز سابق' : 'Modify Existing Reservation'}</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">{t.messageLabel} *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder={language === 'ar' ? 'يرجى كتابة استفسارك أو نوع السيارة والتواريخ المطلوبة...' : 'Please let us know which car you are interested in, dates, or specific handover instructions...'}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      id="contact-form-submit-btn"
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-full text-xs flex items-center gap-2 shadow-md shadow-blue-500/20 transition-all cursor-pointer font-['Cairo','Outfit',sans-serif]"
                    >
                      <Send className="w-4 h-4 rtl:rotate-180" />
                      <span>{t.submitInquiryBtn}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleWhatsAppContact}
                      className="text-emerald-700 hover:text-emerald-800 font-bold text-xs flex items-center gap-1.5 cursor-pointer font-['Cairo','Outfit',sans-serif]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{t.chatWhatsAppCTA}</span>
                    </button>
                  </div>

                </form>
              )}
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-xs space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-1">
            <h3 className="text-2xl font-bold text-slate-900 font-['Cairo','Outfit',sans-serif]">
              {t.faqTitle}
            </h3>
            <p className="text-xs text-slate-500">
              {t.faqSubtitle}
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="border border-slate-200 rounded-2xl overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-4 text-start flex items-center justify-between gap-4 bg-slate-50/50 hover:bg-slate-50 font-bold text-xs sm:text-sm text-slate-900 cursor-pointer font-['Cairo','Outfit',sans-serif]"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-blue-600 shrink-0" />
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform ${
                      activeFaq === i ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>
                {activeFaq === i && (
                  <div className="p-4 pt-2 text-xs text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
