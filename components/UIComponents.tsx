
import React, { useState } from 'react';
import { 
  Star, 
  MapPin, 
  Phone, 
  Clock, 
  ShieldCheck, 
  X,
  TrendingUp,
  ArrowLeft,
  Zap,
  CheckCircle2,
  Wallet,
  Bike,
  Car,
  Truck,
  Facebook,
  Instagram,
  Globe,
  ExternalLink,
  Utensils,
  ShoppingBag,
  Box,
  Pill,
  Briefcase,
  ChevronLeft,
  Package,
  CalendarClock,
  CalendarOff,
  Eye,
  Store,
  Moon,
  Share2,
  Bus,
  Heart,
  Info,
  Sparkles,
  Database,
  SearchCheck,
  HeartHandshake
} from 'lucide-react';
import { Company } from '../types';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// --- Helper: Check if Company is Open ---
const checkIsOpen = (company: Company): boolean => {
  if (!company.structuredHours) return true; // Assume open if no data
  if (company.structuredHours === '24/7') return true;

  const now = new Date();
  const currentDay = now.getDay(); // 0-6 (Sun-Sat)
  const currentHour = now.getHours();

  const { start, end, days } = company.structuredHours;

  // Check day
  if (!days.includes(currentDay)) return false;

  // Check hours
  if (end < start) {
    // Crosses midnight (e.g. 11am to 2am)
    // Open if hour >= start (11..23) OR hour < end (0..1)
    return currentHour >= start || currentHour < end;
  } else {
    // Standard day (e.g. 9am to 5pm)
    return currentHour >= start && currentHour < end;
  }
};

// --- Helper: Share Logic ---
const shareCompanyData = async (company: Company): Promise<'shared' | 'copied' | 'failed'> => {
    const shareData = {
      title: company.name,
      text: `*${company.name}*\n${company.description}\n\n📍 المدينة: ${company.city}\n📞 الهاتف: ${company.phone}\n\nحمل تطبيق wasseLy واكتشف أفضل شركات التوصيل!`
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return 'shared';
      } catch (err) {
        console.log('Share canceled');
        return 'failed';
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareData.text);
        return 'copied';
      } catch (err) {
        console.error('Copy failed', err);
        return 'failed';
      }
    }
};

// --- Helper: Vehicle Icon ---
const getVehicleIcon = (type: string) => {
  if (type.includes('دراجة')) return <Bike size={14} />;
  if (type.includes('شاحنة')) return <Truck size={14} />;
  if (type.includes('فان')) return <Bus size={14} />; 
  return <Car size={14} />;
};

