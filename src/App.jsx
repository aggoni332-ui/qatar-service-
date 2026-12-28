import React, { useState, useEffect } from 'react';
import { 
  Search, User, Plus, Shield, CheckCircle, 
  ChevronDown, ChevronRight, Clock, Award, 
  ArrowLeft, Upload, Trash2, Check, RefreshCw, Phone, 
  Bell, Megaphone, LogOut, MessageSquare, Wallet, 
  TrendingUp, Users, Ban, Package, Repeat, BarChart2, Gem,
  Share2, Smartphone
} from 'lucide-react';

// --- LOCALSTORAGE KEYS ---
const USERS_STORAGE_KEY = 'qs_registered_users_v1';
const SESSION_PHONE_KEY = 'qs_active_phone_v1';
const ADS_STORAGE_KEY = 'qs_ads_v1';

const normalizePhone = (raw) => {
  const digits = String(raw || '').replace(/[^0-9]/g, '');
  if (!digits) return '';
  return digits.startsWith('974') ? `+${digits}` : `+974${digits}`;
};

// --- CATEGORIES WITH REAL THUMBNAIL IMAGES ---
const CATEGORIES = [
  {
    id: 'real-estate',
    name: 'REAL ESTATE',
    nameAr: 'العقارات',
    count: '36,170 ads',
    color: 'bg-[#e9f5e9]',
    subcategories: [
      { name: 'Residential Properties for Sale', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=300&q=80' },
      { name: 'Commercial Properties for Sale', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80' },
      { name: 'Residential Properties for Rent', image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=300&q=80' },
      { name: 'Commercial Properties for Rent', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80' },
      { name: 'Lands', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=80' },
      { name: 'Furniture', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'vehicles',
    name: 'VEHICLES',
    nameAr: 'المركبات',
    count: '53,268 ads',
    color: 'bg-[#eaf3fa]',
    subcategories: [
      { name: 'Cars', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=300&q=80' },
      { name: 'Spare Parts', image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=300&q=80' },
      { name: 'Car Plates', image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=300&q=80' },
      { name: 'Car Services', image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=300&q=80' },
      { name: 'Car Rentals', image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=300&q=80' },
      { name: 'Motorcycles', image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'services',
    name: 'SERVICES',
    nameAr: 'الخدمات',
    count: '64,755 ads',
    color: 'bg-[#e8f6f3]',
    subcategories: [
      { name: 'Building & Construction Services', image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=300&q=80' },
      { name: 'Building Tools', image: 'https://images.unsplash.com/photo-1581147036324-c17ac41dfa6c?auto=format&fit=crop&w=300&q=80' },
      { name: 'Marble & Stone', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=300&q=80' },
      { name: 'Engineering & Design', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=300&q=80' },
      { name: 'Air Conditioner', image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=80' },
      { name: 'Cleaning Services', image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'electronics',
    name: 'ELECTRONICS',
    nameAr: 'الإلكترونيات',
    count: '29,207 ads',
    color: 'bg-[#fef5e7]',
    subcategories: [
      { name: 'Mobiles', image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=80' },
      { name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=300&q=80' },
      { name: 'Home Appliances', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=300&q=80' },
      { name: 'Cameras & Video', image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=80' },
      { name: 'Electronic Games', image: 'https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=300&q=80' },
      { name: 'Laptops & Computers', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'jobs',
    name: 'JOBS',
    nameAr: 'وظائف',
    count: '11,084 ads',
    color: 'bg-[#f4ecf7]',
    subcategories: [
      { name: 'Job Vacancies', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=300&q=80' },
      { name: 'Job Seekers', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=80' },
      { name: 'Freelancers', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80' }
    ]
  },
  {
    id: 'family',
    name: 'FAMILY NEEDS',
    nameAr: 'مستلزمات الأسرة',
    count: '18,820 ads',
    color: 'bg-[#fdedec]',
    subcategories: [
      { name: 'Men Fashion', image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=300&q=80' },
      { name: 'Women Fashion', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300&q=80' },
      { name: "Kid's Products", image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=80' },
      { name: 'Gifts & Flowers', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=300&q=80' },
      { name: 'Food', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300&q=80' }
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
    ownerPhone: '+97451858791',
    ownerName: 'gias uddin',
    title: 'all warking construction',
    titleAr: 'جميع أعمال البناء والتركيب والجبس بورد',
    category: 'SERVICES',
    subcategory: 'Building & Construction Services',
    adType: 'Display',
    adLang: 'Both',
    city: 'All Qatar',
    price: 100,
    description: 'tails,interlock,plaster,zepson bord',
    image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=80',
    promotion: 'VIP',
    status: 'approved',
    approvalLabel: 'Approved',
    views: 3,
    likes: 0,
    expiresIn: '29 days',
    createdAt: '2 hours ago'
  },
  {
    id: 'ad-102',
    ownerPhone: '+97451858791',
    ownerName: 'gias uddin',
    title: 'Maintenance Services',
    titleAr: 'خدمات الصيانة وترميم الفلل',
    category: 'SERVICES',
    subcategory: 'Building & Construction Services',
    adType: 'Display',
    adLang: 'Both',
    city: 'Doha',
    price: 51858791,
    description: 'We provide all kinds of maintenance services including Electrical, Plumbing, Carpentry, Painting, Door & Window Repair, Aluminum Works, Installation, and...',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80',
    promotion: 'Normal',
    status: 'approved',
    approvalLabel: 'Approved',
    views: 18,
    likes: 0,
    expiresIn: '29 days',
    createdAt: '1 day ago'
  },
  {
    id: 'ad-102b',
    ownerPhone: '+97451858791',
    ownerName: 'gias uddin',
    title: 'Construction & Maintenance Servic',
    titleAr: 'خدمات البناء والصيانة والتركيب',
    category: 'SERVICES',
    subcategory: 'Building & Construction Services',
    adType: 'Display',
    adLang: 'Both',
    city: 'Doha',
    price: 111,
    description: 'We provide all kinds of construction and maintenance work • Tiles fixing (floor & wall) • Exterior fixing • Marble & ceramic installation • Bathroom renovation •...',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80',
    promotion: 'Normal',
    status: 'approved',
    approvalLabel: 'Expired',
    views: 215,
    likes: 0,
    expiresIn: 'Expired',
    createdAt: '30 days ago'
  },
  {
    id: 'ad-103',
    ownerPhone: '+97466789012',
    ownerName: 'Ahmed Al-Thani',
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
    approvalLabel: 'Approved',
    views: 310,
    likes: 42,
    expiresIn: '25 days',
    createdAt: '4 hours ago'
  },
  {
    id: 'ad-104',
    ownerPhone: '+97455998877',
    ownerName: 'Qatar Auto Hub',
    title: 'Toyota Land Cruiser GXR 2023 Low Mileage Clean',
    titleAr: 'تويوتا لاندكروزر GXR 2023 نظيفة جداً',
    category: 'VEHICLES',
    subcategory: 'Cars',
    adType: 'Display',
    adLang: 'Both',
    city: 'Doha',
    price: 215000,
    description: 'Original paint, full dealer service history, istimara valid for 1 year.',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80',
    promotion: 'Gold',
    status: 'approved',
    approvalLabel: 'Approved',
    views: 520,
    likes: 64,
    expiresIn: '28 days',
    createdAt: '1 day ago'
  }
];

const PROMO_PLANS = [
  {
    id: 'VIP',
    name: 'VIP',
    desc: 'VIP ad will appear on top of all ads, takes 2 ads space in case of grid view.',
    rate15: 100.00,
    rate30: 85.00,
    color: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'Gold',
    name: 'Gold',
    desc: 'Gold featured ad will always shown at top of category',
    rate15: 66.67,
    rate30: 58.33,
    color: 'from-yellow-400 to-amber-500'
  },
  {
    id: 'Silver',
    name: 'Silver',
    desc: 'Silver featured ad will always shown between ads as you scroll down',
    rate15: 33.33,
    rate30: 28.00,
    color: 'from-slate-300 to-slate-400'
  },
  {
    id: 'Banners',
    name: 'Banners',
    desc: 'Upload your banner in the next steps and get approved during 48 hours.',
    rate15: 150.00,
    rate30: 130.00,
    color: 'from-rose-500 to-pink-600'
  },
  {
    id: 'Reposts',
    name: 'Reposts',
    desc: 'Get the ability to repost and push your ad back to the top of the Normal listings to gets fresh visibility',
    rate15: 15.00,
    rate30: 12.00,
    color: 'from-sky-400 to-blue-500'
  }
];

const CITIES = [
  'All Qatar',
  'Doha',
  'Al Rayyan',
  'Lusail',
  'Al Wakrah',
  'Al Khor',
  'Umm Salal',
  'Madinat ash Shamal',
  'Dukhan'
];

export default function App() {
  // Navigation & Global State
  const [view, setView] = useState('home'); // 'home' | 'category-browse' | 'login' | 'admin-login' | 'admin-dashboard' | 'post-ad' | 'promote-ad' | 'account'
  const [accountTab, setAccountTab] = useState('my-ads');

  const [uiLang, setUiLang] = useState('EN');
  const [searchQuery, setSearchQuery] = useState('');
  const [cityFilter, setCityFilter] = useState('All Qatar');
  const [activeBrowseCategory, setActiveBrowseCategory] = useState('ALL');
  const [activeBrowseSubcategory, setActiveBrowseSubcategory] = useState('ALL');
  const [showMegaMenu, setShowMegaMenu] = useState(false);

  // Registered Users (Persisted in localStorage)
  const [registeredUsers, setRegisteredUsers] = useState(() => {
    try {
      const saved = localStorage.getItem(USERS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage read error
    }
    return {
      '+97451858791': {
        name: 'gias uddin',
        phone: '+97451858791',
        email: '',
        address: 'Doha, Qatar',
        bio: 'No description',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        memberSince: 'Dec 2026'
      }
    };
  });

  // User Auth & Profile State
  const [isUserLoggedIn, setIsUserLoggedIn] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [isReturningUser, setIsReturningUser] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    bio: 'No description',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    memberSince: 'Just now'
  });

  // Admin Auth State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const [adminSearch, setAdminSearch] = useState('');

  // OTP Login Flow State
  const [loginStep, setLoginStep] = useState(1);
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpDigits, setOtpDigits] = useState(['', '', '', '', '', '']);
  const [showSmsPopup, setShowSmsPopup] = useState(false);
  const [otpError, setOtpError] = useState('');

  // Ads & Auctions State (Persisted in localStorage)
  const [ads, setAds] = useState(() => {
    try {
      const saved = localStorage.getItem(ADS_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage read error
    }
    return INITIAL_ADS;
  });
  const [auctions, setAuctions] = useState(INITIAL_AUCTIONS);
  const [selectedAdDetail, setSelectedAdDetail] = useState(null);
  const [editingAdModal, setEditingAdModal] = useState(null);
  const [myAdsFilterTab, setMyAdsFilterTab] = useState('Active');
  const [myAdsSearch, setMyAdsSearch] = useState('');
  const [selectAdsMode, setSelectAdsMode] = useState(false);
  const [selectedAdIds, setSelectedAdIds] = useState([]);

  // Post Ad Multi-Step State
  const [postStep, setPostStep] = useState(1);
  const [catSearch, setCatSearch] = useState('');
  const [newAdData, setNewAdData] = useState({
    adLang: 'Both',
    category: '',
    subcategory: '',
    adType: 'Display',
    city: 'All Qatar',
    title: '',
    titleAr: '',
    price: '',
    description: '',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80'
  });
  const [draftAdId, setDraftAdId] = useState(null);

  // Promote Ad & Payment State
  const [selectedPromoType, setSelectedPromoType] = useState('Gold');
  const [promoDays, setPromoDays] = useState(15);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Restore active session on mount
  useEffect(() => {
    try {
      const savedPhone = localStorage.getItem(SESSION_PHONE_KEY);
      if (savedPhone && registeredUsers[savedPhone]) {
        setUserProfile(registeredUsers[savedPhone]);
        setIsUserLoggedIn(true);
      }
    } catch {
      // ignore storage errors
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist registered users
  useEffect(() => {
    try {
      localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(registeredUsers));
    } catch {
      // ignore storage errors
    }
  }, [registeredUsers]);

  // Persist ads
  useEffect(() => {
    try {
      localStorage.setItem(ADS_STORAGE_KEY, JSON.stringify(ads));
    } catch {
      // ignore storage errors
    }
  }, [ads]);

  const triggerToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 5000);
  };

  // Detect if entered phone number is already registered
  const matchedRegisteredUser = phoneInput.replace(/[^0-9]/g, '').length >= 7
    ? registeredUsers[normalizePhone(phoneInput)]
    : null;

  // --- OTP GENERATION & VERIFICATION ---
  const sendOtpCode = () => {
    const randomCode = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(randomCode);
    setOtpDigits(['', '', '', '', '', '']);
    setOtpError('');
    setLoginStep(2);
    setShowSmsPopup(true);
  };

  const handleSendOtpSubmit = (e) => {
    e.preventDefault();
    const cleanDigits = phoneInput.replace(/[^0-9]/g, '');
    if (cleanDigits.length < 7) {
      setOtpError('Please enter a valid mobile number.');
      return;
    }

    const formattedPhone = normalizePhone(cleanDigits);
    const existingUser = registeredUsers[formattedPhone];

    if (existingUser) {
      setIsReturningUser(true);
      setNameInput(existingUser.name || '');
    } else {
      setIsReturningUser(false);
      if (!nameInput.trim()) {
        setOtpError('Please enter your full name to register this new number.');
        return;
      }
    }

    sendOtpCode();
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
    const entered = otpDigits.join('');
    if (entered !== generatedOtp && entered !== '123456') {
      setOtpError('Incorrect OTP code. Check the SMS popup at the top right.');
      return;
    }

    const formattedPhone = normalizePhone(phoneInput);
    const existingUser = registeredUsers[formattedPhone];

    const finalProfile = existingUser
      ? { ...existingUser, phone: formattedPhone }
      : {
          name: nameInput.trim() || `User ${formattedPhone.slice(-4)}`,
          phone: formattedPhone,
          email: '',
          address: '',
          bio: 'No description',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
          memberSince: new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' })
        };

    setRegisteredUsers((prev) => ({
      ...prev,
      [formattedPhone]: finalProfile
    }));
    setUserProfile(finalProfile);
    setIsUserLoggedIn(true);
    try {
      localStorage.setItem(SESSION_PHONE_KEY, formattedPhone);
    } catch {
      // ignore storage errors
    }

    setShowSmsPopup(false);
    setOtpError('');
    triggerToast(
      existingUser
        ? `Welcome back ${finalProfile.name}! Logged in with ${formattedPhone}`
        : `Registration complete! Welcome ${finalProfile.name}`
    );
    setView('home');
  };

  const handleLogoutUser = () => {
    setIsUserLoggedIn(false);
    setShowUserDropdown(false);
    setIsReturningUser(false);
    setNameInput('');
    setPhoneInput('');
    setUserProfile({
      name: '',
      phone: '',
      email: '',
      address: '',
      bio: 'No description',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      memberSince: 'Just now'
    });
    try {
      localStorage.removeItem(SESSION_PHONE_KEY);
    } catch {
      // ignore storage errors
    }
    setView('home');
    triggerToast('Logged out successfully.');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const updatedPhone = normalizePhone(userProfile.phone) || userProfile.phone;
    const updatedProfile = { ...userProfile, phone: updatedPhone };
    setUserProfile(updatedProfile);
    if (updatedPhone) {
      setRegisteredUsers((prev) => ({
        ...prev,
        [updatedPhone]: updatedProfile
      }));
      try {
        localStorage.setItem(SESSION_PHONE_KEY, updatedPhone);
      } catch {
        // ignore storage errors
      }
    }
    triggerToast('Profile changes saved successfully!');
  };

  // --- NAVIGATION HELPERS ---
  const openCategoryPage = (mainCat, subCat = 'ALL') => {
    setActiveBrowseCategory(mainCat);
    setActiveBrowseSubcategory(subCat);
    setShowMegaMenu(false);
    setView('category-browse');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAccountSection = (tabName) => {
    setAccountTab(tabName);
    setShowUserDropdown(false);
    setView('account');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- POST AD & PROMOTION ---
  const handleStartAddAdvertise = () => {
    if (!isUserLoggedIn) {
      setLoginStep(1);
      setOtpError('');
      setView('login');
    } else {
      setPostStep(1);
      setView('post-ad');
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
      ownerPhone: userProfile.phone,
      ownerName: userProfile.name,
      title: newAdData.title || `${newAdData.subcategory} in ${newAdData.city}`,
      titleAr: newAdData.titleAr || newAdData.title || 'إعلان جديد في قطر',
      category: newAdData.category || 'SERVICES',
      subcategory: newAdData.subcategory || 'Building & Construction Services',
      adType: newAdData.adType,
      adLang: newAdData.adLang,
      city: newAdData.city,
      price: Number(newAdData.price) || 100,
      description: newAdData.description || 'Verified listing in Qatar.',
      image: newAdData.image,
      promotion: 'Normal',
      status: 'pending',
      approvalLabel: 'Pending Approval',
      views: 1,
      likes: 0,
      expiresIn: '29 days',
      createdAt: 'Just now'
    };
    setAds([createdAd, ...ads]);
    setDraftAdId(createdId);
    setView('promote-ad');
  };

  const activePlanObj = PROMO_PLANS.find((p) => p.id === selectedPromoType) || PROMO_PLANS[1];
  const dailyRate = promoDays === 15 ? activePlanObj.rate15 : activePlanObj.rate30;
  const totalPromoPrice = Math.round(dailyRate * promoDays);

  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setShowPaymentModal(false);
      setAds((prevAds) =>
        prevAds.map((ad) =>
          ad.id === draftAdId
            ? { ...ad, promotion: selectedPromoType, expiresIn: `${promoDays} days` }
            : ad
        )
      );
      triggerToast(`Payment of ${totalPromoPrice} QAR successful! Your ${selectedPromoType} ad is now LIVE.`);
      setView('account');
      setAccountTab('my-ads');
    }, 1000);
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

  // --- FILTERING & SORTING ADS ---
  const tierRank = { VIP: 1, Gold: 2, Banners: 2, Silver: 3, Reposts: 4, Normal: 5 };
  const getFilteredAds = (cat = 'ALL', sub = 'ALL') => {
    return ads
      .filter((ad) => ad.status === 'approved')
      .filter((ad) => cat === 'ALL' || ad.category === cat)
      .filter((ad) => sub === 'ALL' || ad.subcategory === sub)
      .filter((ad) => cityFilter === 'All Qatar' || ad.city === cityFilter || ad.city === 'All Qatar')
      .filter(
        (ad) =>
          !searchQuery ||
          ad.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ad.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ad.city.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .sort((a, b) => (tierRank[a.promotion] || 5) - (tierRank[b.promotion] || 5));
  };

  const userMyAds = ads.filter(
    (ad) =>
      (ad.ownerPhone === userProfile.phone || ad.ownerName === userProfile.name) &&
      ad.title.toLowerCase().includes(myAdsSearch.toLowerCase())
  );

  // Exact Sidebar Menu Items
  const ACCOUNT_MENU_ITEMS = [
    { id: 'my-ads', label: `My ads (${userMyAds.length})`, icon: Megaphone },
    { id: 'paid-packages', label: 'Paid packages', icon: Gem },
    { id: 'edit-profile', label: 'Edit profile', icon: User },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'notifications', label: 'Notifications (2)', icon: Bell },
    { id: 'wallet', label: 'Qatar Service Wallet', icon: Wallet },
    { id: 'promoted-ads', label: 'Promoted Ads', icon: TrendingUp },
    { id: 'my-accounts', label: 'My accounts', icon: Users },
    { id: 'blocked-users', label: 'Blocked users', icon: Ban }
  ];

  return (
    <div dir={uiLang === 'AR' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#f5f5f5] text-slate-800 font-sans">
      {/* LIVE SIMULATED PHONE SMS NOTIFICATION FOR OTP */}
      {showSmsPopup && generatedOtp && (
        <div className="fixed top-24 right-5 z-50 max-w-xs w-full bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-700">
          <div className="flex items-center justify-between text-xs text-emerald-400 font-bold mb-1">
            <span>📩 SMS Message • +974 {phoneInput}</span>
            <button onClick={() => setShowSmsPopup(false)} className="text-slate-400 hover:text-white">✕</button>
          </div>
          <p className="text-xs text-slate-200 leading-relaxed">
            Your Qatar Service verification code is: <strong className="text-lg text-amber-400 tracking-widest">{generatedOtp}</strong>
          </p>
          <button
            type="button"
            onClick={() => setOtpDigits(generatedOtp.split(''))}
            className="mt-2.5 w-full bg-[#8d2458] hover:bg-[#731c47] text-white text-xs font-bold py-1.5 rounded-lg cursor-pointer"
          >
            Tap to Auto-Fill Code ({generatedOtp})
          </button>
        </div>
      )}

      {/* GENERAL TOAST NOTIFICATION */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-emerald-600 text-white px-5 py-3.5 rounded-xl shadow-2xl flex items-center gap-2.5">
          <CheckCircle className="w-5 h-5 shrink-0" />
          <span className="font-medium text-xs sm:text-sm">{toastMsg}</span>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TOP HEADER + MAROON FULL-WIDTH SEARCH BAR STRIP                       */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-40 shadow-xs">
        <div className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setView('home')}
                className="flex items-center gap-2.5 text-left cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-[#8d2458] flex items-center justify-center text-white shadow-xs">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-sm font-extrabold leading-none text-[#8d2458]">خدمات قطر</div>
                  <div className="text-[11px] font-bold text-slate-600 tracking-wide">
                    Qatar<span className="text-[#8d2458]">Service</span>
                  </div>
                </div>
              </button>

              <div className="relative hidden md:block">
                <button
                  onClick={() => setShowMegaMenu(!showMegaMenu)}
                  className="flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-[#8d2458] py-2 px-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <span>{uiLang === 'AR' ? 'أقسام الإعلانات' : 'Ads Categories'}</span>
                  <ChevronDown className="w-3.5 h-3.5" />
                </button>

                {showMegaMenu && (
                  <div
                    onMouseLeave={() => setShowMegaMenu(false)}
                    className="absolute top-full left-0 mt-1 w-[540px] bg-white rounded-xl shadow-2xl border border-slate-200 p-4 grid grid-cols-2 gap-2 z-50"
                  >
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => openCategoryPage(cat.name, 'ALL')}
                        className="flex items-center justify-between p-2.5 rounded-lg hover:bg-[#8d2458] hover:text-white text-left transition group cursor-pointer"
                      >
                        <span className="text-sm font-medium">{uiLang === 'AR' ? cat.nameAr : cat.name}</span>
                        <ChevronRight className="w-4 h-4 opacity-50 group-hover:opacity-100" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={() => setView('home')}
                className="hidden md:block text-xs font-semibold text-slate-700 hover:text-[#8d2458] cursor-pointer"
              >
                {uiLang === 'AR' ? 'مزاد قطر المباشر' : 'Qatar Live Auction'}
              </button>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <button
                onClick={() => setView(isAdminLoggedIn ? 'admin-dashboard' : 'admin-login')}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold border border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Shield className="w-3.5 h-3.5 text-[#8d2458]" />
                <span>{isAdminLoggedIn ? 'Admin Panel' : 'Admin Login'}</span>
              </button>

              {isUserLoggedIn ? (
                <>
                  <button
                    onClick={() => openAccountSection('notifications')}
                    className="relative p-2 text-slate-600 hover:text-[#8d2458] cursor-pointer"
                    title="Notifications"
                  >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#e04f5f] text-white text-[10px] font-bold flex items-center justify-center">
                      2
                    </span>
                  </button>

                  <div className="relative">
                    <button
                      onClick={() => setShowUserDropdown(!showUserDropdown)}
                      className="flex items-center gap-1 p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer"
                    >
                      <User className="w-5 h-5" />
                      <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                    </button>

                    {showUserDropdown && (
                      <div
                        onMouseLeave={() => setShowUserDropdown(false)}
                        className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-100 py-2 z-50"
                      >
                        <button
                          onClick={() => openAccountSection('my-ads')}
                          className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 cursor-pointer"
                        >
                          <Megaphone className="w-4 h-4 text-slate-400" />
                          <span>My ads</span>
                        </button>

                        <button
                          onClick={() => openAccountSection('edit-profile')}
                          className="w-full px-4 py-3 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-3 border-b border-slate-100 cursor-pointer"
                        >
                          <User className="w-4 h-4 text-slate-400" />
                          <span>Edit profile</span>
                        </button>

                        <button
                          onClick={handleLogoutUser}
                          className="w-full px-4 py-3 text-left text-sm text-slate-600 hover:bg-red-50 hover:text-red-600 flex items-center gap-3 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4 text-slate-400" />
                          <span>Logout</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <button
                  onClick={() => { setLoginStep(1); setOtpError(''); setView('login'); }}
                  className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-[#8d2458] px-2.5 py-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>{uiLang === 'AR' ? 'دخول' : 'Login'}</span>
                </button>
              )}

              <button
                onClick={() => setUiLang(uiLang === 'EN' ? 'AR' : 'EN')}
                className="px-2 py-1 text-xs font-bold text-slate-700 hover:bg-slate-100 rounded cursor-pointer"
              >
                {uiLang === 'EN' ? 'AR' : 'EN'}
              </button>

              <button
                onClick={handleStartAddAdvertise}
                className="bg-[#8d2458] hover:bg-[#731c47] text-white text-xs font-semibold px-4 py-2 rounded-md shadow-xs flex items-center gap-1.5 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{uiLang === 'AR' ? 'أضف إعلان' : 'Add advertise'}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="bg-[#8d2458] py-2.5 px-4">
          <div className="max-w-4xl mx-auto flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white rounded-md overflow-hidden h-9 shadow-xs">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && setView('category-browse')}
                placeholder={uiLang === 'AR' ? 'ابحث في قطر...' : 'Search'}
                className="w-full px-3.5 text-xs text-slate-800 focus:outline-none"
              />
              <select
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                className="bg-slate-50 border-l border-slate-200 px-2.5 h-full text-[11px] font-semibold text-slate-600 focus:outline-none cursor-pointer"
              >
                {CITIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <button
              onClick={() => setView('category-browse')}
              className="w-9 h-9 bg-white rounded-md flex items-center justify-center text-slate-500 hover:text-[#8d2458] shadow-xs shrink-0 cursor-pointer"
              title="Search"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* VIEW: ACCOUNT DASHBOARD                                               */}
      {/* ===================================================================== */}
      {view === 'account' && (
        <div className="bg-[#f5f5f5]">
          <div className="max-w-6xl mx-auto px-4 py-5">
            <div className="text-[11px] text-slate-500 mb-5 flex items-center gap-2">
              <button onClick={() => setView('home')} className="hover:underline cursor-pointer">
                Home
              </button>
              <span>&gt;</span>
              <span className="text-slate-700">My account</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-white rounded-xl border border-slate-200/80 p-5">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={userProfile.avatar}
                      alt={userProfile.name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-slate-100 mb-3"
                    />
                    <h2 className="text-base font-bold text-slate-900">{userProfile.name}</h2>
                    <p className="text-[11px] text-slate-400 mt-1">{userProfile.bio || 'No description'}</p>
                    <p className="text-[11px] text-slate-600 mt-0.5">{userProfile.phone}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Member since: <span className="text-slate-600">{userProfile.memberSince}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-y-3 gap-x-4 mt-4 pt-4 border-t border-slate-100 text-xs">
                    <div>
                      <div className="text-slate-400 text-[11px]">Followers</div>
                      <div className="font-bold text-slate-800 mt-0.5">0</div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[11px]">Following</div>
                      <div className="font-bold text-slate-800 mt-0.5">0</div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[11px]">Published ads</div>
                      <div className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                        <span>{userMyAds.length} / 456</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>
                    <div>
                      <div className="text-slate-400 text-[11px]">Repost interval</div>
                      <div className="font-bold text-slate-800 mt-0.5 flex items-center gap-1">
                        <span>7 days</span>
                        <ChevronDown className="w-3 h-3 text-slate-400" />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 divide-y divide-slate-100 text-xs text-slate-600">
                    <button
                      onClick={() => setAccountTab('paid-packages')}
                      className="w-full py-2.5 flex items-center justify-between hover:text-[#8d2458] cursor-pointer"
                    >
                      <span>Ads packages</span>
                      <Package className="w-4 h-4 text-slate-400" />
                    </button>
                    <button
                      onClick={() => setView('promote-ad')}
                      className="w-full py-2.5 flex items-center justify-between hover:text-[#8d2458] cursor-pointer"
                    >
                      <span>Promote Ad</span>
                      <TrendingUp className="w-4 h-4 text-slate-400" />
                    </button>
                    <button
                      onClick={() => triggerToast('Repost interval upgraded!')}
                      className="w-full py-2.5 flex items-center justify-between hover:text-[#8d2458] cursor-pointer"
                    >
                      <span>Upgrade repost</span>
                      <Repeat className="w-4 h-4 text-slate-400" />
                    </button>
                    <button
                      onClick={() => setAccountTab('my-ads')}
                      className="w-full py-2.5 flex items-center justify-between hover:text-[#8d2458] cursor-pointer"
                    >
                      <span>Account overview</span>
                      <BarChart2 className="w-4 h-4 text-slate-400" />
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden divide-y divide-slate-100 text-xs">
                  {ACCOUNT_MENU_ITEMS.map((item) => {
                    const IconComp = item.icon;
                    const isActive = accountTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setAccountTab(item.id)}
                        className={`w-full px-5 py-3.5 flex items-center gap-3.5 text-left transition cursor-pointer ${
                          isActive
                            ? 'bg-slate-100/90 font-bold text-slate-900'
                            : 'text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        <IconComp className={`w-4 h-4 ${isActive ? 'text-slate-700' : 'text-slate-400'}`} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}

                  <button
                    onClick={handleLogoutUser}
                    className="w-full px-5 py-3.5 flex items-center gap-3.5 text-left text-slate-600 hover:bg-red-50 hover:text-red-600 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 text-slate-400" />
                    <span>Log Out</span>
                  </button>
                </div>

                <div className="pt-1 px-1">
                  <div className="text-xs text-slate-500 mb-2.5">Share it with your friends</div>
                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => triggerToast('Profile link copied for X!')}
                      className="w-8 h-8 rounded-full bg-black text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                    >
                      𝕏
                    </button>
                    <button
                      onClick={() => triggerToast('Profile link copied for Facebook!')}
                      className="w-8 h-8 rounded-full bg-[#1877f2] text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                    >
                      f
                    </button>
                    <button
                      onClick={() => triggerToast('Profile link copied for WhatsApp!')}
                      className="w-8 h-8 rounded-full bg-[#25d366] text-white text-xs font-bold flex items-center justify-center cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8">
                {accountTab === 'my-ads' && (
                  <div className="bg-transparent">
                    <h1 className="text-xl font-bold text-slate-800 mb-4">My Ads</h1>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {['Active', 'Favorites', 'Commented', 'Liked'].map((tab) => (
                        <button
                          key={tab}
                          onClick={() => setMyAdsFilterTab(tab)}
                          className={`px-5 py-2 rounded-md text-xs font-semibold transition cursor-pointer ${
                            myAdsFilterTab === tab
                              ? 'bg-[#8d2458] text-white shadow-xs'
                              : 'bg-white text-slate-600 border border-slate-200/80 hover:bg-slate-50'
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="relative mb-4">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                      <input
                        type="text"
                        value={myAdsSearch}
                        onChange={(e) => setMyAdsSearch(e.target.value)}
                        placeholder="Search your ads"
                        className="w-full bg-white border border-slate-200/80 rounded-md pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#8d2458]"
                      />
                    </div>

                    <div className="bg-gradient-to-r from-[#8d2458] via-[#a32b66] to-[#8d2458] text-white rounded-xl px-5 py-3 mb-4 flex items-center justify-between gap-4 shadow-xs">
                      <div className="flex items-center gap-4">
                        <div className="hidden sm:flex w-11 h-12 rounded-lg bg-white/15 border border-white/25 items-center justify-center shrink-0">
                          <Smartphone className="w-6 h-6 text-white" />
                        </div>
                        <div className="text-xs sm:text-sm font-medium">
                          Get <strong className="font-extrabold">Repost Booster</strong> from app instantly
                        </div>
                      </div>
                      <button
                        onClick={() => setView('promote-ad')}
                        className="bg-white hover:bg-slate-100 text-slate-800 text-xs font-semibold px-4 py-2 rounded-md shadow-xs shrink-0 cursor-pointer"
                      >
                        Purchase now
                      </button>
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                      <button
                        onClick={() => {
                          setSelectAdsMode(!selectAdsMode);
                          setSelectedAdIds([]);
                        }}
                        className={`border rounded-full px-4 py-1 text-xs transition cursor-pointer ${
                          selectAdsMode
                            ? 'bg-[#8d2458] text-white border-[#8d2458]'
                            : 'bg-white border-slate-300 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {selectAdsMode ? `Selected (${selectedAdIds.length})` : 'Select ads'}
                      </button>

                      {selectAdsMode && selectedAdIds.length > 0 && (
                        <button
                          onClick={() => {
                            setAds(ads.filter((a) => !selectedAdIds.includes(a.id)));
                            setSelectedAdIds([]);
                            setSelectAdsMode(false);
                            triggerToast('Selected ads deleted.');
                          }}
                          className="text-xs text-red-600 font-semibold hover:underline cursor-pointer"
                        >
                          Delete Selected
                        </button>
                      )}
                    </div>

                    <div className="space-y-4">
                      {userMyAds.map((ad) => {
                        const isExpired = ad.approvalLabel === 'Expired';
                        return (
                          <div
                            key={ad.id}
                            className="bg-white flex flex-col sm:flex-row gap-4 p-4 rounded-xl border border-slate-200/80 hover:border-slate-300 transition relative"
                          >
                            {selectAdsMode && (
                              <input
                                type="checkbox"
                                checked={selectedAdIds.includes(ad.id)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setSelectedAdIds([...selectedAdIds, ad.id]);
                                  } else {
                                    setSelectedAdIds(selectedAdIds.filter((id) => id !== ad.id));
                                  }
                                }}
                                className="w-4 h-4 accent-[#8d2458] self-center shrink-0"
                              />
                            )}

                            <img
                              src={ad.image}
                              alt={ad.title}
                              onClick={() => setSelectedAdDetail(ad)}
                              className="w-full sm:w-40 h-36 rounded-lg object-cover shrink-0 border border-slate-100 cursor-pointer"
                            />

                            <div className="flex-1 flex flex-col justify-between min-w-0">
                              <div>
                                <h3
                                  onClick={() => setSelectedAdDetail(ad)}
                                  className="font-bold text-sm text-slate-900 hover:text-[#8d2458] cursor-pointer truncate"
                                >
                                  {ad.title}
                                </h3>
                                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                                  {ad.description}
                                </p>
                                <p className="text-[11px] text-slate-400 mt-1.5">
                                  {isExpired ? 'Ad expired' : `Ad expires after ${ad.expiresIn}`}
                                </p>
                                <div className="text-sm font-extrabold text-slate-900 mt-1.5">
                                  {ad.price} QAR
                                </div>
                              </div>

                              <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-2">
                                <span>💬 0</span>
                                <span>❤️ {ad.likes}</span>
                                <span>👁️ {ad.views}</span>
                              </div>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 mt-2 border-t border-slate-100">
                                <div className="flex flex-wrap items-center gap-2">
                                  <button
                                    onClick={() => { setDraftAdId(ad.id); setView('promote-ad'); }}
                                    className="bg-[#8d2458] hover:bg-[#731c47] text-white text-[11px] font-semibold px-3.5 py-1.5 rounded cursor-pointer"
                                  >
                                    Promote Ad
                                  </button>

                                  <button
                                    onClick={() => {
                                      setAds(
                                        ads.map((item) =>
                                          item.id === ad.id
                                            ? { ...item, approvalLabel: 'Approved', expiresIn: '29 days' }
                                            : item
                                        )
                                      );
                                      triggerToast(isExpired ? 'Ad renewed for 30 days!' : 'Ad reposted to top!');
                                    }}
                                    className="border border-slate-200 text-slate-600 hover:bg-slate-50 text-[11px] px-3 py-1.5 rounded cursor-pointer"
                                  >
                                    {isExpired ? 'Renew' : 'Repost'}
                                  </button>

                                  <button
                                    onClick={() => setEditingAdModal({ ...ad })}
                                    className="border border-slate-200 text-slate-600 hover:bg-slate-50 text-[11px] px-3 py-1.5 rounded cursor-pointer"
                                  >
                                    Edit
                                  </button>

                                  <button
                                    onClick={() => triggerToast('Ad link copied to clipboard!')}
                                    className="border border-slate-200 text-slate-500 hover:bg-slate-50 p-1.5 rounded cursor-pointer"
                                    title="Share"
                                  >
                                    <Share2 className="w-3.5 h-3.5" />
                                  </button>

                                  <button
                                    onClick={() => {
                                      setAds(ads.filter((item) => item.id !== ad.id));
                                      triggerToast('Ad deleted.');
                                    }}
                                    className="border border-slate-200 text-slate-500 hover:text-red-600 p-1.5 rounded cursor-pointer"
                                    title="Delete"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>

                                <span
                                  className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                                    ad.status === 'pending' || ad.approvalLabel === 'Pending Approval'
                                      ? 'bg-amber-100 text-amber-800'
                                      : isExpired
                                      ? 'bg-slate-100 text-slate-400'
                                      : 'bg-emerald-100 text-emerald-700'
                                  }`}
                                >
                                  {ad.status === 'pending' ? 'Pending Approval' : (ad.approvalLabel || 'Approved')}
                                </span>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {accountTab === 'edit-profile' && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-6 sm:p-8 min-h-[600px]">
                    <h1 className="text-xl font-bold text-slate-800 mb-6">Edit profile</h1>

                    <div className="flex flex-col-reverse md:flex-row gap-8 justify-between">
                      <form onSubmit={handleSaveProfile} className="flex-1 space-y-5 max-w-lg">
                        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2">
                          <label className="sm:col-span-4 text-xs text-slate-600">Name</label>
                          <div className="sm:col-span-8">
                            <input
                              type="text"
                              value={userProfile.name}
                              onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                              className="w-full border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#8d2458]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2">
                          <label className="sm:col-span-4 text-xs text-slate-600">Mobile</label>
                          <div className="sm:col-span-8">
                            <input
                              type="text"
                              value={userProfile.phone}
                              onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                              className="w-full border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#8d2458]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2">
                          <div className="sm:col-span-4">
                            <div className="text-xs text-slate-600">Email *</div>
                            <div className="text-[10px] text-slate-400">optional</div>
                          </div>
                          <div className="sm:col-span-8">
                            <input
                              type="email"
                              value={userProfile.email}
                              onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                              className="w-full border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#8d2458]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-2">
                          <div className="sm:col-span-4">
                            <div className="text-xs text-slate-600">Address</div>
                            <div className="text-[10px] text-slate-400">optional</div>
                          </div>
                          <div className="sm:col-span-8">
                            <input
                              type="text"
                              value={userProfile.address}
                              onChange={(e) => setUserProfile({ ...userProfile, address: e.target.value })}
                              className="w-full border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#8d2458]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 items-start gap-2">
                          <div className="sm:col-span-4 pt-1">
                            <div className="text-xs text-slate-600 leading-snug">
                              Short description about you
                            </div>
                            <div className="text-[10px] text-slate-400">optional</div>
                          </div>
                          <div className="sm:col-span-8">
                            <textarea
                              rows={4}
                              value={userProfile.bio}
                              onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                              className="w-full border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:border-[#8d2458]"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-12 pt-2">
                          <div className="sm:col-span-4" />
                          <div className="sm:col-span-8">
                            <button
                              type="submit"
                              className="w-48 bg-[#8d2458] hover:bg-[#731c47] text-white text-xs font-semibold py-2.5 rounded-md shadow-xs transition cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </form>

                      <div className="flex flex-col items-center space-y-3 shrink-0">
                        <img
                          src={userProfile.avatar}
                          alt={userProfile.name}
                          className="w-20 h-20 rounded-full object-cover border border-slate-200"
                        />
                        <label className="text-xs font-medium text-slate-600 hover:text-[#8d2458] cursor-pointer">
                          Change picture
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () =>
                                  setUserProfile({ ...userProfile, avatar: reader.result });
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={handleLogoutUser}
                          className="flex items-center gap-1.5 border border-slate-200 rounded-md px-3.5 py-2 text-xs text-slate-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 cursor-pointer"
                        >
                          <User className="w-3.5 h-3.5" />
                          <span>Delete Account</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {accountTab !== 'edit-profile' && accountTab !== 'my-ads' && (
                  <div className="bg-white rounded-xl border border-slate-200/80 p-8 min-h-[600px] flex flex-col items-center justify-center text-center">
                    <div className="w-14 h-14 rounded-full bg-[#8d2458]/10 text-[#8d2458] flex items-center justify-center mb-3">
                      <Gem className="w-7 h-7" />
                    </div>
                    <h2 className="text-lg font-bold text-slate-800 capitalize">
                      {accountTab.replace('-', ' ')}
                    </h2>
                    <p className="text-xs text-slate-500 max-w-sm mt-1 mb-5">
                      {accountTab === 'wallet'
                        ? 'Your current Qatar Service Wallet balance is 0.00 QAR.'
                        : accountTab === 'notifications'
                        ? 'You have 2 system notifications: Welcome to Qatar Service & Your ad is active.'
                        : 'Manage your packages, promotions, and account settings here.'}
                    </p>
                    <button
                      onClick={() => setView('promote-ad')}
                      className="bg-[#8d2458] text-white text-xs font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
                    >
                      Explore Paid Packages &amp; Promotions
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="bg-white border-t border-slate-200 mt-10 py-8">
            <div className="max-w-5xl mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="flex items-end gap-3">
                <div className="w-28 h-44 rounded-t-2xl border-4 border-slate-800 bg-slate-50 p-2 shadow-md">
                  <div className="w-full h-12 bg-[#8d2458] rounded-md mb-2" />
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="h-10 bg-slate-200 rounded" />
                    <div className="h-10 bg-slate-200 rounded" />
                    <div className="h-10 bg-slate-200 rounded" />
                    <div className="h-10 bg-slate-200 rounded" />
                  </div>
                </div>
                <div className="w-24 h-36 rounded-t-2xl border-4 border-slate-700 bg-slate-50 p-2 shadow-md hidden sm:block">
                  <div className="w-full h-8 bg-[#8d2458]/80 rounded mb-2" />
                  <div className="space-y-1.5">
                    <div className="h-6 bg-slate-200 rounded" />
                    <div className="h-6 bg-slate-200 rounded" />
                  </div>
                </div>
              </div>

              <div className="text-center md:text-left space-y-3">
                <div className="text-sm font-bold text-slate-800">Download Qatar Service App Now</div>
                <div className="flex flex-wrap justify-center md:justify-start gap-2.5">
                  <span className="bg-black text-white text-[11px] font-semibold px-3.5 py-2 rounded-lg">
                    App Store
                  </span>
                  <span className="bg-black text-white text-[11px] font-semibold px-3.5 py-2 rounded-lg">
                    Google Play
                  </span>
                  <span className="bg-black text-white text-[11px] font-semibold px-3.5 py-2 rounded-lg">
                    AppGallery
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* EDIT AD MODAL */}
      {editingAdModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-bold text-base text-slate-900">Edit Ad</h3>
              <button onClick={() => setEditingAdModal(null)} className="text-slate-400 hover:text-slate-700">✕</button>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Ad Title</label>
              <input
                type="text"
                value={editingAdModal.title}
                onChange={(e) => setEditingAdModal({ ...editingAdModal, title: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Price (QAR)</label>
              <input
                type="number"
                value={editingAdModal.price}
                onChange={(e) => setEditingAdModal({ ...editingAdModal, price: Number(e.target.value) })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Description</label>
              <textarea
                rows={3}
                value={editingAdModal.description}
                onChange={(e) => setEditingAdModal({ ...editingAdModal, description: e.target.value })}
                className="w-full border border-slate-300 rounded-lg px-3 py-2 text-xs"
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setEditingAdModal(null)}
                className="w-1/2 border border-slate-300 py-2 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setAds(ads.map((a) => (a.id === editingAdModal.id ? editingAdModal : a)));
                  setEditingAdModal(null);
                  triggerToast('Ad updated successfully!');
                }}
                className="w-1/2 bg-[#8d2458] text-white py-2 rounded-lg text-xs font-semibold cursor-pointer"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW: CATEGORY BROWSE PAGE */}
      {view === 'category-browse' && (
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-5">
            <button onClick={() => setView('home')} className="hover:text-[#8d2458] font-semibold cursor-pointer">
              Home
            </button>
            <span>&gt;</span>
            <span className="font-bold text-slate-800">{activeBrowseCategory}</span>
            {activeBrowseSubcategory !== 'ALL' && (
              <>
                <span>&gt;</span>
                <span className="text-[#8d2458] font-semibold">{activeBrowseSubcategory}</span>
              </>
            )}
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <h1 className="text-xl font-extrabold text-slate-900">
                {activeBrowseCategory === 'ALL' ? 'All Ads in Qatar' : activeBrowseCategory}
              </h1>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">Location:</span>
                <select
                  value={cityFilter}
                  onChange={(e) => setCityFilter(e.target.value)}
                  className="border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold bg-slate-50"
                >
                  {CITIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2">
              <button
                onClick={() => { setActiveBrowseCategory('ALL'); setActiveBrowseSubcategory('ALL'); }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                  activeBrowseCategory === 'ALL' ? 'bg-[#8d2458] text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                All Categories
              </button>
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => { setActiveBrowseCategory(c.name); setActiveBrowseSubcategory('ALL'); }}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0 cursor-pointer ${
                    activeBrowseCategory === c.name ? 'bg-[#8d2458] text-white' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {activeBrowseCategory !== 'ALL' && (
              <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-slate-100">
                <button
                  onClick={() => setActiveBrowseSubcategory('ALL')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    activeBrowseSubcategory === 'ALL'
                      ? 'bg-slate-800 text-white'
                      : 'bg-slate-50 border border-slate-200 text-slate-600'
                  }`}
                >
                  All Subcategories
                </button>
                {(CATEGORIES.find((c) => c.name === activeBrowseCategory)?.subcategories || []).map((sub) => (
                  <button
                    key={sub.name}
                    onClick={() => setActiveBrowseSubcategory(sub.name)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                      activeBrowseSubcategory === sub.name
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {(() => {
            const posts = getFilteredAds(activeBrowseCategory, activeBrowseSubcategory);
            return posts.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
                <p className="text-slate-500 text-sm mb-4">No ads found in this filter yet.</p>
                <button
                  onClick={handleStartAddAdvertise}
                  className="bg-[#8d2458] text-white text-xs font-bold px-5 py-2.5 rounded-lg cursor-pointer"
                >
                  + Be the first to post here
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {posts.map((ad) => (
                  <div
                    key={ad.id}
                    onClick={() => setSelectedAdDetail(ad)}
                    className={`bg-white rounded-xl overflow-hidden border cursor-pointer hover:shadow-md transition ${
                      ad.promotion === 'VIP'
                        ? 'border-2 border-amber-400'
                        : ad.promotion === 'Gold'
                        ? 'border-2 border-yellow-400'
                        : 'border-slate-200'
                    }`}
                  >
                    <div className="relative h-48">
                      <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                      {ad.promotion !== 'Normal' && (
                        <span className="absolute top-2.5 left-2.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                          {ad.promotion}
                        </span>
                      )}
                      <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                        {ad.city}
                      </span>
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="text-[11px] font-bold text-[#8d2458]">{ad.subcategory}</div>
                      <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{ad.title}</h3>
                      <p className="text-xs text-slate-500 line-clamp-2">{ad.description}</p>
                      <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-base font-extrabold text-[#8d2458]">{ad.price} QAR</span>
                        <span className="text-[11px] text-slate-500">By {ad.ownerName}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      )}

      {/* AD DETAIL POPUP MODAL */}
      {selectedAdDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl">
            <div className="relative h-64">
              <img src={selectedAdDetail.image} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedAdDetail(null)}
                className="absolute top-3 right-3 bg-black/70 text-white w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#8d2458] uppercase">
                  {selectedAdDetail.category} • {selectedAdDetail.subcategory}
                </span>
                <span className="text-xs bg-slate-100 px-2.5 py-1 rounded font-semibold">
                  {selectedAdDetail.city}
                </span>
              </div>
              <h2 className="text-xl font-bold text-slate-900">{selectedAdDetail.title}</h2>
              <div className="text-2xl font-extrabold text-[#8d2458]">{selectedAdDetail.price} QAR</div>
              <p className="text-sm text-slate-600 leading-relaxed">{selectedAdDetail.description}</p>
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-400">Posted by</div>
                  <div className="text-sm font-bold text-slate-800">{selectedAdDetail.ownerName}</div>
                </div>
                <a
                  href={`tel:${selectedAdDetail.ownerPhone}`}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {selectedAdDetail.ownerPhone}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* VIEW: OTP MOBILE LOGIN / REGISTER (PERSISTENT BY PHONE)               */}
      {/* ===================================================================== */}
      {view === 'login' && (
        <div className="max-w-md mx-auto my-14 bg-white p-8 rounded-2xl shadow-lg border border-slate-100 text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#8d2458] text-white flex items-center justify-center mx-auto mb-3 shadow-md">
            <RefreshCw className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-[#8d2458]">Qatar Service</h2>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            The biggest market to buy and sell in Qatar
          </p>

          {loginStep === 1 ? (
            <form onSubmit={handleSendOtpSubmit} className="space-y-5 text-left">
              <div className="text-center">
                <h3 className="text-xl font-bold text-slate-800">Log In / Register</h3>
                <p className="text-xs text-slate-500 mt-1">
                  Enter your mobile number. Registered numbers log in directly without re-registering.
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Mobile Number *</label>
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
                    onChange={(e) => {
                      const val = e.target.value.replace(/[^0-9]/g, '');
                      setPhoneInput(val);
                      setOtpError('');
                    }}
                    placeholder="Enter your mobile number"
                    className="w-full text-base focus:outline-none tracking-wider"
                  />
                </div>
                {matchedRegisteredUser && (
                  <p className="text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-1.5 mt-2 font-semibold">
                    ✓ এই নাম্বারটি আগে থেকেই রেজিস্টার্ড ({matchedRegisteredUser.name}) — OTP দিয়ে সরাসরি লগইন হবে।
                  </p>
                )}
              </div>

              {!matchedRegisteredUser && (
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                  <input
                    type="text"
                    required={!matchedRegisteredUser}
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      setOtpError('');
                    }}
                    placeholder="Enter your full name (for new registration)"
                    className="w-full border-b-2 border-slate-300 focus:border-[#8d2458] py-2 text-base focus:outline-none"
                  />
                </div>
              )}

              {otpError && <p className="text-xs text-red-600 font-semibold">{otpError}</p>}

              <button
                type="submit"
                disabled={phoneInput.length < 7 || (!matchedRegisteredUser && !nameInput.trim())}
                className="w-full bg-[#8d2458] disabled:bg-[#c792ac] text-white font-semibold py-3 rounded-lg shadow transition cursor-pointer"
              >
                {matchedRegisteredUser ? 'Send OTP & Login' : 'Register & Send OTP'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  {isReturningUser ? 'Welcome Back' : 'Verify Mobile Number'}
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Enter code sent to your phone (+974 {phoneInput})
                </p>
              </div>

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

              {otpError && <p className="text-xs text-red-600 font-semibold">{otpError}</p>}

              <button
                type="button"
                onClick={() => setOtpDigits((generatedOtp || '123456').split(''))}
                className="text-xs text-[#8d2458] underline font-semibold cursor-pointer"
              >
                Auto-fill OTP ({generatedOtp || '123456'})
              </button>

              <button
                type="submit"
                className="w-full bg-[#8d2458] hover:bg-[#731c47] text-white font-semibold py-3 rounded-lg shadow transition cursor-pointer"
              >
                {isReturningUser ? 'Verify & Login' : 'Verify & Complete Registration'}
              </button>

              <div className="text-xs text-slate-500 space-y-1">
                <button
                  type="button"
                  onClick={() => setLoginStep(1)}
                  className="underline text-slate-600 font-medium cursor-pointer mr-3"
                >
                  Change number
                </button>
                <button
                  type="button"
                  onClick={sendOtpCode}
                  className="underline text-slate-700 font-medium cursor-pointer"
                >
                  Resend OTP again
                </button>
                <p className="text-emerald-600 font-medium">
                  OTP SMS has been sent to your mobile number
                </p>
              </div>
            </form>
          )}
        </div>
      )}

      {/* ADMIN LOGIN & DASHBOARD */}
      {view === 'admin-login' && (
        <div className="max-w-md mx-auto my-14 bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-slate-900 text-white flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#e05297]" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">Admin Login</h2>
              <p className="text-xs text-slate-500">Marketplace Control &amp; Ad Approval</p>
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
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
                className="w-full border border-slate-300 rounded-lg px-3.5 py-2.5 text-sm"
              />
            </div>
            {adminError && <p className="text-xs text-red-600 font-medium">{adminError}</p>}
            <div className="bg-slate-50 p-2.5 rounded-lg text-xs text-slate-500 border">
              Demo Login: <strong>admin</strong> / <strong>admin123</strong>
            </div>
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-semibold py-3 rounded-lg cursor-pointer"
            >
              Login to Admin Panel
            </button>
          </form>
        </div>
      )}

      {view === 'admin-dashboard' && (
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Shield className="w-6 h-6 text-[#8d2458]" />
              Admin Dashboard
            </h1>
            <div className="flex gap-2">
              <button onClick={() => setView('home')} className="px-4 py-2 text-sm font-semibold bg-white border rounded-lg cursor-pointer">
                Back to Website
              </button>
              <button
                onClick={() => { setIsAdminLoggedIn(false); setView('home'); }}
                className="px-4 py-2 text-sm font-semibold bg-red-600 text-white rounded-lg cursor-pointer"
              >
                Logout Admin
              </button>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 mb-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="text"
                value={adminSearch}
                onChange={(e) => setAdminSearch(e.target.value)}
                placeholder="Search by registered name, phone or ad title..."
                className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-[#8d2458]"
              />
            </div>
            <div className="text-xs text-slate-500 font-semibold">
              Registered Users: <span className="text-[#8d2458] font-bold">{Object.keys(registeredUsers).length}</span> &bull; Pending Ads: <span className="text-amber-700 font-bold">{ads.filter((a) => a.status === 'pending').length}</span> &bull; Total Ads: <span className="text-slate-800 font-bold">{ads.length}</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-xs border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-100 text-slate-600 text-xs uppercase border-b">
                <tr>
                  <th className="py-3 px-4">Ad</th>
                  <th className="py-3 px-4">Registered By</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-4">Price</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4">Approve</th>
                  <th className="py-3 px-4">Promotion</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {ads
                  .filter((ad) => {
                    if (!adminSearch.trim()) return true;
                    const q = adminSearch.toLowerCase();
                    return (
                      (ad.ownerName || '').toLowerCase().includes(q) ||
                      (ad.ownerPhone || '').toLowerCase().includes(q) ||
                      (ad.title || '').toLowerCase().includes(q)
                    );
                  })
                  .map((ad) => {
                    const isPending = ad.status === 'pending';
                    return (
                      <tr key={ad.id} className={isPending ? 'bg-amber-50/40' : ''}>
                        <td className="py-3 px-4 font-bold">{ad.title}</td>
                        <td className="py-3 px-4 text-xs">
                          <div className="font-bold text-slate-800">{ad.ownerName || 'Unknown User'}</div>
                          <div className="text-slate-500">{ad.ownerPhone || ''}</div>
                        </td>
                        <td className="py-3 px-4 text-xs">{ad.category} &bull; {ad.subcategory}</td>
                        <td className="py-3 px-4 font-bold text-[#8d2458]">{ad.price} QAR</td>
                        <td className="py-3 px-4 text-xs">
                          <span
                            className={`px-2.5 py-1 rounded-full font-bold ${
                              isPending
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-700'
                            }`}
                          >
                            {isPending ? 'Pending' : 'Approved'}
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          {isPending ? (
                            <button
                              onClick={() => {
                                setAds(
                                  ads.map((a) =>
                                    a.id === ad.id
                                      ? { ...a, status: 'approved', approvalLabel: 'Approved' }
                                      : a
                                  )
                                );
                                triggerToast(`Ad "${ad.title}" approved! Poster now sees Approved.`);
                              }}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 rounded text-xs font-bold shadow-xs cursor-pointer"
                            >
                              Approve
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                              <Check className="w-3.5 h-3.5" /> Approved
                            </span>
                          )}
                        </td>
                        <td className="py-3 px-4">
                          <select
                            value={ad.promotion}
                            onChange={(e) =>
                              setAds(ads.map((a) => (a.id === ad.id ? { ...a, promotion: e.target.value } : a)))
                            }
                            className="border rounded px-2 py-1 text-xs font-bold"
                          >
                            <option value="Normal">Normal</option>
                            <option value="Silver">Silver</option>
                            <option value="Gold">Gold</option>
                            <option value="VIP">VIP</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <button
                            onClick={() => setAds(ads.filter((a) => a.id !== ad.id))}
                            className="bg-red-50 hover:bg-red-100 text-red-600 px-3 py-1 rounded text-xs font-bold cursor-pointer"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* POST NEW AD (STEP 1 -> STEP 2 -> STEP 3) */}
      {view === 'post-ad' && (
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div className="text-xs text-slate-500 flex items-center gap-2">
              <button onClick={() => setView('home')} className="hover:underline">Home</button>
              <span>&gt;</span>
              <span className="text-[#8d2458] font-semibold">Post a new ad</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className={`px-3 py-1 rounded-full ${postStep >= 1 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 1</span>
              <span>—</span>
              <span className={`px-3 py-1 rounded-full ${postStep >= 2 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 2</span>
              <span>—</span>
              <span className={`px-3 py-1 rounded-full ${postStep >= 3 ? 'bg-[#8d2458] text-white' : 'bg-slate-200'}`}>Step 3</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xs border border-slate-200 p-6 sm:p-8">
            {postStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Step 1</h2>
                <label className="block text-sm font-semibold text-slate-700 mb-3">
                  Please choose the advert language:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                  {[
                    { id: 'Both', title: 'Both', desc: 'Your advert will appear for all people (Arabic & English).' },
                    { id: 'English', title: 'English', desc: 'Your advert will appear only for English language users.' },
                    { id: 'Arabic', title: 'Arabic', desc: 'Your advert will appear only for Arabic language users.' }
                  ].map((opt) => (
                    <div
                      key={opt.id}
                      onClick={() => setNewAdData({ ...newAdData, adLang: opt.id })}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition ${
                        newAdData.adLang === opt.id ? 'border-[#8d2458] bg-[#8d2458]/5' : 'border-slate-200'
                      }`}
                    >
                      <div className="font-bold text-slate-800 mb-1">{opt.title}</div>
                      <p className="text-xs text-slate-500">{opt.desc}</p>
                    </div>
                  ))}
                </div>

                <label className="block text-sm font-semibold text-slate-700 mb-3">Choose category</label>
                <input
                  type="text"
                  value={catSearch}
                  onChange={(e) => setCatSearch(e.target.value)}
                  placeholder="Search category..."
                  className="w-full max-w-sm bg-slate-50 border border-slate-200 rounded-lg px-4 py-2 text-sm mb-4"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 max-h-72 overflow-y-auto">
                  {CATEGORIES.flatMap((cat) =>
                    cat.subcategories.map((sub) => ({ main: cat.name, sub: sub.name, img: sub.image }))
                  )
                    .filter((item) => item.sub.toLowerCase().includes(catSearch.toLowerCase()))
                    .map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setNewAdData({ ...newAdData, category: item.main, subcategory: item.sub })}
                        className={`flex items-center gap-3 p-2.5 rounded-lg border text-left text-xs font-semibold cursor-pointer ${
                          newAdData.subcategory === item.sub
                            ? 'border-[#8d2458] bg-[#8d2458] text-white'
                            : 'border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        <img src={item.img} alt="" className="w-8 h-8 rounded object-cover shrink-0" />
                        <span className="truncate">{item.sub}</span>
                      </button>
                    ))}
                </div>

                <div className="mt-8 flex justify-end">
                  <button
                    type="button"
                    disabled={!newAdData.subcategory}
                    onClick={() => setPostStep(2)}
                    className="bg-[#8d2458] disabled:bg-[#c792ac] text-white font-semibold px-10 py-3 rounded-lg cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {postStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-slate-800">Step 2</h2>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Ad type</label>
                  <div className="grid grid-cols-2 gap-3">
                    {['Display', 'Required'].map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setNewAdData({ ...newAdData, adType: type })}
                        className={`py-3 px-4 rounded-lg border text-sm font-semibold flex items-center justify-between cursor-pointer ${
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

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">City</label>
                  <select
                    value={newAdData.city}
                    onChange={(e) => setNewAdData({ ...newAdData, city: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-3 text-sm bg-white"
                  >
                    {CITIES.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setPostStep(1)}
                    className="w-1/2 bg-slate-200 text-slate-800 font-semibold py-3 rounded-lg cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    onClick={() => setPostStep(3)}
                    className="w-1/2 bg-[#8d2458] text-white font-semibold py-3 rounded-lg cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}

            {postStep === 3 && (
              <form onSubmit={handleFinishStep3} className="space-y-5">
                <h2 className="text-2xl font-bold text-slate-800">Step 3 — Ad Details &amp; Photos</h2>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Ad Title (English) *</label>
                  <input
                    type="text"
                    required
                    value={newAdData.title}
                    onChange={(e) => setNewAdData({ ...newAdData, title: e.target.value })}
                    placeholder="e.g. Professional Building & Tile Fixing Service"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Price (QAR) *</label>
                  <input
                    type="number"
                    required
                    value={newAdData.price}
                    onChange={(e) => setNewAdData({ ...newAdData, price: e.target.value })}
                    placeholder="250"
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Description *</label>
                  <textarea
                    rows={3}
                    required
                    value={newAdData.description}
                    onChange={(e) => setNewAdData({ ...newAdData, description: e.target.value })}
                    className="w-full border border-slate-300 rounded-lg px-4 py-2.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Upload Photos</label>
                  <div className="flex items-center gap-4">
                    <label className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-[#8d2458]/50 rounded-xl text-sm font-semibold text-[#8d2458] cursor-pointer">
                      <Upload className="w-4 h-4" />
                      <span>Choose Image</span>
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                    {newAdData.image && (
                      <img src={newAdData.image} alt="" className="w-16 h-16 rounded-lg object-cover border" />
                    )}
                  </div>
                </div>

                <div className="pt-4 flex gap-4">
                  <button
                    type="button"
                    onClick={() => setPostStep(2)}
                    className="w-1/3 bg-slate-200 text-slate-800 font-semibold py-3 rounded-lg cursor-pointer"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-[#8d2458] text-white font-semibold py-3 rounded-lg cursor-pointer"
                  >
                    Publish &amp; Promote Ad &rarr;
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* PROMOTE YOUR ADS & PAYMENT */}
      {view === 'promote-ad' && (
        <div className="max-w-3xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setView('account')}
              className="flex items-center gap-1.5 text-lg font-bold text-slate-800 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Promote your ads</span>
            </button>
            <button
              onClick={() => { triggerToast('Ad published as Normal listing!'); setView('account'); }}
              className="text-xs font-semibold text-slate-500 underline cursor-pointer"
            >
              Skip promotion
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-bold text-slate-800">Choose type of promoted ad</h3>
            <div className="space-y-3">
              {PROMO_PLANS.map((plan) => (
                <div
                  key={plan.id}
                  onClick={() => setSelectedPromoType(plan.id)}
                  className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer ${
                    selectedPromoType === plan.id ? 'border-[#8d2458] bg-[#8d2458]/[0.03]' : 'border-slate-100'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${plan.color} text-white flex items-center justify-center shrink-0`}>
                    <Award className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold text-slate-900">{plan.name}</div>
                    <p className="text-xs text-slate-500 mt-0.5">{plan.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t">
              {[15, 30].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setPromoDays(d)}
                  className={`p-4 rounded-xl border-2 text-center cursor-pointer ${
                    promoDays === d ? 'border-[#8d2458] bg-[#8d2458]/5 font-bold' : 'border-slate-200'
                  }`}
                >
                  {d} days ({(d === 15 ? activePlanObj.rate15 : activePlanObj.rate30).toFixed(2)} QAR/day)
                </button>
              ))}
            </div>

            <div className="flex justify-between items-center pt-4 border-t">
              <span className="font-bold">Total price</span>
              <span className="text-xl font-extrabold text-[#8d2458]">{totalPromoPrice} QAR</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button onClick={() => setView('account')} className="py-3 rounded-lg border font-semibold cursor-pointer">
                Go back
              </button>
              <button
                onClick={() => setShowPaymentModal(true)}
                className="py-3 rounded-lg bg-[#8d2458] text-white font-bold cursor-pointer"
              >
                Buy now
              </button>
            </div>
          </div>
        </div>
      )}

      {showPaymentModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b">
              <h3 className="font-bold text-lg">Complete Payment</h3>
              <button onClick={() => setShowPaymentModal(false)}>✕</button>
            </div>
            <div className="my-4 bg-slate-50 p-4 rounded-xl flex justify-between items-center">
              <span className="font-bold text-sm">{selectedPromoType} ({promoDays} Days)</span>
              <span className="text-xl font-extrabold text-[#8d2458]">{totalPromoPrice} QAR</span>
            </div>
            <button
              onClick={handleConfirmPayment}
              disabled={isProcessingPayment}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl cursor-pointer"
            >
              {isProcessingPayment ? 'Processing...' : `Pay ${totalPromoPrice} QAR & Run Ad Now`}
            </button>
          </div>
        </div>
      )}

      {/* MAIN HOMEPAGE */}
      {view === 'home' && (
        <main className="max-w-7xl mx-auto px-4 py-6 space-y-10">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#231f20] via-[#3c2432] to-[#8d2458] text-white p-6 sm:p-9 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <span className="inline-block bg-amber-400 text-slate-950 text-[11px] font-extrabold px-3 py-0.5 rounded-full">
                ALL QATAR MARKETPLACE
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                {uiLang === 'AR'
                  ? 'دع التنظيف والصيانة علينا واستمتع بالراحة'
                  : 'Buy, Sell & Find Services Across All Qatar'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-200">
                Click any category below to browse people&apos;s posts or post your own ad in seconds.
              </p>
            </div>
            <button
              onClick={handleStartAddAdvertise}
              className="bg-white text-[#8d2458] hover:bg-slate-100 font-extrabold px-6 py-3 rounded-xl shadow shrink-0 cursor-pointer"
            >
              + Add advertise
            </button>
          </div>

          <section>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-extrabold text-slate-900">Qatar Live Auction</h2>
                <p className="text-xs text-slate-500">Bid now &amp; win the auction</p>
              </div>
              <button
                onClick={() => openCategoryPage('VEHICLES', 'ALL')}
                className="bg-[#8d2458] text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg cursor-pointer"
              >
                see more lots
              </button>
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
                        className="text-xs font-bold bg-[#8d2458]/10 text-[#8d2458] hover:bg-[#8d2458] hover:text-white px-3 py-1 rounded-lg transition cursor-pointer"
                      >
                        +500 Bid
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-10">
            {CATEGORIES.map((cat) => (
              <div key={cat.id} className="space-y-3">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => openCategoryPage(cat.name, 'ALL')}
                    className="text-lg font-extrabold text-slate-800 hover:text-[#8d2458] tracking-wide cursor-pointer"
                  >
                    {uiLang === 'AR' ? cat.nameAr : cat.name}
                  </button>
                  <span className="text-xs text-slate-400 font-medium">{cat.count}</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {cat.subcategories.map((sub) => (
                    <div
                      key={sub.name}
                      onClick={() => openCategoryPage(cat.name, sub.name)}
                      className={`${cat.color} rounded-xl p-3 flex flex-col justify-between h-28 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition border border-black/5 overflow-hidden relative group`}
                    >
                      <span className="text-xs font-bold text-slate-800 leading-snug z-10 pr-2">
                        {sub.name}
                      </span>
                      <div className="flex items-end justify-between mt-2">
                        <span className="text-[10px] font-bold text-[#8d2458] opacity-80 group-hover:opacity-100">
                          Browse &rarr;
                        </span>
                        <img
                          src={sub.image}
                          alt={sub.name}
                          className="w-14 h-12 rounded-lg object-cover shadow-xs group-hover:scale-105 transition"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section className="pt-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-extrabold text-slate-900">Featured &amp; Latest Ads ({cityFilter})</h2>
              <button
                onClick={() => openCategoryPage('ALL', 'ALL')}
                className="text-xs font-bold text-[#8d2458] hover:underline cursor-pointer"
              >
                View all posts &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {getFilteredAds('ALL', 'ALL').slice(0, 6).map((ad) => (
                <div
                  key={ad.id}
                  onClick={() => setSelectedAdDetail(ad)}
                  className={`bg-white rounded-xl overflow-hidden border cursor-pointer hover:shadow-md transition ${
                    ad.promotion === 'VIP'
                      ? 'border-2 border-amber-400'
                      : ad.promotion === 'Gold'
                      ? 'border-2 border-yellow-400'
                      : 'border-slate-200'
                  }`}
                >
                  <div className="relative h-44">
                    <img src={ad.image} alt={ad.title} className="w-full h-full object-cover" />
                    {ad.promotion !== 'Normal' && (
                      <span className="absolute top-2.5 left-2.5 bg-amber-400 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full">
                        {ad.promotion}
                      </span>
                    )}
                    <span className="absolute bottom-2 right-2 bg-black/70 text-white text-[10px] px-2 py-0.5 rounded">
                      {ad.city}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5">
                    <div className="text-[11px] font-bold text-[#8d2458]">{ad.subcategory}</div>
                    <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{ad.title}</h3>
                    <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-base font-extrabold text-[#8d2458]">{ad.price} QAR</span>
                      <span className="text-[11px] text-slate-500">{ad.ownerName}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {/* FOOTER */}
      <footer className="bg-[#333333] text-slate-300 py-10">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div>Copyright 2010–2026 QatarService. All rights reserved.</div>
          <div className="flex gap-4">
            <button onClick={() => setView('home')} className="hover:text-white cursor-pointer">Home</button>
            <button onClick={() => openCategoryPage('ALL', 'ALL')} className="hover:text-white cursor-pointer">All Qatar Ads</button>
            <button onClick={() => setView('admin-login')} className="text-amber-400 font-bold cursor-pointer">Admin Login</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
