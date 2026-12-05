import React, { useState, useEffect } from 'react';
import { 
  Search, Globe, User, Plus, Shield, CheckCircle, XCircle, 
  ChevronDown, ChevronRight, MapPin, Clock, Sparkles, Award, 
  CreditCard, ArrowLeft, ArrowRight, Upload, Eye, Trash2, 
  Check, Star, Layers, RefreshCw, Image as ImageIcon, Phone, Lock
} from 'lucide-react';

// --- MOCK DATA ---
const CATEGORIES = [
  {
    id: 'real-estate',
    name: 'REAL ESTATE',
    nameAr: 'العقارات',
    count: '36,170 ads',
    color: 'bg-emerald-50 border-emerald-200',
    subcategories: [
      'Residential Properties for Sale',
      'Commercial Properties for Sale',
      'Residential Properties for Rent',
      'Commercial Properties for Rent',
      'Lands',
      'Furniture'
    ]
  },
  {
    id: 'vehicles',
    name: 'VEHICLES',
    nameAr: 'المركبات',
    count: '53,268 ads',
    color: 'bg-blue-50 border-blue-200',
    subcategories: [
      'Cars',
      'Spare Parts',
      'Car Plates',
      'Car Services',
      'Car Rentals',
      'Motorcycles',
      'Heavy Equipment',
      'Offshore Tools'
    ]
  },
  {
    id: 'services',
    name: 'SERVICES',
    nameAr: 'الخدمات',
    count: '64,755 ads',
    color: 'bg-purple-50 border-purple-200',
    subcategories: [
      'Building & Construction Services',
      'Building Tools',
      'Marble & Stone',
      'Engineering & Design',
      'Building Materials',
      'Pest Control',
      'Air Conditioner',
      'Cleaning Services',
      'Occasions',
      'Furniture Moving',
      'Transport Services',
      'Decor & Interior Design',
      'Landscaping & Gardening',
      'Education',
      'Selling Projects'
    ]
  },
  {
    id: 'electronics',
    name: 'ELECTRONICS',
    nameAr: 'الإلكترونيات',
    count: '29,207 ads',
    color: 'bg-amber-50 border-amber-200',
    subcategories: [
      'Mobiles',
      'Electronics',
      'Home Appliances',
      'Cameras & Video',
      'Electronic Games'
    ]
  },
  {
    id: 'jobs',
    name: 'JOBS',
    nameAr: 'وظائف',
    count: '11,084 ads',
    color: 'bg-rose-50 border-rose-200',
    subcategories: [
      'Job Vacancies',
      'Job Seekers',
      'Freelancers'
    ]
  },
  {
    id: 'family',
    name: 'FAMILY NEEDS',
    nameAr: 'مستلزمات الأسرة',
    count: '18,820 ads',
    color: 'bg-pink-50 border-pink-200',
    subcategories: [
      'Men Fashion',
      'Women Fashion',
      "Kid's Products",
      'Gifts & Flowers',
      'Food'
    ]
  }
];

const INITIAL_AUCTIONS = [
  {
    id: 'auc-1',
    title: 'Toyota GXR SUV Model 2024',
    price: 46000,
    bids: 21,
    timeLeft: '1d 20h 15m',
    image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=600&q=80',
    badge: 'Live Auction'
  },
  {
    id: 'auc-2',
    title: 'Great Wall Tank 500 Luxury',
    price: 78000,
    bids: 28,
    timeLeft: '1d 20h 15m',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80',
    badge: 'Live Auction'
  },
  {
    id: 'auc-3',
    title: 'Toyota VXR SUV V8 Full Option',
    price: 13500,
    bids: 9,
    timeLeft: '20h 15m',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=600&q=80',
    badge: 'Charity Auction'
  },
  {
    id: 'auc-4',
    title: 'Bentley GT Sedan Continental',
    price: 37000,
    bids: 7,
    timeLeft: '20h 15m',
    image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
    badge: 'Charity Auction'
  }
];

const INITIAL_ADS = [
  {
    id: 'ad-101',
    title: 'Professional Tile & Marble Installation Services Qatar',
    titleAr: 'خدمات تركيب البلاط والرخام الاحترافية في قطر',
    category: 'SERVICES',
    subcategory: 'Building & Construction Services',
    adType: 'Display',
    adLang: 'Both',
    city: 'Doha',
    price: 150,
    description: 'Expert ceramic, porcelain, and marble fixing for villas and commercial buildings across Doha.',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
    promotion: 'VIP',
    status: 'approved',
    phone: '+974 5512 3456',
    createdAt: 'Just now'
  },
  {
    id: 'ad-102',
    title: 'Luxury 3BHK Apartment for Rent in Lusail Marina',
    titleAr: 'شقة فاخرة 3 غرف نوم للإيجار في مرسى لوسيل',
    category: 'REAL ESTATE',
    subcategory: 'Residential Properties for Rent',
    adType: 'Display',
    adLang: 'English',
    city: 'Lusail',
    price: 8500,
    description: 'Sea view apartment with pool, gym, and 24/7 security in the heart of Lusail.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
    promotion: 'Gold',
    status: 'approved',
    phone: '+974 6678 9012',
    createdAt: '2 hours ago'
  },
  {
    id: 'ad-103',
    title: 'Split AC Maintenance & Gas Refill 24/7',
    titleAr: 'صيانة مكيفات سبليت وتعبئة غاز 24/7',
    category: 'SERVICES',
    subcategory: 'Air Conditioner',
    adType: 'Display',
    adLang: 'Both',
    city: 'Al Rayyan',
    price: 80,
    description: 'Fast home service for all AC brands. Genuine spare parts and warranty.',
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80',
    promotion: 'Silver',
    status: 'approved',
    phone: '+974 3344 5566',
    createdAt: '5 hours ago'
  }
];

