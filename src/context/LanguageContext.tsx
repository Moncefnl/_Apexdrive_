import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ar' | 'en';

export interface Translations {
  // Common / Brand
  brandName: string;
  brandTagline: string;
  rentals: string;
  currency: string;
  currencySymbol: string;
  perDay: string;
  save: string;
  day: string;
  days: string;
  close: string;
  cancel: string;
  confirm: string;
  verified: string;
  recommended: string;
  all: string;
  or: string;
  
  // Navigation & Header
  navHome: string;
  navFleet: string;
  navContact: string;
  navMyBookings: string;
  bookNowBtn: string;
  call247: string;
  headerTopBanner1: string;
  headerTopBanner2: string;
  switchLanguage: string;
  
  // Hero Section
  heroBadge: string;
  heroTitle1: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroFeature1: string;
  heroFeature2: string;
  heroFeature3: string;
  pickupDate: string;
  dropoffDate: string;
  carType: string;
  searchCarsBtn: string;
  pickupLocation: string;
  dropoffLocation: string;
  viewAllFleetModels: string;
  allCategories: string;

  // Categories
  catAll: string;
  catSUV: string;
  catSedan: string;
  catLuxury: string;
  catSports: string;
  catElectric: string;

  // Car Card
  dailyRateLabel: string;
  viewDetailsBtn: string;
  modelYear: string;
  instantConfirmation: string;
  seats: string;
  climateControl: string;
  standardAC: string;
  availableNow: string;

  // Featured Section
  featuredBadge: string;
  featuredTitle: string;
  featuredSubtitle: string;
  exploreAllFleetBtn: string;

  // Why Choose Us
  whyChooseBadge: string;
  whyChooseTitle: string;
  whyChooseSubtitle: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar1Point1: string;
  pillar1Point2: string;
  pillar1Point3: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar2Point1: string;
  pillar2Point2: string;
  pillar2Point3: string;
  pillar3Title: string;
  pillar3Desc: string;
  pillar3Point1: string;
  pillar3Point2: string;
  pillar3Point3: string;
  stat1Num: string;
  stat1Label: string;
  stat2Num: string;
  stat2Label: string;
  stat3Num: string;
  stat3Label: string;
  stat4Num: string;
  stat4Label: string;

  // Testimonials
  testimonialsBadge: string;
  testimonialsTitle: string;
  testimonialsSubtitle: string;
  rentedVehicle: string;

  // CTA Banner
  ctaTitle: string;
  ctaSubtitle: string;
  ctaFleetBtn: string;
  ctaContactBtn: string;

  // Fleet Page
  fleetBreadcrumb: string;
  fleetTitle: string;
  fleetSubtitle: string;
  searchPlaceholder: string;
  filtersBtn: string;
  sortByLabel: string;
  sortRecommended: string;
  sortPriceAsc: string;
  sortPriceDesc: string;
  sortRating: string;
  maxDailyRate: string;
  transmission: string;
  transmissionAll: string;
  transmissionAuto: string;
  transmissionManual: string;
  minimumSeats: string;
  resetAll: string;
  showingVehicles: string;
  noMatchingTitle: string;
  noMatchingDesc: string;

  // Car Details Modal
  vehicleSpecs: string;
  aboutVehicle: string;
  keyFeatures: string;
  includedFree: string;
  rentalPrice: string;
  pickupTime: string;
  dropoffTime: string;
  popularAddons: string;
  estimatedTotal: string;
  proceedToBookBtn: string;
  inquireWhatsAppBtn: string;
  noUpfrontReq: string;
  share: string;
  copied: string;
  customerReviews: string;
  passengers: string;
  luggageCapacity: string;
  fuelPowertrain: string;
  doors: string;
  efficiencyRange: string;
  horsepower: string;

  // Booking Modal
  bookingModalTitle: string;
  step1Title: string;
  step2Title: string;
  step3Title: string;
  rentalPeriod: string;
  handoverLocations: string;
  selectAddonsTitle: string;
  customerInfoTitle: string;
  fullNameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  licenseLabel: string;
  flightNumberLabel: string;
  flightNumberHelp: string;
  specialRequestsLabel: string;
  specialRequestsPlaceholder: string;
  paymentNotice: string;
  reviewBookingTitle: string;
  baseRental: string;
  selectedAddonsTotal: string;
  taxesFees: string;
  grandTotalLabel: string;
  confirmBookingBtn: string;
  bookingSuccessTitle: string;
  bookingRefLabel: string;
  bookingSuccessDesc: string;
  printVoucherBtn: string;
  sendWhatsAppVoucherBtn: string;
  backToHomeBtn: string;
  previousStep: string;
  nextStep: string;