// --- Badge ---
export const Badge = ({ children, color = 'slate' }: { children?: React.ReactNode, color?: string }) => {
  const styles: Record<string, string> = {
    orange: 'bg-primary-50 text-primary-700 border-primary-100',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    slate: 'bg-slate-100 text-slate-600 border-slate-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-100',
    red: 'bg-rose-50 text-rose-700 border-rose-100',
  };
  return (
    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${styles[color] || styles.slate} flex items-center gap-1`}>
      {children}
    </span>
  );
};

// --- Unified List Card ---
interface ListCardProps {
    company: Company;
    onClick: (c: Company) => void;
    index: number;
    isFavorite: boolean;
    onToggleFavorite: () => void;
}

export const ListCard: React.FC<ListCardProps> = ({ company, onClick, index, isFavorite, onToggleFavorite }) => {
  const isOpen = checkIsOpen(company);
  const [showCopyToast, setShowCopyToast] = useState(false);

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const result = await shareCompanyData(company);
    if (result === 'copied') {
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 2000);
    }
  };

  return (
    <div 
        onClick={() => onClick(company)}
        style={{ animationDelay: `${index * 70}ms` }}
        className="group relative bg-white rounded-[2rem] p-5 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(249,115,22,0.12)] hover:border-primary-200/60 transition-all duration-300 cursor-pointer animate-in slide-in-from-bottom-6 fade-in fill-mode-backwards mb-4 overflow-hidden"
    >
        {/* Hover Gradient Effect */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary-500/5 to-transparent rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>

        {/* Copy Toast for List Card */}
        {showCopyToast && (
            <div className="absolute top-2 left-1/2 transform -translate-x-1/2 z-20 animate-in fade-in zoom-in duration-200">
                <div className="bg-slate-900/90 text-white text-[10px] font-bold px-3 py-1.5 rounded-full backdrop-blur-md shadow-lg flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-400" />
                    <span>تم النسخ</span>
                </div>
            </div>
        )}

        {/* Top Header: Logo & Name */}
        <div className="flex items-center gap-4 relative z-10">
            {/* Logo with improved container */}
            <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-xl font-black text-slate-700 group-hover:border-primary-100 group-hover:text-primary-600 transition-colors overflow-hidden">
                    {company.logo && company.logo.startsWith('http') ? (
                        <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                    ) : (
                        company.name.charAt(0)
                    )}
                </div>
            </div>
            
            <div className="flex-1">
                <div className="flex justify-between items-start">
                    <div>
                         <h4 className="font-bold text-slate-800 text-lg group-hover:text-primary-700 transition-colors">{company.name}</h4>
                         <div className="flex items-center gap-2 mt-0.5">
                            <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                                <MapPin size={10} />
                                <span>{company.city}</span>
                            </div>
                            {/* Open/Closed Indicator */}
                            {isOpen ? (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-100/50">
                                    <span className="relative flex h-1.5 w-1.5">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                                    </span>
                                    مفتوح الآن
                                </span>
                            ) : (
                                <span className="flex items-center gap-1 text-[10px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded-md border border-rose-100/50">
                                    <Moon size={8} />
                                    مغلق
                                </span>
                            )}
                         </div>
                    </div>
                    {/* Actions: Favorite, Share & Arrow */}
                    <div className="flex items-center gap-2">
                         <button 
                            onClick={(e) => {
                                e.stopPropagation();
                                onToggleFavorite();
                            }}
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all active:scale-90 ${isFavorite ? 'bg-rose-50 text-rose-500' : 'bg-slate-50 text-slate-400 hover:bg-rose-50 hover:text-rose-400'}`}
                         >
                            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
                         </button>
                         <button 
                            onClick={handleShareClick}
                            className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:text-blue-500 transition-all active:scale-90"
                         >
                            <Share2 size={16} />
                         </button>
                        <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-primary-500 group-hover:text-white transition-all transform group-hover:-translate-x-1">
                            <ChevronLeft size={18} />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        {/* Description */}
        <p className="mt-3 text-xs text-slate-500 line-clamp-2 leading-relaxed relative z-10 pl-2 border-r-2 border-transparent group-hover:border-primary-200 transition-colors">
            {company.description}
        </p>

        {/* Stats Grid - Dashboard Style */}
        <div className="grid grid-cols-3 gap-2 mt-4 mb-4 relative z-10">
            <div className="bg-slate-50 rounded-2xl p-2.5 flex flex-col items-center justify-center border border-slate-100 group-hover:border-primary-100/50 transition-colors">
                <div className="flex items-center gap-1 text-orange-500 mb-1">
                    <Zap size={14} fill="currentColor" />
                </div>
                <span className="text-[11px] font-bold text-slate-700">{company.deliveryTimeAvg} ساعة</span>
                <span className="text-[9px] text-slate-400">سرعة التوصيل</span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-2.5 flex flex-col items-center justify-center border border-slate-100 group-hover:border-primary-100/50 transition-colors">
                <div className="flex items-center gap-1 text-emerald-500 mb-1">
                    <MapPin size={14} />
                </div>
                <span className="text-[11px] font-bold text-slate-700">{company.coverage.length} مدن</span>
                <span className="text-[9px] text-slate-400">التغطية</span>
            </div>

            <div className="bg-slate-50 rounded-2xl p-2.5 flex flex-col items-center justify-center border border-slate-100 group-hover:border-primary-100/50 transition-colors px-1">
                <div className="flex items-center gap-1 text-blue-500 mb-1">
                    <Wallet size={14} />
                </div>
                <span className="text-[10px] font-bold text-slate-700 text-center leading-3 line-clamp-2 h-6 flex items-center justify-center">{company.deliveryCost}</span>
                <span className="text-[9px] text-slate-400 mt-0.5">التكلفة</span>
            </div>
        </div>

        {/* Footer: Services */}
        <div className="flex flex-wrap gap-1.5 relative z-10 pt-2 border-t border-slate-50">
            {company.services.slice(0, 3).map((s, i) => (
                <span key={i} className="text-[10px] font-semibold bg-white text-slate-500 px-2.5 py-1 rounded-lg border border-slate-200 flex items-center gap-1 group-hover:border-slate-300 transition-colors">
                    {getServiceIcon(s)}
                    {s}
                </span>
            ))}
            {company.services.length > 3 && (
                    <span className="text-[10px] font-semibold bg-slate-50 text-slate-400 px-2 py-1 rounded-lg border border-slate-100">
                    +{company.services.length - 3}
                    </span>
            )}
        </div>
    </div>
  );
}