const PROMO_PLANS = [
  {
    id: 'VIP',
    name: 'VIP',
    badge: 'New',
    desc: 'VIP ad will appear on top of all ads, takes 2 ads space in case of grid view.',
    views: 'x50',
    rate15: 100.00,
    rate30: 85.00,
    color: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'Gold',
    name: 'Gold',
    badge: '',
    desc: 'Gold featured ad will always shown at top of category',
    views: 'x20',
    rate15: 66.67,
    rate30: 58.33,
    color: 'from-yellow-400 to-amber-500'
  },
  {
    id: 'Silver',
    name: 'Silver',
    badge: '',
    desc: 'Silver featured ad will always shown between ads as you scroll down',
    views: 'x10',
    rate15: 33.33,
    rate30: 28.00,
    color: 'from-slate-300 to-slate-400'
  },
  {
    id: 'Banners',
    name: 'Banners',
    badge: '',
    desc: 'Upload your banner in the next steps and get approved during 48 hours.',
    views: 'x100',
    rate15: 150.00,
    rate30: 130.00,
    color: 'from-rose-500 to-pink-600'
  },
  {
    id: 'Reposts',
    name: 'Reposts',
    badge: '',
    desc: 'Get the ability to repost and push your ad back to the top of the Normal listings to gets fresh visibility',
    views: 'x5',
    rate15: 15.00,
    rate30: 12.00,
    color: 'from-sky-400 to-blue-500'
  }
];

const CITIES = ['Doha', 'Al Rayyan', 'Lusail', 'Al Wakrah', 'Al Khor', 'Umm Salal', 'Madinat ash Shamal', 'Dukhan'];