  // Contact Page
  contactBadge: string;
  contactTitle: string;
  contactSubtitle: string;
  alwaysAvailable: string;
  hotline247: string;
  tollFreePhone: string;
  whatsappLiveChat: string;
  emailInquiries: string;
  operatingHours: string;
  pickupHubsTitle: string;
  freeHandover: string;
  sendInquiryTitle: string;
  sendInquirySubtitle: string;
  inquiryTopicLabel: string;
  topicGeneral: string;
  topicAirport: string;
  topicCorporate: string;
  topicModify: string;
  yourMessageLabel: string;
  submitInquiryBtn: string;
  inquirySuccessTitle: string;
  inquirySuccessDesc: string;
  sendAnotherMessage: string;
  faqsTitle: string;
  faqsSubtitle: string;

  // My Bookings Modal
  myBookingsTitle: string;
  myBookingsSubtitle: string;
  activeBookings: string;
  noBookingsTitle: string;
  noBookingsDesc: string;
  browseFleetBtn: string;
  bookingStatusConfirmed: string;
  cancelBookingBtn: string;
  cancelConfirmPrompt: string;
  viewReceipt: string;

  // Floating WhatsApp
  whatsappTitle: string;
  whatsappAgentStatus: string;
  whatsappGreetingName: string;
  whatsappGreetingText: string;
  whatsappMsgLabel: string;
  startWhatsAppChatBtn: string;

  // Footer
  footerAbout: string;
  footerFleet: string;
  footerNav: string;
  footerContact: string;
  footerRights: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDamage: string;
}

