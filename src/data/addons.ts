import { BookingAddon } from '../types';

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'full-protection',
    name: 'تأمين شامل بدون أي اقتطاع (Full Zero-Excess)',
    description: 'تغطية شاملة 100% للخدوش، الحوادث، الزجاج، المرايا والإطارات بدون أي مصاريف إضافية.',
    pricePerDay: 2500,
    priceType: 'per_day',
    icon: 'ShieldCheck',
  },
  {
    id: 'child-seat',
    name: 'مقعد أمان للأطفال والرضع (ISOFIX)',
    description: 'مقعد أمان معتمد ومريح ومطابق للمعايير الدولية للسلامة لحماية أطفالك طوال الرحلة.',
    pricePerDay: 1000,
    priceType: 'per_day',
    icon: 'Baby',
  },
  {
    id: 'additional-driver',
    name: 'إضافة سائق ثانٍ معتمد قانونياً',
    description: 'إمكانية مشاركة القيادة مع شخص آخر مؤهل مع كامل التغطية التأمينية القانونية.',
    pricePerDay: 1200,
    priceType: 'per_day',
    icon: 'Users',
  },
  {
    id: 'gps-navigation',
    name: 'جهاز GPS + نقطة واي فاي 4G محمولة',
    description: 'خرائط الجزائر المحدثة بدون إنترنت مع راوتر واي فاي إنترنت مفتوح في السيارة.',
    pricePerDay: 900,
    priceType: 'per_day',
    icon: 'MapPin',
  },
  {
    id: 'express-airport-meet',
    name: 'تسليم VIP خاص عند بوابة المطار (Curbside Delivery)',
    description: 'استلام مباشر فور خروجك من صالة الوصول بالمطار دون أي انتظار في الطوابير.',
    pricePerDay: 3000,
    priceType: 'flat',
    icon: 'PlaneTakeoff',
  },
];

export const RENTAL_LOCATIONS = [
  { id: 'algiers-airport', name: 'مطار الجزائر الدولي - هواري بومدين (المحطة 1 & 2)', fee: 0, tag: 'المطار' },
  { id: 'algiers-downtown', name: 'وسط الجزائر العاصمة (شارع ديدوش مراد / ساحة أودان)', fee: 0, tag: 'وسط المدينة' },
  { id: 'sidi-yahia', name: 'حيدرة / سيدي يحيى (المنطقة الدبلوماسية والتجارية)', fee: 0, tag: 'فرع العاصمة' },
  { id: 'oran-airport', name: 'مطار وهران الدولي - أحمد بن بلة', fee: 0, tag: 'المطار' },
  { id: 'oran-downtown', name: 'وسط مدينة وهران (واجهة البحر / حي العقيد لطفي)', fee: 0, tag: 'فرع وهران' },
  { id: 'constantine-airport', name: 'مطار قسنطينة - محمد بوضياف الدولي', fee: 0, tag: 'المطار' },
  { id: 'hotel-delivery', name: 'توصيل مباشر حتى باب الفندق أو مقر الإقامة بالجزائر', fee: 2500, tag: 'توصيل خاص' },
];

export const TESTIMONIALS = [
  {
    id: '1',
    name: 'كريم بن عيسى',
    role: 'إطار بشركة طاقة ومسافر دائم',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'استأجرت رينو كليو 5 من مطار هواري بومدين، كان التسليم في قمة الاحترافية وفي أقل من 5 دقائق. السعر بالدينار الجزائري واضح وبدون أي تكاليف مخفية.',
    car: 'Renault Clio 5',
  },
  {
    id: '2',
    name: 'ياسمين زروقي',
    role: 'صانعة محتوى ومسافرة',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'تجربة استثنائية مع هيونداي توسان في رحلتنا إلى وهران والساحل الغربي. السيارة كانت نظيفة جداً وبحالة الوكالة ومكيفها ممتاز. شكراً لفريق أبيكس!',
    car: 'Hyundai Tucson 2024',
  },
  {
    id: '3',
    name: 'سمير بلقاسم',
    role: 'رجل أعمال مغترب',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    rating: 5,
    comment: 'استأجرت مرسيدس C-Class لحضور ملتقى أعمال بالجزائر العاصمة. الخدمة والتوصيل VIP للبهو كانا في الموعد تماماً مع سهولة الدفع والتعامل الراقي.',
    car: 'Mercedes-Benz C-Class',
  },
];
