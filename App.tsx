
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Search, 
  MapPin, 
  SlidersHorizontal,
  ChevronRight,
  Package,
  Wallet,
  Heart,
  Info
} from 'lucide-react';
import { COMPANIES, CITIES } from './constants';
import { Company } from './types';
import { ListCard, CompanyDetails, WhyChooseUsSheet } from './components/UIComponents';

// --- Helpers for Price Logic ---
const getApproximatePrice = (company: Company): number => {
  // Try to find a number in deliveryCost string (e.g., "8,000")
  const matches = company.deliveryCost.match(/(\d[\d,]*)/);
  if (matches && matches[0]) {
    const val = parseInt(matches[0].replace(/,/g, ''), 10);
    if (!isNaN(val) && val > 0) return val;
  }
  
  // Default fallback if no specific number is found
  return 10000;
};

// --- Helper: Daily Shuffle Logic ---
// Generates a seed based on the current date (YYYYMMDD)
const getDailySeed = () => {
  const now = new Date();
  return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
};

// A simple seeded random number generator (Mulberry32)
const mulberry32 = (a: number) => {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
}

// Fisher-Yates shuffle algorithm using the seeded RNG
const shuffleList = <T,>(list: T[], seed: number): T[] => {
  const rng = mulberry32(seed);
  const newList = [...list];
  for (let i = newList.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [newList[i], newList[j]] = [newList[j], newList[i]];
  }
  return newList;
};

// Calculate global min/max for the slider
const ALL_PRICES = COMPANIES.map(getApproximatePrice);
const MIN_PRICE = Math.min(...ALL_PRICES);
const MAX_PRICE = Math.max(...ALL_PRICES);