export const translations: Record<Language, Translations> = {
  ar: {
    brandName: 'أبيكس لتأجير السيارات',
    brandTagline: 'أسطول متميز • حجز فوري 24/7',
    rentals: 'الجزائر',
    currency: 'د.ج',
    currencySymbol: 'د.ج',
    perDay: 'يومياً',
    save: 'وفّر',
    day: 'يوم',
    days: 'أيام',
    close: 'إغلاق',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    verified: 'موثّق',
    recommended: 'موصى به',
    all: 'الكل',
    or: 'أو',

    navHome: 'الرئيسية',
    navFleet: 'أسطول السيارات',
    navContact: 'الفروع والتواصل',
    navMyBookings: 'حجوزاتي',
    bookNowBtn: 'احجز الآن',
    call247: 'اتصال 24/7: 0555 12 34 56',
    headerTopBanner1: 'حجز إلكتروني فوري على مدار 24 ساعة وتوصيل مجاني للمطارات',
    headerTopBanner2: 'أسطول معقم ومفحوص بنسبة 100% بدون أي رسوم خفية',
    switchLanguage: 'English',

    heroBadge: 'خدمة تأجير سيارات فاخرة واقتصادية 24/7 في الجزائر',
    heroTitle1: 'استأجر سيارتك المثالية',
    heroTitleHighlight: 'لكل رحلاتك في الجزائر',
    heroSubtitle: 'أسطول حديث ومفحوص بأعلى معايير الأمان مع تأكيد فوري بالدينار الجزائري، بدون أي رسوم خفية ودعم هاتفي وواتساب على مدار الساعة.',
    heroFeature1: 'إلغاء مجاني قبل 24 ساعة',
    heroFeature2: 'دفع مرن عند استلام السيارة',
    heroFeature3: 'توصيل مباشر حتى باب المطار والفندق',
    pickupDate: 'تاريخ الاستلام',
    dropoffDate: 'تاريخ الإرجاع',
    carType: 'نوع السيارة',
    searchCarsBtn: 'البحث عن السيارات المتاحة',
    pickupLocation: 'مكان الاستلام:',
    dropoffLocation: 'مكان الإرجاع:',
    viewAllFleetModels: 'أو تصفح جميع سيارات الأسطول ←',
    allCategories: 'جميع الفئات (الكل)',

    catAll: '⭐ الفئات المميزة',
    catSUV: 'سيارات الدفع الرباعي (SUV)',
    catSedan: 'سيدان وعائلية مريحة',
    catLuxury: 'فاخرة وفخمة',
    catSports: 'رياضية ومكشوفة',
    catElectric: 'كهربائية وهجينة',

    dailyRateLabel: 'السعر اليومي',
    viewDetailsBtn: 'عرض التفاصيل',
    modelYear: 'موديل',
    instantConfirmation: 'تأكيد فوري • إلغاء مجاني',
    seats: 'مقاعد',
    climateControl: 'مكيّف هواء إلكتروني',
    standardAC: 'مكيّف قياسي',
    availableNow: 'متاحة الآن',

    featuredBadge: 'سيارات مختارة بأفضل الأسعار',
    featuredTitle: 'أبرز عروض وأسطول السيارات',
    featuredSubtitle: 'استكشف سياراتنا الأكثر طلباً في الجزائر، معقمة ومجهزة بأعلى معايير الجاهزية والراحة.',
    exploreAllFleetBtn: 'استكشف جميع سيارات الأسطول',

    whyChooseBadge: 'معايير الجودة والضمان',
    whyChooseTitle: 'لماذا تختار أبيكس درايف الجزائر؟',
    whyChooseSubtitle: 'نقدم تجربة استئجار سيارات فريدة من نوعها في الجزائر تجمع بين الشفافية، الأسعار العادلة بالدينار، والخدمة الاستثنائية.',
    pillar1Title: 'حجز فوري 24/7 عبر الإنترنت',
    pillar1Desc: 'احجز سيارتك في أقل من دقيقة مع احتساب السعر المباشر بالدينار الجزائري واستلام فوري لوصل الحجز عبر الواتساب.',
    pillar1Point1: 'تأكيد فوري بدون انتظار',
    pillar1Point2: 'تسليم في المطار حتى في أوقات متأخرة',
    pillar1Point3: 'مرافقة ومساعدة فورية عبر الواتساب',
    pillar2Title: 'ضمان أفضل الأسعار بالدينار',
    pillar2Desc: 'نحن أصحاب الأسطول المباشر؛ لا توجد أي عمولات وسطاء أو رسوم خفية. السعر الذي تراه هو السعر الصافي الذي تدفعه.',
    pillar2Point1: 'بدون أي رسوم إضافية غير معلنة',
    pillar2Point2: 'إلغاء وتعديل مجاني للموعد',
    pillar2Point3: 'الدفع عند المعاينة واستلام المفاتيح',
    pillar3Title: 'أسطول حديث ومعقم بالكامل',
    pillar3Desc: 'تخضع كل سيارة لفحص ميكانيكي وتقني دقيق يشمل 100 نقطة فحص وتنظيف شامل ومعقم قبل كل عملية تسليم.',
    pillar3Point1: 'فحص شامل للمكابح والأمان ونظام التوجيه',
    pillar3Point2: 'تنظيف داخلي وتعقيم برائحة منعشة',
    pillar3Point3: 'موديلات حديثة 2024 و2025 بحالة الوكالة',
    stat1Num: '100%',
    stat1Label: 'مفحوصة ومعقمة طبياً',
    stat2Num: '24/7',
    stat2Label: 'خدمة العملاء والمساعدة على الطريق',
    stat3Num: '0 د.ج',
    stat3Label: 'رسوم خفية أو تكاليف غير معلنة',
    stat4Num: '4.9 ★',
    stat4Label: 'أكثر من 2,400+ زبون راضٍ',

    testimonialsBadge: 'آراء الزبائن الموثقة',
    testimonialsTitle: 'ماذا يقول عملاؤنا عنا؟',
    testimonialsSubtitle: 'ثقة متبادلة مع مئات المسافرين، العائلات، ورجال الأعمال في الجزائر وخارجها.',
    rentedVehicle: 'السيارة المستأجرة:',

    ctaTitle: 'هل أنت مستعد للانطلاق في رحلتك القادمة؟',
    ctaSubtitle: 'حجز فوري في أقل من 60 ثانية بالدينار الجزائري. سيارة جاهزة ومضمونة مع إمكانية الدفع عند الاستلام.',
    ctaFleetBtn: 'تصفح كل أسطول السيارات',
    ctaContactBtn: 'تواصل معنا مباشرة',

    fleetBreadcrumb: 'أسطول أبيكس / السيارات المتاحة للإيجار',
    fleetTitle: 'أسطول السيارات الكامل المتاح للتأجير',
    fleetSubtitle: 'اختر سيارتك المناسبة من بين مجموعتنا الواسعة. جميع السيارات مفحوصة ومؤمنة وجاهزة للتسليم الفوري.',
    searchPlaceholder: 'ابحث عن ماركة، موديل أو فئة (مثلاً: رينو، هيونداي، مرسيدس، SUV)...',
    filtersBtn: 'تصفية النتائج',
    sortByLabel: 'الترتيب حسب',
    sortRecommended: 'المقترحة / الأكثر طلباً',
    sortPriceAsc: 'السعر: من الأقل للأعلى',
    sortPriceDesc: 'السعر: من الأعلى للأقل',
    sortRating: 'الأعلى تقييماً من الزبائن',
    maxDailyRate: 'الحد الأقصى للسعر اليومي:',
    transmission: 'ناقل الحركة',
    transmissionAll: 'الكل',
    transmissionAuto: 'أوتوماتيك',
    transmissionManual: 'يدوي',
    minimumSeats: 'الحد الأدنى للمقاعد',
    resetAll: 'إعادة ضبط الكل',
    showingVehicles: 'عرض',
    noMatchingTitle: 'لم نجد أي سيارة مطابقة للبحث',
    noMatchingDesc: 'يرجى تجربة تعديل نطاق السعر أو تغيير فئة البحث.',

    vehicleSpecs: 'المواصفات التقنية للمركبة',
    aboutVehicle: 'نبذة عن السيارة',
    keyFeatures: 'أبرز التجهيزات والمميزات',
    includedFree: 'مزايا مجانية متضمنة مع الإيجار:',
    rentalPrice: 'سعر الإيجار اليومي',
    pickupTime: 'وقت الاستلام',
    dropoffTime: 'وقت الإرجاع',
    popularAddons: 'الإضافات والخدمات المكملة',
    estimatedTotal: 'المبلغ الإجمالي التقديري:',
    proceedToBookBtn: 'متابعة وتأكيد الحجز',
    inquireWhatsAppBtn: 'استفسر عن هذه السيارة عبر واتساب',
    noUpfrontReq: '🔒 لا يلزم دفع مسبق • الدفع عند الاستلام • إلغاء مجاني',
    share: 'مشاركة',
    copied: 'تم النسخ!',
    customerReviews: 'تقييم زبائن حقيقيين',
    passengers: 'ركاب',
    luggageCapacity: 'حقائب سفر كبيرة',
    fuelPowertrain: 'نوع الوقود والمحرك',
    doors: 'أبواب',
    efficiencyRange: 'استهلاك الوقود / المدى',
    horsepower: 'قوة المحرك',

    bookingModalTitle: 'نظام الحجز الإلكتروني الفوري 24/7',
    step1Title: 'التاريخ والمكان والإضافات',
    step2Title: 'بيانات المستأجر',
    step3Title: 'تأكيد الحجز والوصل',
    rentalPeriod: 'مدة الإيجار والمواعيد',
    handoverLocations: 'مواقع الاستلام والإرجاع بالجزائر',
    selectAddonsTitle: 'اختر الإضافات المناسبة لرحلتك',
    customerInfoTitle: 'معلومات السائق والمستأجر',
    fullNameLabel: 'الاسم الكامل *',
    emailLabel: 'البريد الإلكتروني *',
    phoneLabel: 'رقم الهاتف (الجزائر / دولي) *',
    licenseLabel: 'رقم رخصة السياقة *',
    flightNumberLabel: 'رقم الرحلة الجوية (اختياري لمتابعة مواعيد الوصول)',
    flightNumberHelp: 'نقوم بمتابعة رحلتك آلياً لتسليمك السيارة فور وصولك دون تأخير',
    specialRequestsLabel: 'ملاحظات أو طلبات خاصة (اختياري)',
    specialRequestsPlaceholder: 'مثال: تفضيل لون معين، أو طلب استلام في بهو الفندق...',
    paymentNotice: 'الدفع يتم نقداً أو بالبطاقة البنكية/الذهبية عند استلام السيارة ومعاينتها.',
    reviewBookingTitle: 'تفاصيل واحتساب السعر بالدينار الجزائري',
    baseRental: 'قيمة الإيجار الأساسي',
    selectedAddonsTotal: 'إجمالي الخدمات والإضافات',
    taxesFees: 'الرسوم الإدارية والتأمين الأساسي (8%)',
    grandTotalLabel: 'المبلغ الإجمالي المستحق:',
    confirmBookingBtn: 'تأكيد الحجز النهائي واستلام الوصل',
    bookingSuccessTitle: 'تم تأكيد حجزك بنجاح! 🎉',
    bookingRefLabel: 'رقم الحجز المرجعي:',
    bookingSuccessDesc: 'تم إرسال تفاصيل الحجز إلى بريدك الإلكتروني وهاتفك. فريقنا بانتظارك في الموعد المحدد.',
    printVoucherBtn: 'طباعة / تحميل وصل الحجز',
    sendWhatsAppVoucherBtn: 'إرسال وصل الحجز إلى الواتساب',
    backToHomeBtn: 'العودة للصفحة الرئيسية',
    previousStep: 'السابق',
    nextStep: 'التالي',

    contactBadge: 'خدمة الزبائن والدعم 24/7',
    contactTitle: 'الفروع والتواصل في الجزائر',
    contactSubtitle: 'هل لديك استفسار، ترغب في استلام السيارة عند بوابة المطار، أو تخطط لإيجار طويل المدى؟ فريقنا متواجد لخدمتك.',
    alwaysAvailable: 'متواجدون دائماً لخدمتكم',
    hotline247: 'الخط الساخن المباشر 24/7',
    tollFreePhone: 'الهاتف المباشر',
    whatsappLiveChat: 'محادثة فورية عبر واتساب',
    emailInquiries: 'البريد الإلكتروني الرسمي',
    operatingHours: 'ساعات العمل: 24 ساعة / 7 أيام في الأسبوع',
    pickupHubsTitle: 'نقاط وفروع الاستلام والتسليم',
    freeHandover: 'تسليم مجاني',
    sendInquiryTitle: 'أرسل لنا استفسارك أو طلبك',
    sendInquirySubtitle: 'املأ الاستمارة وسيتواصل معك مستشار الحجوزات في غضون 15 دقيقة.',
    inquiryTopicLabel: 'موضوع الاستفسار',
    topicGeneral: 'استفسار عام عن الأسطول',
    topicAirport: 'تسليم خاص في المطار',
    topicCorporate: 'تأجير للشركات وإيجار طويل المدى',
    topicModify: 'تعديل حجز حالي',
    yourMessageLabel: 'رسالتك أو تفاصيل طلبك *',
    submitInquiryBtn: 'إرسال الاستفسار الآن',
    inquirySuccessTitle: 'شكراً لك! تم استلام رسالتك بنجاح',
    inquirySuccessDesc: 'سيتواصل معك فريق أبيكس قريباً عبر الهاتف أو الواتساب.',
    sendAnotherMessage: 'إرسال رسالة أخرى',
    faqsTitle: 'الأسئلة الشائعة حول التأجير في الجزائر',
    faqsSubtitle: 'كل ما تحتاج لمعرفته حول شروط الإيجار، الوثائق المطلوبة، والدفع بالدينار الجزائري.',

    myBookingsTitle: 'سجل وإدارة حجوزاتي',
    myBookingsSubtitle: 'تتبع حجوزاتك الحالية والسابقة، وطباعة وصولات الحجز وتفاصيل السيارات.',
    activeBookings: 'الحجوزات المسجلة',
    noBookingsTitle: 'لا توجد أي حجوزات مسجلة حالياً',
    noBookingsDesc: 'لم تقم بإجراء أي حجز بعد. تصفح أسطول سياراتنا واحجز سيارتك في دقيقة واحدة.',
    browseFleetBtn: 'تصفح أسطول السيارات المتاح',
    bookingStatusConfirmed: 'مؤكد وجاهز للاستلام',
    cancelBookingBtn: 'إلغاء هذا الحجز',
    cancelConfirmPrompt: 'هل أنت متأكد من رغبتك في إلغاء هذا الحجز؟',
    viewReceipt: 'عرض وتحميل الوصل',

    whatsappTitle: 'خدمة عملاء أبيكس 24/7',
    whatsappAgentStatus: 'متصل الآن • رد فوري',
    whatsappGreetingName: 'وكيل حجوزات أبيكس درايف الجزائر',
    whatsappGreetingText: 'مرحباً بك! كيف يمكننا مساعدتك اليوم في اختيار وحجز سيارتك المثالية بالجزائر؟',
    whatsappMsgLabel: 'نص رسالتك إلى وكيل الحجوزات:',
    startWhatsAppChatBtn: 'بدء المحادثة على واتساب الآن',

    footerAbout: 'شريكك الموثوق لتأجير السيارات في الجزائر. نوفر لك أسطولاً حديثاً ومتنوعاً من السيارات الاقتصادية، العائلية، والفاخرة بأفضل الأسعار بالدينار الجزائري وشفافية مطلقة.',
    footerFleet: 'أسطول السيارات',
    footerNav: 'روابط سريعة',
    footerContact: 'تواصل معنا في الجزائر',
    footerRights: 'جميع الحقوق محفوظة. شركة أبيكس لتأجير السيارات بالجزائر.',
    footerPrivacy: 'سياسة الخصوصية',
    footerTerms: 'شروط وأحكام الاستئجار',
    footerDamage: 'سياسة التغطية والتأمين',
  },
  en: {
    brandName: 'Apex Car Rental',
    brandTagline: 'Premium Fleet • Instant 24/7 Booking',
    rentals: 'Algeria',
    currency: 'DZD',
    currencySymbol: 'DZD',
    perDay: '/ day',
    save: 'Save',
    day: 'day',
    days: 'days',
    close: 'Close',
    cancel: 'Cancel',
    confirm: 'Confirm',
    verified: 'Verified',
    recommended: 'Recommended',
    all: 'All',
    or: 'or',

    navHome: 'Home',
    navFleet: 'All Fleet',
    navContact: 'Contact & Locations',
    navMyBookings: 'My Bookings',
    bookNowBtn: 'Book Now',
    call247: 'Call 24/7: +213 555 12 34 56',
    headerTopBanner1: '24/7 Instant Online Booking & Free Airport Delivery in Algeria',
    headerTopBanner2: '100% Inspected & Sanitized Fleet with Zero Hidden Fees',
    switchLanguage: 'العربية',

    heroBadge: '24/7 Premium Car Rental in Algeria (DZD Rates)',
    heroTitle1: 'Rent Your Ideal Car for',
    heroTitleHighlight: 'Any Journey in Algeria',
    heroSubtitle: 'Reliable, clean, and 100-point inspected fleet with instant online confirmation in Algerian Dinar (DZD), zero hidden fees, and dedicated 24/7 support.',
    heroFeature1: 'Free 24h Cancellation',
    heroFeature2: 'Flexible Payment on Handover',
    heroFeature3: 'Airport & Hotel Doorstep Delivery',
    pickupDate: 'Pick-up Date',
    dropoffDate: 'Drop-off Date',
    carType: 'Car Type',
    searchCarsBtn: 'Find Available Cars',
    pickupLocation: 'Pickup Location:',
    dropoffLocation: 'Drop-off Location:',
    viewAllFleetModels: 'Or view all fleet vehicles →',
    allCategories: 'All Categories (Any)',

    catAll: '⭐ Top Picks',
    catSUV: 'SUVs & 4x4s',
    catSedan: 'Sedans & Comfort',
    catLuxury: 'Luxury & Executive',
    catSports: 'Sports & Convertibles',
    catElectric: 'Electric & Hybrids',

    dailyRateLabel: 'Daily Rate',
    viewDetailsBtn: 'View Details',
    modelYear: 'Model',
    instantConfirmation: 'Instant Confirmation • Free Cancellation',
    seats: 'Seats',
    climateControl: 'Climate Control A/C',
    standardAC: 'Standard A/C',
    availableNow: 'Available Now',

    featuredBadge: 'Handpicked Vehicles & Top Deals',
    featuredTitle: 'Featured Fleet & Best Daily Rates',
    featuredSubtitle: 'Explore our most requested cars in Algeria, maintained in showroom condition and ready for instant reservation.',
    exploreAllFleetBtn: 'Explore All Fleet Vehicles',

    whyChooseBadge: 'The Apex Standard',
    whyChooseTitle: 'Why Choose Apex Car Rental Algeria',
    whyChooseSubtitle: 'We redefine vehicle rental in Algeria with unmatched reliability, pristine fleet standards, and transparent pricing in Algerian Dinar.',
    pillar1Title: '24/7 Online Instant Booking',
    pillar1Desc: 'Instant vehicle confirmation any hour of the day or night. Reserve within 60 seconds with live DZD rate calculations and instant WhatsApp voucher delivery.',
    pillar1Point1: 'Instant confirmation, no waiting',
    pillar1Point2: 'Late-night airport curbside handovers',
    pillar1Point3: '24/7 live WhatsApp concierge support',
    pillar2Title: 'Best Price Guarantee in DZD',
    pillar2Desc: 'Direct fleet ownership means no broker markups or hidden fees. What you see in DZD is what you pay, with complete transparency.',
    pillar2Point1: 'Zero hidden service surcharges',
    pillar2Point2: 'Free cancellation up to 24h before',
    pillar2Point3: 'Flexible payment on car handover',
    pillar3Title: 'Clean & Inspected Fleet',
    pillar3Desc: 'Every vehicle undergoes a rigorous 100-point mechanical inspection and complete interior sanitization before every single handover.',
    pillar3Point1: '100-point safety & brake check',
    pillar3Point2: 'Odorless, detailed hospital-grade clean',
    pillar3Point3: 'Modern 2024 models in pristine condition',
    stat1Num: '100%',
    stat1Label: 'Inspected & Sanitized',
    stat2Num: '24/7',
    stat2Label: 'Concierge & Road Support',
    stat3Num: '0 DZD',
    stat3Label: 'Hidden Fees or Surcharges',
    stat4Num: '4.9 ★',
    stat4Label: 'Over 2,400+ Happy Drivers',

    testimonialsBadge: 'Verified Driver Feedback',
    testimonialsTitle: 'What Our Drivers Say',
    testimonialsSubtitle: 'Trusted by over 2,400+ business travelers, families, and road-trip enthusiasts across Algeria.',
    rentedVehicle: 'Rented:',

    ctaTitle: 'Ready to Experience the Road with Apex Drive Algeria?',
    ctaSubtitle: 'Instant reservation in under 60 seconds with prices in Algerian Dinar (DZD). Guaranteed readiness and zero cancellation fees.',
    ctaFleetBtn: 'View All Fleet Cars',
    ctaContactBtn: 'Contact Support',

    fleetBreadcrumb: 'Apex Fleet / Available Vehicles in Algeria',
    fleetTitle: 'Our Complete Rental Fleet in Algeria',
    fleetSubtitle: 'Choose from our curated collection of pristine vehicles. Every car is fully serviced, sanitized, and ready with 24/7 support.',
    searchPlaceholder: 'Search car make, model, or category (e.g. Renault, Hyundai, Mercedes, SUV)...',
    filtersBtn: 'Filters',
    sortByLabel: 'Sort by',
    sortRecommended: 'Featured / Recommended',
    sortPriceAsc: 'Price: Low to High',
    sortPriceDesc: 'Price: High to Low',
    sortRating: 'Top Customer Rated',
    maxDailyRate: 'Max Daily Rate:',
    transmission: 'Transmission',
    transmissionAll: 'All',
    transmissionAuto: 'Automatic',
    transmissionManual: 'Manual',
    minimumSeats: 'Minimum Seats',
    resetAll: 'Reset all',
    showingVehicles: 'Showing',
    noMatchingTitle: 'No Matching Vehicles Found',
    noMatchingDesc: "We couldn't find any vehicles matching your current search parameters. Try adjusting your filters or price range.",

    vehicleSpecs: 'Vehicle Specifications',
    aboutVehicle: 'About this Vehicle',
    keyFeatures: 'Key Features & Equipment',
    includedFree: "What's Included Free with this Rental:",
    rentalPrice: 'Rental Price',
    pickupTime: 'Pick-up Time',
    dropoffTime: 'Drop-off Time',
    popularAddons: 'Popular Add-ons',
    estimatedTotal: 'Estimated Total:',
    proceedToBookBtn: 'Proceed to Book Now',
    inquireWhatsAppBtn: 'Inquire this car via WhatsApp',
    noUpfrontReq: '🔒 No upfront payment required • Pay on pickup • Free cancellation',
    share: 'Share',
    copied: 'Copied!',
    customerReviews: 'customer reviews',
    passengers: 'Passengers',
    luggageCapacity: 'Large Suitcases',
    fuelPowertrain: 'Fuel / Powertrain',
    doors: 'Doors',
    efficiencyRange: 'Efficiency / Range',
    horsepower: 'Horsepower',

    bookingModalTitle: '24/7 Online Booking & Instant Reservation',
    step1Title: 'Dates, Locations & Add-ons',
    step2Title: 'Driver Information',
    step3Title: 'Confirmation & Voucher',
    rentalPeriod: 'Rental Period & Schedule',
    handoverLocations: 'Pickup & Drop-off Locations in Algeria',
    selectAddonsTitle: 'Select Recommended Add-ons',
    customerInfoTitle: 'Primary Driver Information',
    fullNameLabel: 'Full Legal Name *',
    emailLabel: 'Email Address *',
    phoneLabel: 'Phone Number (WhatsApp reachable) *',
    licenseLabel: "Driver's License Number *",
    flightNumberLabel: 'Flight Number (Optional for Airport Curbside Delivery)',
    flightNumberHelp: 'We track your incoming flight to adjust vehicle handover time automatically',
    specialRequestsLabel: 'Special Requests or Handover Notes (Optional)',
    specialRequestsPlaceholder: 'e.g. Hotel lobby delivery preference, preferred vehicle color...',
    paymentNotice: 'Payment is completed upon car handover via cash or credit/CIB/Edahabia card.',
    reviewBookingTitle: 'Price Summary in Algerian Dinar (DZD)',
    baseRental: 'Base Vehicle Rental',
    selectedAddonsTotal: 'Selected Add-ons & Extras',
    taxesFees: 'Taxes & Insurance Surcharges (8%)',
    grandTotalLabel: 'Total Amount Due:',
    confirmBookingBtn: 'Confirm Reservation & Generate Voucher',
    bookingSuccessTitle: 'Your Reservation is Confirmed! 🎉',
    bookingRefLabel: 'Booking Reference Code:',
    bookingSuccessDesc: 'A confirmation has been recorded. Our airport concierge team is ready to hand over your car at the agreed time.',
    printVoucherBtn: 'Print / Save Booking Voucher',
    sendWhatsAppVoucherBtn: 'Send Booking Voucher to WhatsApp',
    backToHomeBtn: 'Return to Home',
    previousStep: 'Back',
    nextStep: 'Next',

    contactBadge: '24/7 Dedicated Support in Algeria',
    contactTitle: 'Contact & Branch Locations',
    contactSubtitle: 'Have a question, need airport curbside delivery, or planning an extended fleet rental? Our concierge team is available 24/7.',
    alwaysAvailable: 'Always Available',
    hotline247: '24/7 Customer Hotline',
    tollFreePhone: 'Phone Line',
    whatsappLiveChat: 'Instant WhatsApp Live Chat',
    emailInquiries: 'Email Inquiries',
    operatingHours: 'Operating hours: 24 Hours / 7 Days a Week',
    pickupHubsTitle: 'Pick-up & Drop-off Hubs in Algeria',
    freeHandover: 'Free Handover',
    sendInquiryTitle: 'Send an Inquiry',
    sendInquirySubtitle: 'Fill out the form below and our team will get back to you within 15 minutes.',
    inquiryTopicLabel: 'Inquiry Topic',
    topicGeneral: 'General Fleet Inquiry',
    topicAirport: 'Airport Curbside Delivery',
    topicCorporate: 'Long-Term / Corporate Rental',
    topicModify: 'Modify Existing Reservation',
    yourMessageLabel: 'Your Message or Requirements *',
    submitInquiryBtn: 'Submit Inquiry',
    inquirySuccessTitle: 'Thank You! Your message has been received',
    inquirySuccessDesc: 'Our concierge will contact you shortly via email or WhatsApp.',
    sendAnotherMessage: 'Send another message',
    faqsTitle: 'Frequently Asked Questions',
    faqsSubtitle: 'Everything you need to know about our fleet, rates in DZD, and rental terms in Algeria.',

    myBookingsTitle: 'My Reservations & Booking History',
    myBookingsSubtitle: 'View active car bookings, print official vouchers, or manage trip dates.',
    activeBookings: 'Active Reservations',
    noBookingsTitle: 'No Active Reservations Found',
    noBookingsDesc: "You haven't made any car reservations yet. Explore our fleet and book in 60 seconds.",
    browseFleetBtn: 'Browse Available Fleet',
    bookingStatusConfirmed: 'Confirmed & Ready for Handover',
    cancelBookingBtn: 'Cancel Reservation',
    cancelConfirmPrompt: 'Are you sure you want to cancel this booking?',
    viewReceipt: 'View & Download Voucher',

    whatsappTitle: 'Apex 24/7 Car Concierge Algeria',
    whatsappAgentStatus: 'Online • Replies instantly',
    whatsappGreetingName: 'Apex Algeria Reservations Agent',
    whatsappGreetingText: 'Hello! Welcome to Apex Car Rental Algeria. How can we help you plan your journey today?',
    whatsappMsgLabel: 'Your message to our agent:',
    startWhatsAppChatBtn: 'Start WhatsApp Chat Now',

    footerAbout: 'Your trusted car rental partner in Algeria. From compact city cars and family SUVs to executive luxury sedans, we deliver pristine vehicles with guaranteed transparent pricing in Algerian Dinar (DZD).',
    footerFleet: 'Our Fleet',
    footerNav: 'Navigation',
    footerContact: 'Contact Us in Algeria',
    footerRights: 'Apex Car Rental Algeria Inc. All rights reserved.',
    footerPrivacy: 'Privacy Policy',
    footerTerms: 'Rental Terms & Conditions',
    footerDamage: 'Damage Protection Policy',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: Translations;
  dir: 'rtl' | 'ltr';
  formatPrice: (amount: number) => string;
  formatPricePerDay: (amount: number) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('apex_language');
      if (saved === 'ar' || saved === 'en') return saved;
    } catch {
      // fallback
    }
    return 'ar'; // Defaulting to Arabic per requirement
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem('apex_language', lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = translations[language];
  const dir = language === 'ar' ? 'rtl' : 'ltr';

  const formatPrice = (amount: number): string => {
    const formatted = new Intl.NumberFormat(language === 'ar' ? 'fr-DZ' : 'en-US', {
      maximumFractionDigits: 0,
    }).format(amount);
    return language === 'ar' ? `${formatted} د.ج` : `${formatted} DZD`;
  };

  const formatPricePerDay = (amount: number): string => {
    const formatted = formatPrice(amount);
    return language === 'ar' ? `${formatted} / يوم` : `${formatted} / day`;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        dir,
        formatPrice,
        formatPricePerDay,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