// --- Helper: Service Icon Mapper ---
const getServiceIcon = (serviceName: string) => {
  if (serviceName.includes('طعام') || serviceName.includes('أكل')) return <Utensils size={10} />;
  if (serviceName.includes('شحن') || serviceName.includes('نقل')) return <Truck size={10} />;
  if (serviceName.includes('تسوق') || serviceName.includes('بقالية')) return <ShoppingBag size={10} />;
  if (serviceName.includes('صيدلية') || serviceName.includes('دواء')) return <Pill size={10} />;
  if (serviceName.includes('طرود')) return <Box size={10} />;
  return <Briefcase size={10} />;
};

// --- Company Details Bottom Sheet ---
interface CompanyDetailsProps {
  company: Company;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const CompanyDetails: React.FC<CompanyDetailsProps> = ({ company, onClose, isFavorite, onToggleFavorite }) => {
  const isOpen = checkIsOpen(company);
  const [showCopyToast, setShowCopyToast] = useState(false);

  // Dynamic chart data (Static now since contacts logic is removed)
  const chartData = [
    { name: 'S', value: 30 },
    { name: 'M', value: 45 },
    { name: 'T', value: 35 },
    { name: 'W', value: 60 },
    { name: 'T', value: 40 },
    { name: 'F', value: 75 },
    { name: 'Now', value: 85 }, 
  ];

  const handleShare = async () => {
    const result = await shareCompanyData(company);
    if (result === 'copied') {
        setShowCopyToast(true);
        setTimeout(() => setShowCopyToast(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>

      {/* Sheet */}
      <div className="relative w-full max-w-md bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-full duration-500 max-h-[92vh] flex flex-col">
        
        {/* Header Image Area */}
        <div className="relative h-48 bg-slate-900 flex-shrink-0">
            <div className="absolute inset-0 opacity-40 bg-[url('https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
            
            <button 
                onClick={onClose}
                className="absolute top-4 left-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-colors z-20 border border-white/10"
            >
                <X size={20} />
            </button>

            {/* Favorite Button */}
            <button 
                onClick={onToggleFavorite}
                className={`absolute top-4 right-16 w-10 h-10 backdrop-blur-md rounded-full flex items-center justify-center transition-colors z-20 border border-white/10 ${isFavorite ? 'bg-rose-500/80 text-white' : 'bg-black/20 text-white hover:bg-black/40'}`}
            >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            {/* Share Button */}
            <button 
                onClick={handleShare}
                className="absolute top-4 right-4 w-10 h-10 bg-black/20 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-black/40 transition-colors z-20 border border-white/10"
            >
                <Share2 size={18} />
            </button>

            <div className="absolute -bottom-10 right-8 z-20">
                <div className="w-24 h-24 rounded-3xl bg-white shadow-xl p-1.5 flex items-center justify-center rotate-3 transform">
                    <div className="w-full h-full bg-slate-50 rounded-2xl flex items-center justify-center text-4xl font-black text-slate-800 border border-slate-100 overflow-hidden">
                        {company.logo && company.logo.startsWith('http') ? (
                            <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
                        ) : (
                            company.name.charAt(0)
                        )}
                    </div>
                </div>
            </div>

            {/* Status Badge Over Image */}
            <div className="absolute bottom-4 left-4 z-20">
               {isOpen ? (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-emerald-500/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 shadow-lg">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                        </span>
                        مفتوح الآن
                    </span>
                ) : (
                    <span className="flex items-center gap-1.5 text-xs font-bold text-white bg-slate-800/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/20 shadow-lg">
                        <Moon size={12} />
                        مغلق حالياً
                    </span>
                )}
            </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto pt-14 px-8 pb-24 relative">
            
            {/* Toast Feedback */}
            {showCopyToast && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in fade-in zoom-in duration-200 w-max max-w-[80%]">
                    <div className="bg-slate-900/95 text-white text-xs font-bold px-4 py-2.5 rounded-2xl backdrop-blur-md shadow-xl flex items-center gap-2 border border-white/10">
                        <CheckCircle2 size={16} className="text-emerald-400" />
                        <span>تم نسخ تفاصيل الشركة</span>
                    </div>
                </div>
            )}

            <div className="flex justify-between items-start mb-2">
                <div>
                    <h2 className="text-2xl font-black text-slate-900">{company.name}</h2>
                    <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                        <MapPin size={14} className="text-primary-500" />
                        <span>{company.city}</span>
                        {/* Removed priceRange */}
                    </div>
                </div>
            </div>

            <p className="text-slate-600 text-sm leading-relaxed mb-6 border-b border-slate-100 pb-6 mt-2">
                {company.description}
            </p>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center mb-2">
                        <Clock size={20} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 mb-0.5">سرعة التوصيل</span>
                    <p className="text-lg font-black text-slate-800">{company.deliveryTimeAvg} <span className="text-xs font-medium text-slate-500">ساعة</span></p>
                </div>
                
                {/* Reliability Card */}
                <div className="bg-slate-50 p-4 rounded-3xl border border-slate-100 flex flex-col items-center text-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mb-2">
                        <ShieldCheck size={20} />
                    </div>
                    <span className="text-xs font-bold text-slate-400 mb-0.5">الموثوقية</span>
                    <div className="flex items-center gap-1">
                         <p className="text-lg font-black text-slate-800">موثوق</p>
                         <CheckCircle2 size={16} className="text-emerald-500" />
                    </div>
                </div>
            </div>

            {/* Cost, Fleet & Working Hours Row */}
            <div className="flex flex-col gap-3 mb-8">
                 {/* Cost */}
                <div className="flex items-center justify-between bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
                           <Wallet size={20} />
                        </div>
                        <div>
                             <p className="text-xs text-slate-400 font-bold mb-0.5">تكلفة التوصيل</p>
                             <p className="text-sm font-bold text-slate-800">{company.deliveryCost}</p>
                        </div>
                    </div>
                </div>

                {/* Working Hours */}
                <div className={`flex items-center justify-between p-4 rounded-3xl border shadow-sm transition-colors ${isOpen ? 'bg-emerald-50/30 border-emerald-100' : 'bg-rose-50/30 border-rose-100'}`}>
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${isOpen ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'}`}>
                           <CalendarClock size={20} />
                        </div>
                        <div>
                             <p className={`text-xs font-bold mb-0.5 ${isOpen ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {isOpen ? 'مفتوح الآن' : 'مغلق حالياً'}
                             </p>
                             <p className="text-sm font-bold text-slate-800">{company.workingHours}</p>
                        </div>
                    </div>
                </div>

                {/* Holidays */}
                <div className="flex items-center justify-between bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                           <CalendarOff size={20} />
                        </div>
                        <div>
                             <p className="text-xs text-slate-400 font-bold mb-0.5">أيام العطلة</p>
                             <p className="text-sm font-bold text-slate-800">{company.holidays}</p>
                        </div>
                    </div>
                </div>

                {/* Fleet - Improved */}
                <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
                           <Truck size={20} />
                        </div>
                        <p className="text-xs text-slate-400 font-bold">أسطول النقل</p>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 pr-12">
                        {company.vehicleTypes.map((type, idx) => (
                                <div key={idx} className="flex items-center gap-2 bg-purple-50 text-purple-700 px-3 py-2 rounded-xl text-xs font-bold border border-purple-100">
                                    {getVehicleIcon(type)}
                                    <span>{type}</span>
                                </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Services Tags */}
            <div className="mb-6">
                <h3 className="font-bold text-slate-900 mb-3 text-sm flex items-center gap-2">
                    <Package size={16} className="text-slate-400" />
                    الخدمات المتوفرة
                </h3>
                <div className="flex flex-wrap gap-2">
                    {company.services.map(s => (
                        <div key={s} className="flex items-center gap-2 bg-slate-50 text-slate-700 px-4 py-2.5 rounded-2xl text-xs font-bold border border-slate-200 hover:border-primary-200 hover:bg-primary-50 hover:text-primary-700 transition-colors">
                            {getServiceIcon(s)}
                            <span>{s}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Coverage Areas */}
            <div className="mb-8">
                 <div className="flex items-center justify-between mb-3">
                    <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <MapPin size={16} className="text-slate-400" />
                        مناطق التغطية
                    </h3>
                    <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-lg font-bold">{company.coverage.length} مدن</span>
                 </div>
                 
                 <div className="flex flex-wrap gap-2">
                    {company.coverage.map((city) => (
                        <div key={city} className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-600 shadow-sm">
                            {city}
                        </div>
                    ))}
                 </div>
            </div>

            {/* Chart Area */}
            <div className="bg-white rounded-3xl p-5 mb-6 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <TrendingUp size={18} className="text-primary-500" />
                        <span className="text-sm font-bold text-slate-800">نشاط الشركة</span>
                    </div>
                </div>
                <div className="h-32 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.2}/>
                                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <Tooltip cursor={false} content={<></>} />
                            <Area type="monotone" dataKey="value" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" animationDuration={1000} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Social Media Links */}
            {(company.socialLinks.facebook || company.socialLinks.instagram || company.socialLinks.website) && (
              <div className="mb-2">
                 <div className="flex justify-center gap-4">
                    {company.socialLinks.website && (
                      <a href={`https://${company.socialLinks.website}`} target="_blank" rel="noreferrer" className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-2xl text-slate-600 flex items-center justify-center hover:bg-slate-100 transition-colors hover:scale-110 transform duration-200">
                          <Globe size={20} />
                      </a>
                    )}
                    {company.socialLinks.facebook && (
                      <a href={`https://facebook.com/${company.socialLinks.facebook}`} target="_blank" rel="noreferrer" className="w-12 h-12 bg-[#1877F2]/10 text-[#1877F2] border border-[#1877F2]/20 rounded-2xl flex items-center justify-center hover:bg-[#1877F2]/20 transition-colors hover:scale-110 transform duration-200">
                          <Facebook size={20} />
                      </a>
                    )}
                    {company.socialLinks.instagram && (
                      <a href={`https://instagram.com/${company.socialLinks.instagram}`} target="_blank" rel="noreferrer" className="w-12 h-12 bg-pink-500/10 text-pink-600 border border-pink-500/20 rounded-2xl flex items-center justify-center hover:bg-pink-500/20 transition-colors hover:scale-110 transform duration-200">
                          <Instagram size={20} />
                      </a>
                    )}
                 </div>
              </div>
            )}

        </div>

        {/* Sticky Bottom Action */}
        <div className="absolute bottom-0 left-0 right-0 p-5 bg-white/80 backdrop-blur-xl border-t border-slate-100 z-20">
            <a 
              href={`tel:${company.phone}`} 
              className="flex items-center justify-center gap-3 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-base hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/20 active:scale-[0.98]"
            >
                <Phone size={20} />
                <span>اتصل الآن • {company.phone}</span>
            </a>
        </div>
      </div>
    </div>
  );
};

// --- Why Choose Us Sheet ---
export const WhyChooseUsSheet = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      ></div>
      <div className="relative w-full max-w-md bg-white rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-full duration-500 p-8">
        