export default function App() {
  // Navigation & Global State
  const [view, setView] = useState('home'); // 'home' | 'login' | 'admin-login' | 'admin-dashboard' | 'post-ad' | 'promote-ad'
  const [uiLang, setUiLang] = useState('EN'); // 'EN' | 'AR'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState('ALL');
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  // Auth State
  const [userPhone, setUserPhone] = useState('');
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // OTP Login Flow State
  const [loginStep, setLoginStep] = useState(1); // 1: phone, 2: otp
  const [phoneInput, setPhoneInput] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [otpSentMsg, setOtpSentMsg] = useState(false);

  // Admin Login Form
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');

  // Ads & Auctions State
  const [ads, setAds] = useState(INITIAL_ADS);
  const [auctions, setAuctions] = useState(INITIAL_AUCTIONS);

  // Post Ad Multi-Step State (Step 1 -> Step 2 -> Step 3)
  const [postStep, setPostStep] = useState(1);
  const [catSearch, setCatSearch] = useState('');
  const [newAdData, setNewAdData] = useState({
    adLang: 'Both', // 'Both' | 'English' | 'Arabic'
    category: '',
    subcategory: '',
    adType: 'Display', // 'Display' | 'Required'
    city: 'Doha',
    locationPin: { x: 52, y: 48, label: 'Doha, Qatar' },
    title: '',
    titleAr: '',
    price: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
  });
  const [draftAdId, setDraftAdId] = useState(null);

  // Promote Ad & Payment State
  const [selectedPromoType, setSelectedPromoType] = useState('Gold');
  const [displayPosition, setDisplayPosition] = useState('All subcategories'); // 'All subcategories' | 'One subcategory'
  const [promoDays, setPromoDays] = useState(15); // 15 | 30
  const [planCount, setPlanCount] = useState(1);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentSuccessToast, setPaymentSuccessToast] = useState('');

  // --- HANDLERS ---
  const handleStartAddAdvertise = () => {
    if (!isUserLoggedIn) {
      setLoginStep(1);
      setView('login');
    } else {
      setPostStep(1);
      setView('post-ad');
    }
  };

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (phoneInput.trim().length < 7) return;
    setLoginStep(2);
    setOtpSentMsg(true);
  };

  const handleOtpChange = (index, value) => {
    if (!/^[0-9]?$/.test(value)) return;
    const updated = [...otpDigits];
    updated[index] = value;
    setOtpDigits(updated);
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length === 6) {
      setUserPhone(`+974 ${phoneInput}`);
      setIsUserLoggedIn(true);
      setPostStep(1);
      setView('post-ad');
    }
  };

  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    if (adminUser === 'admin' && adminPass === 'admin123') {
      setIsAdminLoggedIn(true);
      setAdminError('');
      setView('admin-dashboard');
    } else {
      setAdminError('Invalid credentials. Use admin / admin123');
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewAdData({ ...newAdData, image: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFinishStep3 = (e) => {
    e.preventDefault();
    const createdId = `ad-${Date.now()}`;
    const createdAd = {
      id: createdId,
      title: newAdData.title || `${newAdData.subcategory} Service in ${newAdData.city}`,
      titleAr: newAdData.titleAr || newAdData.title || 'إعلان جديد في قطر',
      category: newAdData.category || 'SERVICES',
      subcategory: newAdData.subcategory || 'General',
      adType: newAdData.adType,
      adLang: newAdData.adLang,
      city: newAdData.city,
      price: Number(newAdData.price) || 100,
      description: newAdData.description || 'Verified listing posted via Qatar Market.',
      image: newAdData.image,
      promotion: 'Normal',
      status: 'pending',
      phone: userPhone || '+974 5500 1122',
      createdAt: 'Just now'
    };
    setAds([createdAd, ...ads]);
    setDraftAdId(createdId);
    setView('promote-ad');
  };

  // Calculate Promotion Price
  const activePlanObj = PROMO_PLANS.find((p) => p.id === selectedPromoType) || PROMO_PLANS[1];
  const dailyRate = promoDays === 15 ? activePlanObj.rate15 : activePlanObj.rate30;
  const totalPromoPrice = Math.round(dailyRate * promoDays * planCount);

  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowPaymentModal(false);
      setAds((prevAds) =>
        prevAds.map((ad) =>
          ad.id === draftAdId
            ? { ...ad, promotion: selectedPromoType, status: 'approved' }
            : ad
        )
      );
      setPaymentSuccessToast(`Payment of ${totalPromoPrice} QAR successful! Your ${selectedPromoType} ad is now LIVE.`);
      setView('home');
      setTimeout(() => setPaymentSuccessToast(''), 6000);
    }, 1200);
  };

  const handleSkipPromotion = () => {
    setAds((prevAds) =>
      prevAds.map((ad) =>
        ad.id === draftAdId ? { ...ad, status: 'approved' } : ad
      )
    );
    setView('home');
  };

  // Admin Actions
  const toggleAdStatus = (id, status) => {
    setAds(ads.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  const deleteAd = (id) => {
    setAds(ads.filter((a) => a.id !== id));
  };

  const boostAdByAdmin = (id, tier) => {
    setAds(ads.map((a) => (a.id === id ? { ...a, promotion: tier, status: 'approved' } : a)));
  };

  // Filtered & Sorted Ads (VIP -> Gold -> Silver -> Normal)
  const tierRank = { VIP: 1, Gold: 2, Banners: 2, Silver: 3, Reposts: 4, Normal: 5 };
  const visibleAds = ads
    .filter((ad) => ad.status === 'approved')
    .filter((ad) => selectedCategoryFilter === 'ALL' || ad.category === selectedCategoryFilter)
    .filter((ad) =>
      ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ad.city.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => (tierRank[a.promotion] || 5) - (tierRank[b.promotion] || 5));

  return (
    <div dir={uiLang === 'AR' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f8f9fa] text-slate-800 font-sans">
      {/* Payment Toast Notification */}
      {paymentSuccessToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce">
          <CheckCircle className="w-6 h-6 shrink-0" />
          <span className="font-medium text-sm">{paymentSuccessToast}</span>
        </div>
      )}

      {/* --- TOP HEADER (MZAD QATAR STYLE) --- */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => { setView('home'); setSelectedCategoryFilter('ALL'); }}
              className="flex items-center gap-2.5 text-left group"
            >
              <div className="w-11 h-11 rounded-xl bg-[#8d2458] flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <div className="text-lg font-extrabold leading-none text-[#8d2458] tracking-tight">
                  مزاد قطر
                </div>
                <div className="text-sm font-bold text-slate-600 tracking-wide">
                  MZAD<span className="text-[#8d2458]">Qatar</span>
                </div>
              </div>
            </button>

            {/* Ads Categories Dropdown Trigger */}
            <div className="relative hidden lg:block">
              <button
                onClick={() => setShowMegaMenu(!showMegaMenu)}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#8d2458] py-2 px-3 rounded-lg hover:bg-slate-50 transition"
              >
                <span>{uiLang === 'AR' ? 'أقسام الإعلانات' : 'Ads Categories'}</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {showMegaMenu && (
                <div
                  onMouseLeave={() => setShowMegaMenu(false)}
                  className="absolute top-full left-0 mt-1 w-[560px] bg-white rounded-xl shadow-2xl border border-slate-200 p-4 grid grid-cols-2 gap-2 z-50"
                >
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSelectedCategoryFilter(cat.name);
                        setShowMegaMenu(false);
                        setView('home');
                      }}
                      className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#8d2458] hover:text-white text-left transition group"
                    >
                      <span className="text-sm font-medium">
                        {uiLang === 'AR' ? cat.nameAr : cat.name}
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => setView('home')}
              className="hidden xl:block text-sm font-semibold text-slate-700 hover:text-[#8d2458] transition"
            >
              {uiLang === 'AR' ? 'مزاد مباشر' : 'Mzad Live Auction'}
            </button>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-md hidden md:flex items-center relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={uiLang === 'AR' ? 'ابحث في قطر...' : 'Search cars, services, real estate...'}
              className="w-full bg-slate-100 border border-slate-200 rounded-lg py-2.5 pl-4 pr-10 text-sm focus:outline-none focus:border-[#8d2458] focus:bg-white transition"
            />
            <Search className="w-4 h-4 text-slate-400 absolute right-3.5" />
          </div>

          {/* Right Actions: Admin Login, Language, User Login, Add Advertise */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Admin Login / Dashboard Button */}
            <button
              onClick={() => setView(isAdminLoggedIn ? 'admin-dashboard' : 'admin-login')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-bold border transition ${
                isAdminLoggedIn
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-[#8d2458]" />
              <span>{isAdminLoggedIn ? 'Admin Panel' : 'Admin Login'}</span>
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setUiLang(uiLang === 'EN' ? 'AR' : 'EN')}
              className="px-2.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded-lg border border-slate-200"
            >
              {uiLang === 'EN' ? 'AR' : 'EN'}
            </button>

            {/* User Login / Profile */}
            {isUserLoggedIn ? (
              <div className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-lg">
                <User className="w-3.5 h-3.5" />
                <span>{userPhone}</span>
              </div>
            ) : (
              <button
                onClick={() => { setLoginStep(1); setView('login'); }}
                className="flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-[#8d2458] px-2.5 py-2 rounded-lg hover:bg-slate-50"
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{uiLang === 'AR' ? 'دخول' : 'Login'}</span>
              </button>
            )}

            {/* Add Advertise CTA */}
            <button
              onClick={handleStartAddAdvertise}
              className="bg-[#8d2458] hover:bg-[#731c47] text-white text-sm font-semibold px-4 py-2.5 rounded-lg shadow-sm flex items-center gap-1.5 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{uiLang === 'AR' ? 'أضف إعلان' : 'Add advertise'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* VIEW 1: OTP MOBILE LOGIN                                              */}
      {/* ===================================================================== */}
      {view === 'login' && (
        <div className="max-w-md mx-auto my-14 bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#8d2458] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <RefreshCw className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#8d2458]">MZAD Qatar</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            The biggest market to buy and sell in Qatar
          </p>

          {loginStep === 1 ? (
            <form onSubmit={handleSendOtp} className="space-y-5 text-left">
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-800">Log In</h3>
                <p className="text-xs text-slate-500 mt-1">
                  You need to register to use this feature, please enter your mobile number in non-Arabic digits
                </p>
              </div>

              <div className="flex items-center border-b-2 border-slate-300 focus-within:border-[#8d2458] py-2 gap-3">
                <div className="flex items-center gap-1.5 font-bold text-slate-700 text-sm bg-slate-100 px-2.5 py-1.5 rounded">
                  <span>🇶🇦</span>
                  <span>+974</span>
                </div>
                <input
                  type="tel"
                  required
                  maxLength={8}
                  value={phoneInput}
                  onChange={(e) => setPhoneInput(e.target.value.replace(/[^0-9]/g, ''))}
                  placeholder="Enter your mobile number"
                  className="w-full text-base focus:outline-none tracking-wider"
                />
              </div>

              <button
                type="submit"
                disabled={phoneInput.length < 7}
                className="w-full bg-[#8d2458] disabled:bg-[#c792ac] text-white font-semibold py-3 rounded-lg shadow transition cursor-pointer"
              >
                Next
              </button>

              <p className="text-[11px] text-slate-400 text-center">
                By signing in you agree to our Terms of Service. Please also read our Privacy Policy.
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-800">Log In</h3>
                <p className="text-sm text-slate-500 mt-1">
                  Enter code sent to your phone (+974 {phoneInput})
                </p>
              </div>

              {/* 6-Digit OTP Boxes */}
              <div className="flex justify-center gap-2.5" dir="ltr">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-${idx}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-11 h-12 text-center text-lg font-bold border-2 border-slate-200 rounded-lg focus:border-[#8d2458] focus:outline-none"
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => setOtpDigits(['1', '2', '3', '4', '5', '6'])}
                className="text-xs text-[#8d2458] underline font-medium"
              >
                Auto-fill Demo OTP (123456)
              </button>

              <button
                type="submit"
                className="w-full bg-[#8d2458] hover:bg-[#731c47] text-white font-semibold py-3 rounded-lg shadow transition cursor-pointer"
              >
                Next
              </button>

              {otpSentMsg && (
                <div className="text-xs text-slate-500 space-y-1">
                  <button
                    type="button"
                    onClick={() => setOtpDigits(['', '', '', '', '', ''])}
                    className="underline text-slate-700 font-medium"
                  >
                    Resend OTP again
                  </button>
                  <p className="text-emerald-600 font-medium">
                    OTP SMS has been sent to your mobile number
                  </p>
                </div>
              )}
            </form>
          )}
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 2: ADMIN LOGIN                                                   */}
      {/* ===================================================================== */}
      {view === 'admin-login' && (
        <div className="max-w-md mx-auto my-14 bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#e05297]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Admin Login</h2>
              <p className="text-xs text-slate-500">Marketplace Control & Ad Approval</p>
            </div>
          </div>

          <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Admin Username</label>
              <input
                type="text"
                required
                value={adminUser}
                onChange={(e) => setAdminUser(e.target.value)}
                placeholder="admin"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                value={adminPass}
                onChange={(e) => setAdminPass(e.target.value)}
                placeholder="admin123"
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
              />
            </div>
            {adminError && <p className="text-xs text-red-600 font-medium">{adminError}</p>}

            <div className="bg-slate-50 p-2.5 rounded-lg text-xs text-slate-500 border border-slate-200">
              Demo Login: <strong>admin</strong> / <strong>admin123</strong>
            </div>

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
            >
              Login to Admin Panel
            </button>
          </form>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 3: ADMIN DASHBOARD                                               */}
      {/* ===================================================================== */}
      {view === 'admin-dashboard' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
                <Shield className="w-6 h-6 text-[#8d2458]" />
                Admin Dashboard — Ads & Promotions Management
              </h1>
              <p className="text-sm text-slate-500">Approve user listings, manage VIP/Gold tiers, or remove ads</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setView('home')}
                className="px-4 py-2 text-sm font-semibold bg-white border border-slate-300 rounded-lg hover:bg-slate-50"
              >
                Back to Website
              </button>
              <button
                onClick={() => { setIsAdminLoggedIn(false); setView('home'); }}
                className="px-4 py-2 text-sm font-semibold bg-red-600 text-white rounded-lg hover:bg-red-700"
              >
                Logout Admin
              </button>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-100 text-slate-600 text-xs uppercase border-b border-slate-200">
                  <tr>
                    <th className="py-3.5 px-4">Ad Details</th>
                    <th className="py-3.5 px-4">Category & Lang</th>
                    <th className="py-3.5 px-4">Price</th>
                    <th className="py-3.5 px-4">Promotion Tier</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ads.map((ad) => (
                    <tr key={ad.id} className="hover:bg-slate-50">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img src={ad.image} alt="" className="w-12 h-12 rounded-lg object-cover border" />
                          <div>
                            <div className="font-bold text-slate-800">{ad.title}</div>
                            <div className="text-xs text-slate-500">{ad.city} • {ad.phone}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4">
                        <div className="font-semibold text-xs text-slate-700">{ad.category}</div>
                        <div className="text-xs text-slate-500">{ad.subcategory}</div>
                        <span className="inline-block mt-1 text-[10px] bg-slate-200 px-2 py-0.5 rounded font-semibold">
                          Lang: {ad.adLang}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-[#8d2458]">{ad.price} QAR</td>
                      <td className="py-3.5 px-4">
                        <select
                          value={ad.promotion}
                          onChange={(e) => boostAdByAdmin(ad.id, e.target.value)}
                          className="border border-slate-300 rounded px-2 py-1 text-xs font-semibold bg-white"
                        >
                          <option value="Normal">Normal</option>
                          <option value="Silver">Silver</option>
                          <option value="Gold">Gold</option>
                          <option value="VIP">VIP</option>
                          <option value="Banners">Banners</option>
                        </select>
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                            ad.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {ad.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right space-x-2">
                        {ad.status !== 'approved' && (
                          <button
                            onClick={() => toggleAdStatus(ad.id, 'approved')}
                            className="bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-700"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => deleteAd(ad.id)}
                          className="bg-red-50 text-red-600 border border-red-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold hover:bg-red-100"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 4: POST NEW AD (STEP 1 -> STEP 2 -> STEP 3)                      */}
      {/* ===================================================================== */}
      {view === 'post-ad' && (
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Breadcrumb & Progress */}
          <div className="flex items-center justify-between mb-6">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <button onClick={() => setView('home')} className="hover:underline">Home</button>
              <span>&gt;</span>
              <span className="text-[#8d2458] font-semibold">Post a new ad</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className={`px-3 py-1 rounded-full ${postStep >= 1 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 1</span>
              <span className="text-slate-400">—</span>
              <span className={`px-3 py-1 rounded-full ${postStep >= 2 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 2</span>
              <span className="text-slate-400">—</span>
              <span className={`px-3 py-1 rounded-full ${postStep >= 3 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 3</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
            {/* ---------------- STEP 1: LANGUAGE & CATEGORY ---------------- */}
            {postStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Step 1</h2>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Please choose the advert language:
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        id: 'Both',
                        title: 'Both',
                        desc: 'Your advert will appear for all people. You must write your advert text in Arabic and English languages'
                      },
                      {
                        id: 'English',
                        title: 'English',
                        desc: 'Your advert will appear only for people who choose to see ad by English language, you must write your ad by English language only'
                      },
                      {
                        id: 'Arabic',
                        title: 'Arabic',
                        desc: 'Your advert will appear only for people who choose to see ad by Arabic language, you must write your ad by Arabic language only'
                      }
                    ].map((langOpt) => (
                      <div
                        key={langOpt.id}
                        onClick={() => setNewAdData({ ...newAdData, adLang: langOpt.id })}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition ${
                          newAdData.adLang === langOpt.id
                            ? 'border-[#8d2458] bg-[#8d2458]/5'
                            : 'border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-bold text-slate-800">{langOpt.title}</span>
                          {newAdData.adLang === langOpt.id && (
                            <CheckCircle className="w-4 h-4 text-[#8d2458]" />
                          )}
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed">{langOpt.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Choose Category */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-3">
                    Choose category
                  </label>
                  <div className="relative max-w-sm mb-5">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={catSearch}
                      onChange={(e) => setCatSearch(e.target.value)}
                      placeholder="Search category or subcategory..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-[#8d2458]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-80 overflow-y-auto pr-1">
                    {CATEGORIES.flatMap((cat) =>
                      cat.subcategories.map((sub) => ({ main: cat.name, sub }))
                    )
                      .filter(
                        (item) =>
                          item.sub.toLowerCase().includes(catSearch.toLowerCase()) ||
                          item.main.toLowerCase().includes(catSearch.toLowerCase())
                      )
                      .map((item, idx) => {
                        const isSelected = newAdData.subcategory === item.sub;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() =>
                              setNewAdData({
                                ...newAdData,
                                category: item.main,
                                subcategory: item.sub
                              })
                            }
                            className={`flex items-center gap-2.5 p-3 rounded-lg border text-left text-xs font-medium transition ${
                              isSelected
                                ? 'border-[#8d2458] bg-[#8d2458] text-white shadow-sm'
                                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-current opacity-60 shrink-0" />
                            <span className="truncate">{item.sub}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    disabled={!newAdData.subcategory}
                    onClick={() => setPostStep(2)}
                    className="bg-[#8d2458] disabled:bg-[#c792ac] text-white font-semibold px-10 py-3 rounded-lg shadow transition cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* ---------------- STEP 2: SUBCATEGORY, AD TYPE, CITY & MAP ---------------- */}
            {postStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Step 2</h2>

                {/* Subcategory Select */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Subcategories</label>
                  <select
                    value={newAdData.subcategory}
                    onChange={(e) => setNewAdData({ ...newAdData, subcategory: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#8d2458]"
                  >
                    {(
                      CATEGORIES.find((c) => c.name === newAdData.category)?.subcategories ||
                      CATEGORIES[2].subcategories
                    ).map((sub) => (
                      <option key={sub} value={sub}>
                        {sub}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Ad Type (Display / Required) */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Ad type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Display', 'Required'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewAdData({ ...newAdData, adType: type })}
                        className={`py-3 px-4 rounded-lg border text-sm font-semibold flex items-center justify-between ${
                          newAdData.adType === type
                            ? 'border-[#8d2458] bg-[#8d2458]/5 text-[#8d2458]'
                            : 'border-slate-300 text-slate-600'
                        }`}
                      >
                        <span>{type}</span>
                        {newAdData.adType === type && <Check className="w-4 h-4" />}
                      </button>
                    ))}
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">City</label>
                  <select
                    value={newAdData.city}
                    onChange={(e) => setNewAdData({ ...newAdData, city: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:border-[#8d2458]"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Interactive Qatar Location Map */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">
                    Location (Click anywhere on map to pin)
                  </label>
                  <div className="bg-slate-100 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-700 mb-3 flex items-center justify-between">
                    <span>{newAdData.locationPin.label}</span>
                    <MapPin className="w-4 h-4 text-[#8d2458]" />
                  </div>

                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
                      const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);
                      setNewAdData({
                        ...newAdData,
                        locationPin: { x, y, label: `${newAdData.city} (Lat: 25.${x}, Lng: 51.${y})` }
                      });
                    }}
                    className="relative h-56 w-full rounded-xl overflow-hidden border border-slate-300 cursor-crosshair bg-[#bfe6f3]"
                  >
                    {/* Stylized Arabian Gulf / Qatar Map Visual */}
                    <svg viewBox="0 0 600 260" className="w-full h-full object-cover">
                      <rect width="600" height="260" fill="#bce6f5" />
                      {/* Landmass */}
                      <path
                        d="M 0,40 L 240,60 L 290,120 L 310,95 C 325,85 335,115 325,140 L 365,175 L 480,120 L 600,140 L 600,260 L 0,260 Z"
                        fill="#f4f1ea"
                        stroke="#d6d1c4"
                        strokeWidth="2"
                      />
                      <text x="110" y="185" fill="#7c7a74" fontSize="13" fontWeight="bold">Saudi Arabia</text>
                      <text x="275" y="90" fill="#525252" fontSize="11" fontWeight="bold">Bahrain</text>
                      <text x="308" y="128" fill="#1e293b" fontSize="14" fontWeight="extrabold">Qatar</text>
                      <text x="410" y="195" fill="#7c7a74" fontSize="13" fontWeight="bold">United Arab Emirates</text>
                      <text x="315" y="45" fill="#3b82f6" fontSize="11">Persian Gulf (Arabian Gulf)</text>
                    </svg>

                    {/* Pin Marker */}
                    <div
                      style={{ left: `${newAdData.locationPin.x}%`, top: `${newAdData.locationPin.y}%` }}
                      className="absolute -translate-x-1/2 -translate-y-full pointer-events-none"
                    >
                      <div className="bg-[#8d2458] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow mb-1 whitespace-nowrap">
                        {newAdData.city}
                      </div>
                      <MapPin className="w-7 h-7 text-[#8d2458] fill-white mx-auto drop-shadow" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setPostStep(1)}
                    className="w-1/2 bg-[#8d2458]/90 hover:bg-[#8d2458] text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setPostStep(3)}
                    className="w-1/2 bg-[#8d2458] hover:bg-[#731c47] text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {/* ---------------- STEP 3: AD DETAILS, PRICE & PHOTO UPLOAD ---------------- */}
            {postStep === 3 && (
              <form onSubmit={handleFinishStep3} className="space-y-5">
                <h2 className="text-2xl font-bold text-slate-800">Step 3 — Ad Details & Photos</h2>

                {(newAdData.adLang === 'English' || newAdData.adLang === 'Both') && (
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Ad Title (English) *
                    </label>
                    <input
                      type="text"
                      required
                      value={newAdData.title}
                      onChange={(e) => setNewAdData({ ...newAdData, title: e.target.value })}
                      placeholder="e.g. Professional Building & Tile Fixing Service in Doha"
                      className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
                    />
                  </div>
                )}

                {(newAdData.adLang === 'Arabic' || newAdData.adLang === 'Both') && (
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">
                      Ad Title (Arabic - عنوان الإعلان) *
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      required
                      value={newAdData.titleAr}
                      onChange={(e) => setNewAdData({ ...newAdData, titleAr: e.target.value })}
                      placeholder="مثال: خدمات البناء وتركيب البلاط في الدوحة"
                      className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
                    />
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Price (QAR) *</label>
                    <input
                      type="number"
                      required
                      value={newAdData.price}
                      onChange={(e) => setNewAdData({ ...newAdData, price: e.target.value })}
                      placeholder="250"
                      className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">Contact Mobile</label>
                    <input
                      type="text"
                      disabled
                      value={userPhone || '+974 5500 1122'}
                      className="w-full bg-slate-100 border border-slate-300 rounded-lg px-4 py-2.5 text-sm text-slate-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={newAdData.description}
                    onChange={(e) => setNewAdData({ ...newAdData, description: e.target.value })}
                    placeholder="Write complete details about your product or service..."
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#8d2458]"
                  />
                </div>

                {/* Upload Photo */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Upload Photos</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-[#8d2458]/50 rounded-xl text-sm font-semibold text-[#8d2458] hover:bg-[#8d2458]/5 cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Choose Image</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    {newAdData.image && (
                      <img src={newAdData.image} alt="Preview" className="w-16 h-16 rounded-lg object-cover border" />
                    )}
                  </div>
                </div>

                <div className="pt-4 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setPostStep(2)}
                    className="w-1/3 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold py-3 rounded-lg transition cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-[#8d2458] hover:bg-[#731c47] text-white font-semibold py-3 rounded-lg shadow transition cursor-pointer"
                  >
                    Publish &amp; Promote Ad &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 5: PROMOTE YOUR ADS (VIP / GOLD / SILVER / BANNERS / REPOSTS)    */}
      {/* ===================================================================== */}
      {view === 'promote-ad' && (
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setView('home')}
              className="flex items-center gap-1.5 text-lg font-bold text-slate-800 hover:text-[#8d2458]"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Promote your ads</span>
            </button>
            <button
              onClick={handleSkipPromotion}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800 underline"
            >
              Skip promotion (Publish as Normal Ad)
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-8">
            {/* Choose Type of Promoted Ad */}
            <div>
              <h3 className="text-base font-bold text-slate-800 mb-4">Choose type of promoted ad</h3>
              <div className="space-y-4">
                {PROMO_PLANS.map((plan) => {
                  const isSelected = selectedPromoType === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPromoType(plan.id)}
                      className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition ${
                        isSelected ? 'border-[#8d2458] bg-[#8d2458]/[0.03]' : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      {/* Radio Indicator */}
                      <div className="pt-3">
                        <div
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-[#8d2458]' : 'border-slate-300'
                          }`}
                        >
                          {isSelected && <div className="w-2 h-2 rounded-full bg-[#8d2458]" />}
                        </div>
                      </div>

                      {/* Medal / Icon */}
                      <div
                        className={`w-14 h-14 rounded-xl bg-gradient-to-br ${plan.color} text-white flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        <Award className="w-7 h-7" />
                      </div>

                      {/* Plan Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900">{plan.name}</span>
                          {plan.badge && (
                            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                              {plan.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-slate-500 mt-1">{plan.desc}</p>
                        <span className="inline-block mt-2.5 bg-[#8d2458] text-white text-[11px] font-semibold px-4 py-1 rounded">
                          See how it looks &gt;&gt;
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Choose Display Position */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-base font-bold text-slate-800 mb-4">Choose display position</h3>
              <div className="space-y-3">
                {[
                  {
                    id: 'All subcategories',
                    desc: 'The ad will appear featured in all subcategories of the category.'
                  },
                  {
                    id: 'One subcategory',
                    desc: 'The ad will appear featured in the subcategory of ad only.'
                  }
                ].map((pos) => (
                  <div
                    key={pos.id}
                    onClick={() => setDisplayPosition(pos.id)}
                    className="flex items-start gap-3 cursor-pointer"
                  >
                    <div
                      className={`mt-1 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        displayPosition === pos.id ? 'border-[#8d2458]' : 'border-slate-300'
                      }`}
                    >
                      {displayPosition === pos.id && <div className="w-2 h-2 rounded-full bg-[#8d2458]" />}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-800">{pos.id}</div>
                      <div className="text-xs text-slate-500">{pos.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Choose Number of Days */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-base font-bold text-slate-800 mb-4">Choose number of days</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { days: 15, rate: activePlanObj.rate15 },
                  { days: 30, rate: activePlanObj.rate30 }
                ].map((opt) => {
                  const active = promoDays === opt.days;
                  return (
                    <div
                      key={opt.days}
                      onClick={() => setPromoDays(opt.days)}
                      className={`relative p-5 rounded-xl border-2 text-center cursor-pointer transition ${
                        active ? 'border-[#8d2458] bg-[#8d2458]/[0.03]' : 'border-slate-200'
                      }`}
                    >
                      <span
                        className={`absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-xs font-bold ${
                          active ? 'bg-[#8d2458] text-white' : 'bg-white border border-slate-300 text-slate-600'
                        }`}
                      >
                        {opt.days} days
                      </span>
                      <div className="text-base font-bold text-slate-800 mt-1">{opt.rate.toFixed(2)}</div>
                      <div className="text-xs text-slate-500">QAR/day</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Choose Number of Featured Ads Plans */}
            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-base font-bold text-slate-800">Choose number of featured ads plans</h3>
              <p className="text-xs text-slate-400 mb-4">Plans will be expired within 3 months if not used</p>
              <input
                type="range"
                min={1}
                max={10}
                value={planCount}
                onChange={(e) => setPlanCount(Number(e.target.value))}
                className="w-full accent-[#8d2458] cursor-pointer"
              />
              <div className="text-sm font-bold text-[#8d2458] mt-1">{planCount} Plan(s)</div>
            </div>

            {/* Summary Section */}
            <div className="border-t border-slate-200 pt-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-800">Summary</h3>

              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-sm">
                <span className="font-semibold text-slate-700">Type of plan</span>
                <span className="font-bold text-amber-600">{selectedPromoType}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-sm">
                <div>
                  <div className="font-semibold text-slate-700">Views you will get</div>
                  <div className="text-xs text-slate-400">{activePlanObj.desc}</div>
                </div>
                <span className="font-bold text-slate-800">{activePlanObj.views}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-sm">
                <div>
                  <div className="font-semibold text-slate-700">{displayPosition}</div>
                  <div className="text-xs text-slate-400">Featured visibility across selected scope</div>
                </div>
                <Check className="w-5 h-5 text-sky-500" />
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-sm">
                <div>
                  <div className="font-semibold text-slate-700">Number of days</div>
                  <div className="text-xs text-slate-400">You can promote your ads for {promoDays} days</div>
                </div>
                <span className="font-bold text-slate-800">{promoDays}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b border-slate-100 text-sm">
                <div>
                  <div className="font-semibold text-slate-700">Number of plan</div>
                  <div className="text-xs text-slate-400">You&apos;ll have {planCount} plans you can Promote</div>
                </div>
                <span className="font-bold text-slate-800">{planCount}</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-base font-bold text-slate-900">Total price</span>
                <span className="text-xl font-extrabold text-slate-900">{totalPromoPrice} QAR</span>
              </div>

              {/* Go Back & Buy Now Buttons */}
              <div className="grid grid-cols-2 gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setView('post-ad')}
                  className="py-3 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  Go back
                </button>
                <button
                  type="button"
                  onClick={() => setShowPaymentModal(true)}
                  className="py-3 rounded-lg bg-[#8d2458] hover:bg-[#731c47] text-white text-sm font-bold shadow-md transition cursor-pointer"
                >
                  Buy now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* DIRECT PAYMENT GATEWAY MODAL (WHEN CLICKING "BUY NOW")                */}
      {/* ===================================================================== */}
      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#8d2458]" />
                <h3 className="font-bold text-lg text-slate-900">Complete Payment</h3>
              </div>
              <button onClick={() => setShowPaymentModal(false)} className="text-slate-400 hover:text-slate-600">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="my-4 bg-slate-50 p-4 rounded-xl border border-slate-200 flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-500">Selected Promotion</div>
                <div className="font-bold text-slate-800">{selectedPromoType} Plan ({promoDays} Days)</div>
              </div>
              <div className="text-xl font-extrabold text-[#8d2458]">{totalPromoPrice} QAR</div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-3 mb-5">
              <label className="block text-xs font-bold text-slate-600">Select Payment Method</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'card', label: 'Visa / MC' },
                  { id: 'naps', label: 'NAPS Qatar' },
                  { id: 'apple', label: 'Apple Pay' }
                ].map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id)}
                    className={`py-2.5 px-2 rounded-lg border text-xs font-bold transition ${
                      paymentMethod === m.id
                        ? 'border-[#8d2458] bg-[#8d2458]/10 text-[#8d2458]'
                        : 'border-slate-200 text-slate-600'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-2.5 pt-2">
                  <input
                    type="text"
                    defaultValue="4532 •••• •••• 8890"
                    className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
                    placeholder="Card Number"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      defaultValue="09/28"
                      className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      placeholder="MM/YY"
                    />
                    <input
                      type="password"
                      defaultValue="123"
                      className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
                      placeholder="CVV"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={isProcessingPayment}
              onClick={handleConfirmPayment}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl shadow-lg flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>
                {isProcessingPayment
                  ? 'Processing Payment...'
                  : `Pay ${totalPromoPrice} QAR & Run Ad Now`}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW 6: MAIN MARKETPLACE HOMEPAGE                                     */}
      {/* ===================================================================== */}
      {view === 'home' && (
        <main className="max-w-7xl mx-auto px-4 py-6 space-y-10">
          {/* Top Promotional Banner */}
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#1e293b] via-[#334155] to-[#8d2458] text-white p-6 sm:p-10 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-block bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase">
                Qatar&apos;s #1 Classifieds &amp; Auction Platform
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
                {uiLang === 'AR'
                  ? 'دع التنظيف والصيانة علينا واستمتع بالراحة'
                  : 'Buy, Sell & Bid Across Qatar in Minutes'}
              </h1>
              <p className="text-sm text-slate-200">
                Post your services, real estate, or vehicles and boost visibility with VIP &amp; Gold featured placements.
              </p>
            </div>
            <button
              onClick={handleStartAddAdvertise}
              className="bg-white text-[#8d2458] hover:bg-slate-100 font-extrabold px-6 py-3.5 rounded-xl shadow-lg shrink-0 transition cursor-pointer"
            >
              + Post Your Ad Now
            </button>
          </div>

          {/* Mzad Live Auction Strip */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Mzad Live Auction</h2>
                <p className="text-xs text-slate-500">Bid now &amp; win the auction</p>
              </div>
              <span className="bg-[#8d2458] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg">
                see more lots
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {auctions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition"
                >
                  <div className="relative h-40">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                    <span className="absolute bottom-2 left-2 bg-black/70 text-white text-[10px] font-semibold px-2 py-0.5 rounded">
                      {item.badge}
                    </span>
                  </div>
                  <div className="p-3.5 space-y-2">
                    <h3 className="font-bold text-sm text-slate-800 truncate">{item.title}</h3>
                    <div className="flex items-center justify-between text-xs text-amber-600 font-semibold">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {item.timeLeft}
                      </span>
                      <span className="text-slate-500">🔨 {item.bids}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-base font-extrabold text-slate-900">
                        {item.price.toLocaleString()} QAR
                      </span>
                      <button
                        onClick={() =>
                          setAuctions(
                            auctions.map((a) =>
                              a.id === item.id ? { ...a, price: a.price + 500, bids: a.bids + 1 } : a
                            )
                          )
                        }
                        className="text-xs font-bold bg-[#8d2458]/10 text-[#8d2458] hover:bg-[#8d2458] hover:text-white px-3 py-1.5 rounded-lg transition cursor-pointer"
                      >
                        +500 Bid
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Featured & Active Listings Feed (VIP -> Gold -> Silver -> Normal) */}
          <section>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-slate-900">
                  {selectedCategoryFilter === 'ALL'
                    ? 'Featured & Latest Ads'
                    : `${selectedCategoryFilter} Ads`}
                </h2>
                {selectedCategoryFilter !== 'ALL' && (
                  <button
                    onClick={() => setSelectedCategoryFilter('ALL')}
                    className="text-xs bg-slate-200 px-2.5 py-1 rounded-full font-semibold"
                  >
                    Clear Filter ✕
                  </button>
                )}
              </div>
              <span className="text-xs text-slate-500">{visibleAds.length} active listings</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {visibleAds.map((ad) => {
                const isVIP = ad.promotion === 'VIP';
                const isGold = ad.promotion === 'Gold';
                return (
                  <div
                    key={ad.id}
                    className={`bg-white rounded-xl overflow-hidden border transition shadow-xs hover:shadow-md ${
                      isVIP
                        ? 'md:col-span-2 border-2 border-amber-400 ring-2 ring-amber-400/20'
                        : isGold
                        ? 'border-2 border-yellow-400'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="relative h-48">
                      <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                      {ad.promotion !== 'Normal' && (
                        <span
                          className={`absolute top-3 left-3 text-xs font-extrabold px-3 py-1 rounded-full shadow flex items-center gap-1 ${
                            isVIP
                              ? 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950'
                              : isGold
                              ? 'bg-yellow-400 text-slate-900'
                              : 'bg-slate-800 text-white'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          {ad.promotion} PROMOTED
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 bg-black/65 text-white text-[10px] px-2 py-0.5 rounded">
                        {ad.city} • {ad.adType}
                      </span>
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="text-[11px] font-bold text-[#8d2458] uppercase">
                        {ad.category} &bull; {ad.subcategory}
                      </div>
                      <h3 className="font-bold text-base text-slate-900 line-clamp-1">
                        {uiLang === 'AR' && ad.titleAr ? ad.titleAr : ad.title}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2">{ad.description}</p>
                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-lg font-extrabold text-[#8d2458]">{ad.price} QAR</span>
                        <span className="text-xs font-semibold text-slate-600 flex items-center gap-1">
                          <Phone className="w-3.5 h-3.5 text-emerald-600" />
                          {ad.phone}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Mzad Category Grid Sections (Real Estate, Vehicles, Services, Electronics, Jobs, Family) */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-2">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                  <h3 className="text-base font-extrabold text-slate-800 tracking-wide">
                    {uiLang === 'AR' ? cat.nameAr : cat.name}
                  </h3>
                  <span className="text-xs text-slate-400 font-medium">{cat.count}</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {cat.subcategories.slice(0, 6).map((sub) => (
                    <button
                      key={sub}
                      onClick={() => {
                        setSelectedCategoryFilter(cat.name);
                        window.scrollTo({ top: 450, behavior: 'smooth' });
                      }}
                      className={`${cat.color} border rounded-xl p-3.5 text-left hover:shadow-sm transition flex flex-col justify-between h-24 cursor-pointer`}
                    >
                      <span className="text-xs font-bold text-slate-800 leading-snug line-clamp-2">
                        {sub}
                      </span>
                      <span className="text-[10px] font-semibold text-[#8d2458] self-end">
                        View &rarr;
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </section>
        </main>
      )}

      {/* --- DARK FOOTER (MZAD QATAR STYLE) --- */}
      <footer className="bg-[#333333] text-slate-300 mt-16 py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          <div>
            <h4 className="text-white font-bold text-sm mb-3">BIDDING</h4>
            <ul className="space-y-2 text-slate-400">
              <li>All Auctions</li>
              <li>Watches &amp; Antiques</li>
              <li>Car Plates</li>
              <li>Salvage Cars</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-3">CLASSIFIED ADS</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Commercial Properties</li>
              <li>Residential Properties</li>
              <li>Cars &amp; Spare Parts</li>
              <li>Building &amp; Maintenance Services</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold text-sm mb-3">NAVIGATE MZAD</h4>
            <ul className="space-y-2 text-slate-400">
              <li>Home</li>
              <li>Contact us</li>
              <li>Terms &amp; Privacy</li>
              <li>
                <button
                  onClick={() => setView('admin-login')}
                  className="text-amber-400 hover:underline font-semibold"
                >
                  Admin Login
                </button>
              </li>
            </ul>
          </div>
          <div className="space-y-3">
            <h4 className="text-white font-bold text-sm">MZAD Qatar Marketplace</h4>
            <p className="text-slate-400 leading-relaxed">
              Copyright 2010–2026 MzadQatar. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
