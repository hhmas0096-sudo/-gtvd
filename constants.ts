

import { Company } from './types';

export const CITIES = [
  "دمشق", 
  "ريف دمشق", 
  "حلب", 
  "حمص", 
  "اللاذقية", 
  "طرطوس", 
  "حماة", 
  "إدلب", 
  "درعا", 
  "السويداء", 
  "القنيطرة", 
  "الرقة", 
  "دير الزور", 
  "الحسكة"
];

export const COMPANIES: Company[] = [
  {
    id: '1',
    name: "يلا غو (YallaGo)",
    logo: "https://picsum.photos/id/1/200/200",
    description: "تطبيق التوصيل الأول في دمشق، نصلك أينما كنت بسرعة وأمان.",
    phone: "0912345678",
    city: "دمشق",
    coverage: ["دمشق", "ريف دمشق"],
    services: ["توصيل طعام", "طرود صغيرة", "تسوق"],
    deliveryTimeAvg: 1,
    deliveryCost: "تبدأ من 8,000 ل.س",
    vehicleTypes: ["دراجة", "سيارة"],
    workingHours: "يومياً: 9 صباحاً - 2 ليلاً",
    holidays: "لا يوجد",
    structuredHours: { start: 9, end: 2, days: [0, 1, 2, 3, 4, 5, 6] },
    socialLinks: {
      facebook: "yallago",
      instagram: "yallago_sy",
      website: "www.yallago.com"
    }
  },
  {
    id: '2',
    name: "أرامكس سوريا (Aramex)",
    logo: "https://picsum.photos/id/2/200/200",
    description: "خدمات الشحن الدولي والمحلي الموثوقة لجميع المحافظات.",
    phone: "011222333",
    city: "دمشق",
    coverage: ["دمشق", "حلب", "حمص", "اللاذقية", "طرطوس", "حماة", "درعا", "السويداء"],
    services: ["شحن دولي", "شحن بين المحافظات", "طرود كبيرة"],
    deliveryTimeAvg: 24,
    deliveryCost: "حسب الوزن والوجهة",
    vehicleTypes: ["سيارة", "شاحنة"],
    workingHours: "السبت - الخميس: 9:00 ص - 5:00 م",
    holidays: "الجمعة والعطل الرسمية",
    structuredHours: { start: 9, end: 17, days: [6, 0, 1, 2, 3, 4] },
    socialLinks: {
      facebook: "aramex.syria",
      website: "www.aramex.com"
    }
  },
  {
    id: '3',
    name: "بي أوردر (BeeOrder)",
    logo: "https://picsum.photos/id/3/200/200",
    description: "اطلب أكلك من مطعمك المفضل وخلّي التوصيل علينا.",
    phone: "0987654321",
    city: "دمشق",
    coverage: ["دمشق", "اللاذقية", "حمص"],
    services: ["توصيل طعام"],
    deliveryTimeAvg: 0.8,
    deliveryCost: "ثابتة 7,000 ل.س",
    vehicleTypes: ["دراجة"],
    workingHours: "يومياً: 11 صباحاً - 1 ليلاً",
    holidays: "لا يوجد",
    structuredHours: { start: 11, end: 1, days: [0, 1, 2, 3, 4, 5, 6] },
    socialLinks: {
      facebook: "beeorder",
      instagram: "beeorder"
    }
  },
  {
    id: '4',
    name: "القدموس للشحن",
    logo: "https://picsum.photos/id/4/200/200",
    description: "شبكة نقل واسعة تغطي كافة الأراضي السورية بأسعار منافسة.",
    phone: "011444555",
    city: "طرطوس",
    coverage: ["دمشق", "حلب", "حمص", "اللاذقية", "طرطوس", "حماة", "القامشلي"],
    services: ["شحن بضائع", "نقل أثاث", "طرود كبيرة"],
    deliveryTimeAvg: 48,
    deliveryCost: "اقتصادي (بالوزن)",
    vehicleTypes: ["شاحنة"],
    workingHours: "يومياً: 8 صباحاً - 8 مساءً",
    holidays: "لا يوجد",
    structuredHours: { start: 8, end: 20, days: [0, 1, 2, 3, 4, 5, 6] },
    socialLinks: {
      facebook: "kadmous.shipping"
    }
  },
  {
    id: '5',
    name: "رويال اكسبريس",
    logo: "https://picsum.photos/id/5/200/200",
    description: "خدمات لوجستية متطورة للشركات والأفراد.",
    phone: "0933333333",
    city: "حلب",
    coverage: ["حلب", "دمشق", "اللاذقية"],
    services: ["شحن سريع", "توزيع", "تخزين"],
    deliveryTimeAvg: 12,
    deliveryCost: "حسب المسافة",
    vehicleTypes: ["سيارة", "فان", "شاحنة"],
    workingHours: "السبت - الخميس: 9:00 ص - 6:00 م",
    holidays: "الجمعة",
    structuredHours: { start: 9, end: 18, days: [6, 0, 1, 2, 3, 4] },
    socialLinks: {
      facebook: "royal.express",
      website: "www.royal-exp.sy"
    }
  },
  {
    id: '6',
    name: "طلباتي",
    logo: "https://picsum.photos/id/6/200/200",
    description: "كل شي ببالك بيصل لعند بابك.",
    phone: "0944444444",
    city: "اللاذقية",
    coverage: ["اللاذقية", "طرطوس", "جبلة"],
    services: ["توصيل طعام", "بقالية", "صيدلية"],
    deliveryTimeAvg: 1.5,
    deliveryCost: "تبدأ من 5,000 ل.س",
    vehicleTypes: ["دراجة"],
    workingHours: "خدمة 24 ساعة",
    holidays: "لا يوجد",
    structuredHours: '24/7',
    socialLinks: {
      facebook: "talabaty.sy",
      instagram: "talabaty_official"
    }
  }
];