        {/* Decorative background blob */}
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

        <div className="relative flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-black text-slate-800">ليش تختار <span className="text-primary-500">wasseLy</span>؟</h2>
                <p className="text-slate-500 text-xs font-bold mt-1 tracking-wide">رفيقك الذكي لكل خدمات التوصيل</p>
            </div>
            <button 
                onClick={onClose}
                className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-colors"
            >
                <X size={20} />
            </button>
        </div>

        <div className="grid gap-6 relative">
            <FeatureItem 
                icon={<Database size={22} />} 
                color="blue" 
                title="دليل شامل ومتكامل"
                desc="أكبر قاعدة بيانات لشركات التوصيل، بتغطي كل المحافظات."
            />
            <FeatureItem 
                icon={<SearchCheck size={22} />} 
                color="orange" 
                title="بحث وفلترة ذكية"
                desc="لاقي الشركة الأنسب الك حسب السعر، والمنطقة بثواني."
            />
            <FeatureItem 
                icon={<Sparkles size={22} />} 
                color="purple" 
                title="بيانات دقيقة ومحدثة"
                desc="أوقات الدوام الحقيقية، الأسعار، وأرقام التواصل المباشرة."
            />
            <FeatureItem 
                icon={<HeartHandshake size={22} />} 
                color="rose" 
                title="مجاني بالكامل"
                desc="خدمة مجانية، واجهة سهلة، وهدفي راحتك وبس."
            />
        </div>

        <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-base mt-8 hover:bg-slate-800 transition-all active:scale-[0.98] shadow-lg shadow-slate-900/20"
        >
            ممتاز، فرجيني الشركات
        </button>
      </div>
    </div>
  );
};

const FeatureItem = ({ icon, color, title, desc }: { icon: React.ReactNode, color: string, title: string, desc: string }) => {
    const colors: Record<string, string> = {
        blue: 'bg-blue-50 text-blue-600 border-blue-100',
        orange: 'bg-orange-50 text-orange-600 border-orange-100',
        purple: 'bg-purple-50 text-purple-600 border-purple-100',
        rose: 'bg-rose-50 text-rose-600 border-rose-100',
    };

    return (
        <div className="flex gap-4 items-start">
            <div className={`w-12 h-12 rounded-2xl ${colors[color]} border flex items-center justify-center flex-shrink-0`}>
                {icon}
            </div>
            <div className="pt-0.5">
                <h3 className="font-bold text-slate-800 text-sm mb-1">{title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}