const App = () => {
  const [selectedCity, setSelectedCity] = useState<string>('الكل');
  const [selectedService, setSelectedService] = useState<string>('الكل');
  const [priceLimit, setPriceLimit] = useState<number>(MAX_PRICE);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [showFilters, setShowFilters] = useState(false);
  const [showWhyChooseUs, setShowWhyChooseUs] = useState(false);
  
  // Favorites State
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('wassely_favorites');
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Save favorites to local storage
  useEffect(() => {
    localStorage.setItem('wassely_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  // Generate a shuffled list of companies based on the day
  // usage of useMemo ensures we only reshuffle when the component mounts 
  // (the seed effectively stays constant for the user session unless they reload the page next day)
  const shuffledCompanies = useMemo(() => {
    return shuffleList(COMPANIES, getDailySeed());
  }, []);

  // Extract all unique services
  const allServices = Array.from(new Set(COMPANIES.flatMap(c => c.services)));

  const filteredCompanies = shuffledCompanies.filter(c => {
    const matchesCity = selectedCity === 'الكل' || c.city === selectedCity || c.coverage.includes(selectedCity);
    const matchesService = selectedService === 'الكل' || c.services.includes(selectedService);
    // Filter by max price
    const matchesPrice = getApproximatePrice(c) <= priceLimit;
    
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.services.some(s => s.includes(searchQuery));
    
    const matchesFavorite = !showFavoritesOnly || favorites.includes(c.id);

    return matchesCity && matchesService && matchesPrice && matchesSearch && matchesFavorite;
  });

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 pb-10">
      
      {/* --- HERO HEADER --- */}
      <div className="bg-secondary-900 rounded-b-[2.5rem] pt-6 pb-16 px-6 relative z-10 shadow-xl overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

        <div className="max-w-md mx-auto relative z-10">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-slate-400 text-xs font-medium mb-1">صباح الخير ☀️</p>
              <h1 className="text-2xl font-black text-white">شو حابب توصل اليوم؟</h1>
            </div>
            <button 
                onClick={() => setShowWhyChooseUs(true)}
                className="group relative w-10 h-10 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-all active:scale-95 backdrop-blur-md overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Info size={20} className="relative z-10" />
            </button>
          </div>

          {/* Search Bar Embedded */}
          <div className="relative group">
             <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-slate-400" />
             </div>
             <input
               type="text"
               className="block w-full pl-11 pr-24 py-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl leading-5 text-white placeholder-slate-400 focus:outline-none focus:bg-white/20 focus:border-white/30 transition-all font-medium"
               placeholder="ابحث عن شركة، خدمة..."
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
             />
             <div className="absolute inset-y-0 right-0 pr-2 flex items-center gap-1.5">
                 <button 
                  onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                  className={`p-2 rounded-xl text-white shadow-lg transition-colors ${showFavoritesOnly ? 'bg-rose-500 hover:bg-rose-600 shadow-rose-500/30' : 'bg-slate-700/50 hover:bg-slate-600/50 hover:text-rose-300'}`}
                >
                    <Heart size={18} fill={showFavoritesOnly ? "currentColor" : "none"} />
                </button>
                <button 
                  onClick={() => setShowFilters(!showFilters)}
                  className={`p-2 rounded-xl text-white shadow-lg transition-colors ${showFilters ? 'bg-primary-500 hover:bg-primary-600 shadow-primary-500/30' : 'bg-slate-700 hover:bg-slate-600 shadow-slate-700/30'}`}
                >
                    <SlidersHorizontal size={18} />
                </button>
             </div>
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-0 -mt-8 relative z-20">
        
        {/* --- CITIES SCROLLER (Always Visible) --- */}
        <div className="overflow-x-auto no-scrollbar pb-3 pl-6 pr-6 flex gap-3">
          <button 
            onClick={() => setSelectedCity('الكل')}
            className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold transition-all shadow-sm ${selectedCity === 'الكل' ? 'bg-primary-500 text-white shadow-primary-500/30' : 'bg-white text-slate-600 border border-slate-100'}`}
          >
            الكل
          </button>
          {CITIES.map(city => (
              <button 
                key={city}
                onClick={() => setSelectedCity(city)}
                className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold transition-all shadow-sm flex items-center gap-2 ${selectedCity === city ? 'bg-secondary-900 text-white shadow-lg' : 'bg-white text-slate-600 border border-slate-100'}`}
              >
                {selectedCity === city && <MapPin size={12} />}
                {city}
              </button>
          ))}
        </div>

        <div className={`transition-all duration-500 ease-in-out overflow-hidden ${showFilters ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          {/* --- SERVICES SCROLLER --- */}
          <div className="overflow-x-auto no-scrollbar pb-3 pl-6 pr-6 flex gap-2 pt-2">
              <button 
                onClick={() => setSelectedService('الكل')}
                className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all border ${selectedService === 'الكل' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
              >
                جميع الخدمات
              </button>
              {allServices.map(service => (
                <button
                  key={service}
                  onClick={() => setSelectedService(service)}
                  className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${selectedService === service ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'}`}
                >
                    <Package size={12} />
                    {service}
                </button>
              ))}
          </div>

          {/* --- PRICE SLIDER --- */}
          <div className="px-6 py-4 mx-2 mt-2 bg-white rounded-2xl border border-slate-100 shadow-sm">
             <div className="flex justify-between items-end mb-4">
               <div>
                  <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <Wallet size={16} className="text-primary-500"/>
                    ميزانية التوصيل
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1 font-medium">حرك الشريط لتحديد الحد الأقصى للتكلفة</p>
               </div>
               <div className="text-left">
                  <span className="block text-[10px] text-slate-400 font-bold mb-1">الحد الأقصى</span>
                  <span className="text-sm font-black text-primary-600 bg-primary-50 px-3 py-1.5 rounded-xl border border-primary-100 block min-w-[80px] text-center">
                    {priceLimit >= MAX_PRICE ? 'الكل' : `${priceLimit.toLocaleString()} ل.س`}
                  </span>
               </div>
             </div>
             
             <div className="relative h-6 flex items-center">
                 <input
                   type="range"
                   min={MIN_PRICE}
                   max={MAX_PRICE}
                   step={1000}
                   value={priceLimit}
                   onChange={(e) => setPriceLimit(Number(e.target.value))}
                   className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                   dir="ltr" 
                 />
             </div>
             
             <div className="flex justify-between mt-1 text-[10px] text-slate-400 font-bold font-mono" dir="ltr">
                 <span>{MIN_PRICE.toLocaleString()}</span>
                 <span>{MAX_PRICE.toLocaleString()}+</span>
             </div>
          </div>
        </div>

        {/* --- ALL COMPANIES LIST --- */}
        <div className="px-6 animate-in slide-in-from-bottom-8 duration-700 delay-200 mt-4">
            <h2 className="text-lg font-black text-slate-800 mb-4 flex justify-between items-center">
                <span>
                  {showFavoritesOnly 
                    ? 'المفضلة لديك' 
                    : (selectedService !== 'الكل' ? `شركات ${selectedService}` : 'جميع الشركات')
                  }
                </span>
                {filteredCompanies.length > 0 && (
                   <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-lg font-bold">
                     {filteredCompanies.length}
                   </span>
                )}
            </h2>
            <div className="flex flex-col">
                {filteredCompanies.length > 0 ? (
                    filteredCompanies.map((company, index) => (
                        <ListCard 
                            key={company.id} 
                            company={company} 
                            onClick={setSelectedCompany}
                            index={index}
                            isFavorite={favorites.includes(company.id)}
                            onToggleFavorite={() => toggleFavorite(company.id)}
                        />
                    ))
                ) : (
                      <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-slate-200">
                          <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                            {showFavoritesOnly ? <Heart className="text-slate-300" size={24} /> : <Search className="text-slate-300" size={24} />}
                          </div>
                          <p className="text-slate-400 font-medium">
                            {showFavoritesOnly ? 'لا يوجد شركات في المفضلة' : 'لا توجد نتائج مطابقة لخياراتك'}
                          </p>
                          <button 
                            onClick={() => {
                                if (showFavoritesOnly) setShowFavoritesOnly(false);
                                else {
                                  setSelectedCity('الكل'); 
                                  setSelectedService('الكل'); 
                                  setPriceLimit(MAX_PRICE); 
                                  setSearchQuery('');
                                }
                            }}
                            className="mt-3 text-primary-600 text-sm font-bold hover:underline"
                          >
                            {showFavoritesOnly ? 'استعراض كل الشركات' : 'إعادة تعيين الفلاتر'}
                          </button>
                      </div>
                )}
            </div>
        </div>

      </main>

      {/* --- MODAL --- */}
      {selectedCompany && (
        <CompanyDetails 
            company={selectedCompany} 
            onClose={() => setSelectedCompany(null)} 
            isFavorite={favorites.includes(selectedCompany.id)}
            onToggleFavorite={() => toggleFavorite(selectedCompany.id)}
        />
      )}
      
      {/* --- WHY CHOOSE US SHEET --- */}
      {showWhyChooseUs && (
        <WhyChooseUsSheet onClose={() => setShowWhyChooseUs(false)} />
      )}

    </div>
  );
};

export default App;
