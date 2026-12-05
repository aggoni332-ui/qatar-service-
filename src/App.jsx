import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Phone,
  MessageCircle,
  ShieldCheck,
  PlusCircle,
  Globe,
  MapPin,
  Star,
  Lock,
  LogOut,
  CheckCircle2,
  Trash2,
  X,
  SlidersHorizontal,
  UserPlus,
  UserCheck,
  Sun,
  Moon,
  Home,
  LayoutGrid,
  User,
  Building2,
  Car,
  Wrench,
  ShoppingBag,
  Briefcase,
  Smartphone,
  Activity,
  Plane,
  Hash,
  Bird,
  Sparkles,
  ChevronRight
} from 'lucide-react';

const ADMIN_EMAIL = 'aggoni332@gmail.com';
const ADMIN_PASSCODE = 'AGgoni332';

const MARKET_SECTIONS = [
  {
    id: 'real-estate',
    titleEn: 'REAL ESTATE',
    titleAr: 'العقارات',
    baseCount: 36170,
    icon: Building2,
    cards: [
      {
        id: 'Residential for Sale',
        en: 'Residential Properties for Sale',
        ar: 'عقارات سكنية للبيع',
        badge: '',
        lightBg: 'bg-orange-100/90 text-slate-900 border-orange-200/80',
        darkBg: 'bg-orange-950/45 text-orange-100 border-orange-800/40',
        img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Lands',
        en: 'Lands',
        ar: 'أراضي',
        badge: '',
        lightBg: 'bg-lime-100/90 text-slate-900 border-lime-200/80',
        darkBg: 'bg-lime-950/45 text-lime-100 border-lime-800/40',
        img: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Furniture',
        en: 'Furniture',
        ar: 'أثاث',
        badge: '',
        lightBg: 'bg-pink-100/90 text-slate-900 border-pink-200/80',
        darkBg: 'bg-pink-950/45 text-pink-100 border-pink-800/40',
        img: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Residential for Rent',
        en: 'Residential Properties for Rent',
        ar: 'عقارات سكنية للإيجار',
        badge: '',
        lightBg: 'bg-sky-100/90 text-slate-900 border-sky-200/80',
        darkBg: 'bg-sky-950/45 text-sky-100 border-sky-800/40',
        img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Commercial for Sale',
        en: 'Commercial Properties for Sale',
        ar: 'عقارات تجارية للبيع',
        badge: 'NEW',
        lightBg: 'bg-amber-100/90 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/45 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Commercial for Rent',
        en: 'Commercial Properties for Rent',
        ar: 'عقارات تجارية للإيجار',
        badge: 'NEW',
        lightBg: 'bg-slate-100 text-slate-900 border-slate-200',
        darkBg: 'bg-slate-800/70 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'vehicles',
    titleEn: 'VEHICLES',
    titleAr: 'المركبات',
    baseCount: 53268,
    icon: Car,
    cards: [
      {
        id: 'Cars',
        en: 'Cars',
        ar: 'سيارات',
        badge: '',
        lightBg: 'bg-slate-100 text-slate-900 border-slate-200',
        darkBg: 'bg-slate-800/70 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Car Services',
        en: 'Car Services',
        ar: 'خدمات السيارات',
        badge: 'NEW',
        lightBg: 'bg-stone-100 text-slate-900 border-stone-200',
        darkBg: 'bg-stone-800/70 text-stone-100 border-stone-700',
        img: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Spare Parts',
        en: 'Spare Parts',
        ar: 'قطع غيار',
        badge: '',
        lightBg: 'bg-emerald-50 text-slate-900 border-emerald-200/80',
        darkBg: 'bg-emerald-950/40 text-emerald-100 border-emerald-800/40',
        img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Car Plates',
        en: 'Car Plates',
        ar: 'لوحات السيارات',
        badge: '',
        lightBg: 'bg-blue-50 text-slate-900 border-blue-200/80',
        darkBg: 'bg-blue-950/40 text-blue-100 border-blue-800/40',
        img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Car Rentals',
        en: 'Car Rentals',
        ar: 'تأجير سيارات',
        badge: '',
        lightBg: 'bg-sky-50 text-slate-900 border-sky-200/80',
        darkBg: 'bg-sky-950/40 text-sky-100 border-sky-800/40',
        img: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Motorcycles',
        en: 'Motorcycles',
        ar: 'دراجات نارية',
        badge: '',
        lightBg: 'bg-orange-50 text-slate-900 border-orange-200/80',
        darkBg: 'bg-orange-950/40 text-orange-100 border-orange-800/40',
        img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Heavy Equipment',
        en: 'Heavy Equipment',
        ar: 'معدات ثقيلة',
        badge: '',
        lightBg: 'bg-yellow-100/80 text-slate-900 border-yellow-200',
        darkBg: 'bg-yellow-950/40 text-yellow-100 border-yellow-800/40',
        img: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Boats & Marine',
        en: 'Boats & Marine',
        ar: 'قوارب وبحرية',
        badge: '',
        lightBg: 'bg-cyan-50 text-slate-900 border-cyan-200/80',
        darkBg: 'bg-cyan-950/40 text-cyan-100 border-cyan-800/40',
        img: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'services',
    titleEn: 'SERVICES',
    titleAr: 'الخدمات',
    baseCount: 64755,
    icon: Wrench,
    cards: [
      {
        id: 'Construction & Tiles',
        en: 'Construction & Tiles',
        ar: 'البناء والبلاط',
        badge: '',
        lightBg: 'bg-amber-50 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'AC & Electrical',
        en: 'Air Conditioner & Electrical',
        ar: 'التكييف والكهرباء',
        badge: '',
        lightBg: 'bg-slate-100 text-slate-900 border-slate-200',
        darkBg: 'bg-slate-800/70 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Cleaning Services',
        en: 'Cleaning Services',
        ar: 'خدمات التنظيف',
        badge: '',
        lightBg: 'bg-emerald-100/80 text-slate-900 border-emerald-200',
        darkBg: 'bg-emerald-950/45 text-emerald-100 border-emerald-800/40',
        img: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Movers & Packing',
        en: 'Furniture Moving & Packing',
        ar: 'نقل وتغليف الأثاث',
        badge: '',
        lightBg: 'bg-rose-50 text-slate-900 border-rose-200/80',
        darkBg: 'bg-rose-950/40 text-rose-100 border-rose-800/40',
        img: 'https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Plumbing',
        en: 'Plumbing & Maintenance',
        ar: 'السباكة والصيانة',
        badge: '',
        lightBg: 'bg-indigo-50 text-slate-900 border-indigo-200/80',
        darkBg: 'bg-indigo-950/40 text-indigo-100 border-indigo-800/40',
        img: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Pest Control',
        en: 'Pest Control',
        ar: 'مكافحة الحشرات',
        badge: '',
        lightBg: 'bg-blue-100/70 text-slate-900 border-blue-200',
        darkBg: 'bg-blue-950/40 text-blue-100 border-blue-800/40',
        img: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Decor & Interior',
        en: 'Decor & Interior Design',
        ar: 'الديكور والتصميم الداخلي',
        badge: '',
        lightBg: 'bg-teal-50 text-slate-900 border-teal-200/80',
        darkBg: 'bg-teal-950/40 text-teal-100 border-teal-800/40',
        img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Landscaping & Gardening',
        en: 'Landscaping & Gardening',
        ar: 'تنسيق الحدائق',
        badge: '',
        lightBg: 'bg-green-100/80 text-slate-900 border-green-200',
        darkBg: 'bg-green-950/45 text-green-100 border-green-800/40',
        img: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'family-needs',
    titleEn: 'FAMILY NEEDS',
    titleAr: 'مستلزمات الأسرة',
    baseCount: 18820,
    icon: ShoppingBag,
    cards: [
      {
        id: 'Men Fashion',
        en: 'Men Fashion',
        ar: 'أزياء رجالية',
        badge: '',
        lightBg: 'bg-amber-50 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Women Fashion',
        en: 'Women Fashion',
        ar: 'أزياء نسائية',
        badge: '',
        lightBg: 'bg-purple-50 text-slate-900 border-purple-200/80',
        darkBg: 'bg-purple-950/40 text-purple-100 border-purple-800/40',
        img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Kids Products',
        en: "Kid's Products",
        ar: 'مستلزمات الأطفال',
        badge: '',
        lightBg: 'bg-orange-50 text-slate-900 border-orange-200/80',
        darkBg: 'bg-orange-950/40 text-orange-100 border-orange-800/40',
        img: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Gifts & Flowers',
        en: 'Gifts & Flowers',
        ar: 'هدايا وورود',
        badge: '',
        lightBg: 'bg-sky-100/80 text-slate-900 border-sky-200',
        darkBg: 'bg-sky-950/40 text-sky-100 border-sky-800/40',
        img: 'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Food',
        en: 'Food & Catering',
        ar: 'طعام ومأكولات',
        badge: '',
        lightBg: 'bg-rose-100/80 text-slate-900 border-rose-200',
        darkBg: 'bg-rose-950/40 text-rose-100 border-rose-800/40',
        img: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'jobs',
    titleEn: 'JOBS',
    titleAr: 'الوظائف',
    baseCount: 11084,
    icon: Briefcase,
    cards: [
      {
        id: 'Job Vacancies',
        en: 'Job Vacancies',
        ar: 'وظائف شاغرة',
        badge: '',
        lightBg: 'bg-slate-200/70 text-slate-900 border-slate-300',
        darkBg: 'bg-slate-800/80 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Job Seekers',
        en: 'Job Seekers',
        ar: 'الباحثون عن عمل',
        badge: '',
        lightBg: 'bg-blue-100/80 text-slate-900 border-blue-200',
        darkBg: 'bg-blue-950/45 text-blue-100 border-blue-800/40',
        img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Freelancers',
        en: 'Freelancers',
        ar: 'مستقلون',
        badge: '',
        lightBg: 'bg-amber-50 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'electronics',
    titleEn: 'ELECTRONICS',
    titleAr: 'الإلكترونيات',
    baseCount: 29207,
    icon: Smartphone,
    cards: [
      {
        id: 'Mobiles',
        en: 'Mobiles',
        ar: 'هواتف ذكية',
        badge: '',
        lightBg: 'bg-orange-100/80 text-slate-900 border-orange-200',
        darkBg: 'bg-orange-950/40 text-orange-100 border-orange-800/40',
        img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Computers & Laptops',
        en: 'Electronics & Computers',
        ar: 'إلكترونيات وكمبيوتر',
        badge: '',
        lightBg: 'bg-stone-100 text-slate-900 border-stone-200',
        darkBg: 'bg-stone-800/70 text-stone-100 border-stone-700',
        img: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Home Appliances',
        en: 'Home Appliances',
        ar: 'أجهزة منزلية',
        badge: '',
        lightBg: 'bg-sky-100/80 text-slate-900 border-sky-200',
        darkBg: 'bg-sky-950/40 text-sky-100 border-sky-800/40',
        img: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Cameras & Video',
        en: 'Cameras & Video',
        ar: 'كاميرات وتصوير',
        badge: '',
        lightBg: 'bg-slate-100 text-slate-900 border-slate-200',
        darkBg: 'bg-slate-800/70 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Electronic Games',
        en: 'Electronic Games',
        ar: 'ألعاب إلكترونية',
        badge: '',
        lightBg: 'bg-indigo-100/70 text-slate-900 border-indigo-200',
        darkBg: 'bg-indigo-950/40 text-indigo-100 border-indigo-800/40',
        img: 'https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'sport-fitness',
    titleEn: 'SPORT & FITNESS',
    titleAr: 'الرياضة واللياقة',
    baseCount: 10329,
    icon: Activity,
    cards: [
      {
        id: 'Health',
        en: 'Health & Wellness',
        ar: 'الصحة والعافية',
        badge: '',
        lightBg: 'bg-rose-100/80 text-slate-900 border-rose-200',
        darkBg: 'bg-rose-950/40 text-rose-100 border-rose-800/40',
        img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Sports & Fitness',
        en: 'Sports & Fitness',
        ar: 'رياضة ولياقة بدنية',
        badge: '',
        lightBg: 'bg-amber-100/75 text-slate-900 border-amber-200',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Scooter & Bicycle',
        en: 'Scooter & Bicycle',
        ar: 'سكوتر ودراجات',
        badge: '',
        lightBg: 'bg-lime-50 text-slate-900 border-lime-200/80',
        darkBg: 'bg-lime-950/40 text-lime-100 border-lime-800/40',
        img: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'travel-trips',
    titleEn: 'TRAVEL & TRIPS',
    titleAr: 'السفر والرحلات',
    baseCount: 16623,
    icon: Plane,
    cards: [
      {
        id: 'Tourism',
        en: 'Tourism & Tickets',
        ar: 'سياحة وسفر',
        badge: '',
        lightBg: 'bg-sky-100/80 text-slate-900 border-sky-200',
        darkBg: 'bg-sky-950/40 text-sky-100 border-sky-800/40',
        img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Trips & Camping',
        en: 'Trips & Desert Camping',
        ar: 'رحلات وتخييم',
        badge: '',
        lightBg: 'bg-rose-50 text-slate-900 border-rose-200/80',
        darkBg: 'bg-rose-950/40 text-rose-100 border-rose-800/40',
        img: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'mobile-numbers',
    titleEn: 'MOBILE NUMBERS',
    titleAr: 'أرقام الجوال',
    baseCount: 2080,
    icon: Hash,
    cards: [
      {
        id: 'Mobile Numbers',
        en: 'Mobile Numbers',
        ar: 'أرقام مميزة',
        badge: '',
        lightBg: 'bg-slate-100 text-slate-900 border-slate-200',
        darkBg: 'bg-slate-800/70 text-slate-100 border-slate-700',
        img: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'VIP Numbers',
        en: 'Special & VIP Lines',
        ar: 'خطوط خاصة ومميزة',
        badge: 'NEW',
        lightBg: 'bg-amber-50 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'animals-birds',
    titleEn: 'ANIMALS & BIRDS',
    titleAr: 'الحيوانات والطيور',
    baseCount: 8816,
    icon: Bird,
    cards: [
      {
        id: 'Birds',
        en: 'Birds',
        ar: 'طيور',
        badge: '',
        lightBg: 'bg-blue-100/80 text-slate-900 border-blue-200',
        darkBg: 'bg-blue-950/40 text-blue-100 border-blue-800/40',
        img: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Other Animals',
        en: 'Pets & Other Animals',
        ar: 'حيوانات أليفة',
        badge: '',
        lightBg: 'bg-orange-50 text-slate-900 border-orange-200/80',
        darkBg: 'bg-orange-950/40 text-orange-100 border-orange-800/40',
        img: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Livestock',
        en: 'Horses, Sheep & Camels',
        ar: 'خيل وأغنام وإبل',
        badge: '',
        lightBg: 'bg-emerald-50 text-slate-900 border-emerald-200/80',
        darkBg: 'bg-emerald-950/40 text-emerald-100 border-emerald-800/40',
        img: 'https://images.unsplash.com/photo-1553284965-8300e54eed2a?auto=format&fit=crop&w=300&q=60'
      }
    ]
  },
  {
    id: 'others',
    titleEn: 'OTHERS',
    titleAr: 'أخرى',
    baseCount: 5110,
    icon: Sparkles,
    cards: [
      {
        id: 'Antiques & Collectibles',
        en: 'Antiques & Collectibles',
        ar: 'تحف ومقتنيات',
        badge: '',
        lightBg: 'bg-cyan-50 text-slate-900 border-cyan-200/80',
        darkBg: 'bg-cyan-950/40 text-cyan-100 border-cyan-800/40',
        img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=300&q=60'
      },
      {
        id: 'Business & General',
        en: 'Business & General Ads',
        ar: 'أعمال وإعلانات عامة',
        badge: '',
        lightBg: 'bg-amber-50 text-slate-900 border-amber-200/80',
        darkBg: 'bg-amber-950/40 text-amber-100 border-amber-800/40',
        img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=300&q=60'
      }
    ]
  }
];

const ALL_SUBCATEGORIES = MARKET_SECTIONS.flatMap((sec) => sec.cards);

const LOCATIONS = [
  { id: 'All Qatar', en: 'All Qatar', ar: 'جميع مناطق قطر' },
  { id: 'Doha', en: 'Doha', ar: 'الدوحة' },
  { id: 'Al Rayyan', en: 'Al Rayyan', ar: 'الريان' },
  { id: 'Al Wakrah', en: 'Al Wakrah', ar: 'الوكرة' },
  { id: 'Lusail', en: 'Lusail', ar: 'لوسيل' },
  { id: 'Al Khor', en: 'Al Khor', ar: 'الخور' },
  { id: 'Umm Salal', en: 'Umm Salal', ar: 'أم صلال' }
];

const INITIAL_SERVICES = [
  {
    id: 'srv-1',
    titleEn: 'Ceramic Tiles & Interlock Installation',
    titleAr: 'تركيب بلاط السيراميك والإنترلوك',
    category: 'Construction & Tiles',
    location: 'Doha',
    priceEn: 'From 120 QAR',
    priceAr: 'يبدأ من 120 ر.ق',
    providerEn: 'Al Noor Tiles & Interlock',
    providerAr: 'النور للبلاط والإنترلوك',
    phone: '+97455001122',
    whatsapp: '97455001122',
    rating: 4.9,
    verified: true,
    status: 'approved',
    image:
      'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=70',
    descriptionEn:
      'Floor tiles, wall tiles, and outdoor interlock paving across Doha and nearby areas.',
    descriptionAr:
      'تركيب بلاط الأرضيات والجدران والإنترلوك الخارجي في الدوحة والمناطق المجاورة.'
  },
  {
    id: 'srv-2',
    titleEn: 'Split & Central AC Servicing',
    titleAr: 'صيانة وتنظيف المكيفات',
    category: 'AC & Electrical',
    location: 'Al Rayyan',
    priceEn: 'From 80 QAR',
    priceAr: 'يبدأ من 80 ر.ق',
    providerEn: 'Gulf Cool Technical',
    providerAr: 'الخليج للتبريد والصيانة',
    phone: '+97455003344',
    whatsapp: '97455003344',
    rating: 4.8,
    verified: true,
    status: 'approved',
    image:
      'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=70',
    descriptionEn:
      'Fast AC gas refill, deep coil cleaning, and electrical fault troubleshooting.',
    descriptionAr: 'تعبئة غاز المكيف، تنظيف شامل، وإصلاح الأعطال الكهربائية.'
  },
  {
    id: 'srv-3',
    titleEn: '2BHK Apartment & Villa Cleaning',
    titleAr: 'تنظيف شقق وفلل في قطر',
    category: 'Cleaning Services',
    location: 'Lusail',
    priceEn: 'From 150 QAR',
    priceAr: 'يبدأ من 150 ر.ق',
    providerEn: 'Pearl Shine Cleaning',
    providerAr: 'لؤلؤة للتنظيف',
    phone: '+97455005566',
    whatsapp: '97455005566',
    rating: 4.9,
    verified: true,
    status: 'approved',
    image:
      'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=70',
    descriptionEn:
      'Deep home cleaning, sofa steam wash, and move-in/move-out cleaning in Lusail & Doha.',
    descriptionAr: 'تنظيف عميق للمنازل وغسيل بالبخار في لوسيل والدوحة.'
  }
];

export default function App() {
  const [lang, setLang] = useState('en');

  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('qs_theme_mode');
      return saved === 'dark' || saved === 'light' ? saved : 'light';
    } catch {
      return 'light';
    }
  });

  const isDark = theme === 'dark';

  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem('qs_services_main_v1');
      return saved ? JSON.parse(saved) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  });

  const [users, setUsers] = useState(() => {
    try {
      const saved = localStorage.getItem('qs_users_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('qs_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [isAdmin, setIsAdmin] = useState(() => {
    return sessionStorage.getItem('qs_admin_logged_in') === 'true';
  });

  const [viewMode, setViewMode] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('All Qatar');

  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authTab, setAuthTab] = useState('signup');
  const [showPostModal, setShowPostModal] = useState(false);

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');

  const [signupName, setSignupName] = useState('');
  const [signupContact, setSignupContact] = useState('');
  const [signupPassword, setSignupPassword] = useState('');

  const [loginContact, setLoginContact] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const [newService, setNewService] = useState({
    titleEn: '',
    titleAr: '',
    category: 'Construction & Tiles',
    location: 'Doha',
    priceEn: '',
    priceAr: '',
    providerEn: '',
    providerAr: '',
    phone: '+974',
    image: '',
    descriptionEn: '',
    descriptionAr: ''
  });

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('qs_theme_mode', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('qs_services_main_v1', JSON.stringify(services));
    } catch {
      // ignore storage errors
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem('qs_users_v1', JSON.stringify(users));
    } catch {
      // ignore storage errors
    }
  }, [users]);

  useEffect(() => {
    if (currentUser && currentUser.name) {
      setNewService((prev) => ({
        ...prev,
        providerEn: prev.providerEn || currentUser.name,
        phone:
          prev.phone && prev.phone !== '+974'
            ? prev.phone
            : currentUser.contact || '+974'
      }));
    }
  }, [currentUser]);

  const approvedServices = useMemo(() => {
    return services.filter((srv) => {
      if (srv.status !== 'approved') return false;
      const matchesCat =
        selectedCategory === 'all' || srv.category === selectedCategory;
      const matchesLoc =
        selectedLocation === 'All Qatar' || srv.location === selectedLocation;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        srv.titleEn.toLowerCase().includes(q) ||
        srv.titleAr.includes(q) ||
        srv.providerEn.toLowerCase().includes(q) ||
        srv.providerAr.includes(q) ||
        srv.category.toLowerCase().includes(q) ||
        srv.location.toLowerCase().includes(q);
      return matchesCat && matchesLoc && matchesQuery;
    });
  }, [services, selectedCategory, selectedLocation, searchQuery]);

  const mySubmittedServices = useMemo(() => {
    if (!currentUser) return [];
    return services.filter((srv) => srv.submittedByUserId === currentUser.id);
  }, [services, currentUser]);

  const pendingServices = useMemo(() => {
    return services.filter((srv) => srv.status === 'pending');
  }, [services]);

  const scrollToListings = (categoryId = null) => {
    if (categoryId) {
      setSelectedCategory(categoryId);
    }
    setViewMode('home');
    setTimeout(() => {
      const el = document.getElementById('listings-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleSignUpSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const normalizedContact = signupContact.trim().toLowerCase();
    if (!signupName.trim() || !normalizedContact || signupPassword.length < 4) {
      setAuthError(
        lang === 'ar'
          ? 'يرجى إدخال الاسم ورقم الهاتف/البريد وكلمة مرور (4 أحرف على الأقل).'
          : 'Please enter your name, phone/email, and a password (at least 4 characters).'
      );
      return;
    }

    if (normalizedContact === ADMIN_EMAIL.toLowerCase()) {
      setAuthError(
        lang === 'ar'
          ? 'هذا البريد محجوز للمسؤول فقط.'
          : 'This email is reserved for the Admin only.'
      );
      return;
    }

    const exists = users.some((u) => u.contact.toLowerCase() === normalizedContact);
    if (exists) {
      setAuthError(
        lang === 'ar'
          ? 'يوجد حساب مسجل بالفعل بهذا الهاتف أو البريد. يرجى تسجيل الدخول.'
          : 'An account with this phone or email already exists. Please log in.'
      );
      return;
    }

    const createdUser = {
      id: 'usr-' + Date.now(),
      name: signupName.trim(),
      contact: signupContact.trim(),
      password: signupPassword,
      role: 'member'
    };

    setUsers((prev) => [createdUser, ...prev]);
    const sessionUser = {
      id: createdUser.id,
      name: createdUser.name,
      contact: createdUser.contact,
      role: 'member'
    };
    setCurrentUser(sessionUser);
    sessionStorage.setItem('qs_current_user', JSON.stringify(sessionUser));

    setSignupName('');
    setSignupContact('');
    setSignupPassword('');
    setAuthSuccess(
      lang === 'ar'
        ? 'تم إنشاء الحساب وتسجيل الدخول بنجاح!'
        : 'Account created and logged in successfully!'
    );

    setTimeout(() => {
      setAuthSuccess('');
      setShowAuthModal(false);
    }, 700);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const normalizedContact = loginContact.trim().toLowerCase();
    const matched = users.find(
      (u) =>
        u.contact.toLowerCase() === normalizedContact && u.password === loginPassword
    );

    if (!matched) {
      setAuthError(
        lang === 'ar'
          ? 'بيانات الدخول غير صحيحة.'
          : 'Invalid phone/email or password.'
      );
      return;
    }

    const sessionUser = {
      id: matched.id,
      name: matched.name,
      contact: matched.contact,
      role: 'member'
    };
    setCurrentUser(sessionUser);
    sessionStorage.setItem('qs_current_user', JSON.stringify(sessionUser));
    setLoginContact('');
    setLoginPassword('');
    setShowAuthModal(false);
  };

  const handleAdminLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (
      adminEmail.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase() &&
      adminPass === ADMIN_PASSCODE
    ) {
      setIsAdmin(true);
      setCurrentUser(null);
      sessionStorage.removeItem('qs_current_user');
      sessionStorage.setItem('qs_admin_logged_in', 'true');
      setShowAuthModal(false);
      setAdminEmail('');
      setAdminPass('');
      setAuthError('');
    } else {
      setAuthError(
        lang === 'ar'
          ? 'بيانات الدخول غير صحيحة. المسؤول الوحيد فقط يمكنه الدخول.'
          : 'Invalid credentials. Only the single site owner can log in as Admin.'
      );
    }
  };

  const handleLogoutAll = () => {
    setIsAdmin(false);
    setCurrentUser(null);
    sessionStorage.removeItem('qs_admin_logged_in');
    sessionStorage.removeItem('qs_current_user');
    setViewMode('home');
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    const cleanPhone = newService.phone.replace(/[^0-9]/g, '') || '97455000000';
    const matchedSub = ALL_SUBCATEGORIES.find((c) => c.id === newService.category);
    const created = {
      id: 'srv-' + Date.now(),
      ...newService,
      titleAr: newService.titleAr || newService.titleEn,
      providerAr: newService.providerAr || newService.providerEn,
      priceAr: newService.priceAr || newService.priceEn,
      descriptionAr: newService.descriptionAr || newService.descriptionEn,
      image:
        newService.image.trim() ||
        (matchedSub ? matchedSub.img : INITIAL_SERVICES[0].image),
      whatsapp: cleanPhone,
      rating: 5.0,
      verified: isAdmin,
      status: isAdmin ? 'approved' : 'pending',
      submittedByUserId: currentUser ? currentUser.id : null
    };

    setServices((prev) => [created, ...prev]);
    setShowPostModal(false);
    setNewService({
      titleEn: '',
      titleAr: '',
      category: 'Construction & Tiles',
      location: 'Doha',
      priceEn: '',
      priceAr: '',
      providerEn: currentUser ? currentUser.name : '',
      providerAr: '',
      phone:
        currentUser && currentUser.contact.startsWith('+974')
          ? currentUser.contact
          : '+974',
      image: '',
      descriptionEn: '',
      descriptionAr: ''
    });

    if (!isAdmin) {
      alert(
        lang === 'ar'
          ? 'تم إرسال الإعلان للمراجعة. سيظهر بعد موافقة المسؤول.'
          : 'Ad submitted! It will appear publicly only after Admin approval.'
      );
    }
  };

  const handleApproveService = (id) => {
    if (!isAdmin) return;
    setServices((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'approved', verified: true } : item
      )
    );
  };

  const handleDeleteService = (id) => {
    if (!isAdmin) return;
    setServices((prev) => prev.filter((item) => item.id !== id));
  };

  const pageBg = isDark ? 'bg-[#070D19] text-slate-100' : 'bg-[#F7F8FA] text-slate-900';
  const cardBg = isDark
    ? 'bg-[#0F172A] border-slate-800 text-slate-100'
    : 'bg-white border-slate-200/90 text-slate-900';
  const mutedText = isDark ? 'text-slate-400' : 'text-slate-500';
  const inputBg = isDark
    ? 'bg-[#09101E] border-slate-700 text-white placeholder-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400';

  return (
    <div className={`min-h-screen flex flex-col pb-20 md:pb-0 transition-colors ${pageBg}`}>
      {/* Top Promo Strip (Mzad style) */}
      <div className="bg-[#7A1C4B] text-white text-xs px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2 truncate">
          <span className="px-2 py-0.5 rounded bg-white/15 font-bold text-[10px]">
            QATAR
          </span>
          <span className="truncate font-medium">
            {lang === 'ar'
              ? 'سوق قطر الشامل — خدمات، عقارات، سيارات، وظائف وإلكترونيات'
              : 'Qatar Service Portal — Services, Real Estate, Vehicles, Jobs & More'}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setTheme(isDark ? 'light' : 'dark')}
          className="px-2.5 py-0.5 rounded bg-white text-[#7A1C4B] font-bold text-[11px] shrink-0"
        >
          {isDark ? 'LIGHT' : 'DARK'}
        </button>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur ${
          isDark
            ? 'bg-[#070D19]/95 border-slate-800'
            : 'bg-white/95 border-slate-200 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div
            onClick={() => setViewMode('home')}
            className="flex items-center gap-2 cursor-pointer shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-[#7A1C4B] text-white font-extrabold flex items-center justify-center text-sm shadow-sm">
              QS
            </div>
            <div>
              <div className="font-extrabold text-sm sm:text-base leading-tight">
                {lang === 'ar' ? 'قطر سيرفس' : 'Qatar Service'}
              </div>
              <div className="text-[10px] font-bold tracking-wider text-[#7A1C4B] dark:text-amber-400">
                {lang === 'ar' ? 'مزاد وخدمات قطر' : 'QATAR MARKETPLACE'}
              </div>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-5 text-sm font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('home')}
              className={viewMode === 'home' ? 'text-[#7A1C4B] dark:text-amber-400' : mutedText}
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('categories')}
              className={
                viewMode === 'categories' ? 'text-[#7A1C4B] dark:text-amber-400' : mutedText
              }
            >
              {lang === 'ar' ? 'الفئات' : 'Categories'}
            </button>
            <button
              type="button"
              onClick={() => scrollToListings()}
              className={mutedText}
            >
              {lang === 'ar' ? 'الإعلانات' : 'Listings'}
            </button>
            {isAdmin && (
              <button
                type="button"
                onClick={() => setViewMode(viewMode === 'approval' ? 'home' : 'approval')}
                className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{lang === 'ar' ? 'موافقات الأدمن' : 'Admin Approvals'}</span>
                {pendingServices.length > 0 && (
                  <span className="bg-amber-400 text-slate-950 text-xs font-extrabold px-1.5 py-0.5 rounded-full">
                    {pendingServices.length}
                  </span>
                )}
              </button>
            )}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`p-2 rounded-xl border transition ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-amber-300 hover:bg-slate-700'
                  : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
              }`}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-200'
                  : 'bg-slate-100 border-slate-200 text-slate-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5 text-[#7A1C4B] dark:text-amber-400" />
              <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            {isAdmin ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode(viewMode === 'approval' ? 'home' : 'approval')}
                  className="px-2.5 py-1.5 rounded-xl bg-emerald-600/15 text-emerald-500 border border-emerald-500/40 text-xs font-bold flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>({pendingServices.length})</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogoutAll}
                  className="p-2 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : currentUser ? (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setViewMode('my_ads')}
                  className="px-2.5 py-1.5 rounded-xl bg-sky-500/15 text-sky-500 border border-sky-500/30 text-xs font-bold flex items-center gap-1"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span className="max-w-[80px] truncate">{currentUser.name}</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogoutAll}
                  className="p-2 rounded-xl bg-rose-500/15 text-rose-400 border border-rose-500/30"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setAuthError('');
                  setAuthSuccess('');
                  setShowAuthModal(true);
                }}
                className={`px-3 py-1.5 rounded-xl border text-xs font-bold ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                    : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                }`}
              >
                {lang === 'ar' ? 'تسجيل / دخول' : 'Sign Up / Login'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setShowPostModal(true)}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#7A1C4B] hover:bg-[#62153B] text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{lang === 'ar' ? 'أضف إعلان' : 'Add Advertise'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Single Admin Approval View */}
      {isAdmin && viewMode === 'approval' ? (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-500" />
                <span>
                  {lang === 'ar'
                    ? 'لوحة تحكم المسؤول الوحيد'
                    : 'Single Admin Approval Panel'}
                </span>
              </h1>
              <p className={`text-xs mt-1 ${mutedText}`}>
                {lang === 'ar'
                  ? `الحسابات المسجلة: ${users.length} • بانتظار المراجعة: ${pendingServices.length}`
                  : `Registered accounts: ${users.length} • Pending review: ${pendingServices.length}`}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="px-4 py-2 rounded-xl bg-[#7A1C4B] text-white text-xs font-bold"
            >
              {lang === 'ar' ? 'العودة للرئيسية' : 'Back to Home'}
            </button>
          </div>

          <h2 className="text-base font-bold text-amber-500 mb-3">
            {lang === 'ar'
              ? `بانتظار الموافقة (${pendingServices.length})`
              : `Pending Approval (${pendingServices.length})`}
          </h2>

          {pendingServices.length === 0 ? (
            <div className={`border rounded-2xl p-6 text-center text-xs mb-8 ${cardBg}`}>
              {lang === 'ar'
                ? 'لا توجد إعلانات معلقة حالياً.'
                : 'No pending listings right now.'}
            </div>
          ) : (
            <div className="space-y-3 mb-10">
              {pendingServices.map((srv) => (
                <div
                  key={srv.id}
                  className={`border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${cardBg}`}
                >
                  <div>
                    <div className="text-xs font-bold text-[#7A1C4B] dark:text-amber-400">
                      {srv.category} • {srv.location} • {srv.phone}
                    </div>
                    <div className="text-base font-extrabold mt-0.5">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </div>
                    <div className={`text-xs mt-0.5 ${mutedText}`}>
                      {lang === 'ar' ? srv.providerAr : srv.providerEn} —{' '}
                      <span className="font-bold text-amber-500">
                        {lang === 'ar' ? srv.priceAr : srv.priceEn}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApproveService(srv.id)}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'موافقة' : 'Approve'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteService(srv.id)}
                      className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h2 className="text-base font-bold mb-3">
            {lang === 'ar'
              ? `الإعلانات المنشورة (${approvedServices.length})`
              : `Approved Live Listings (${approvedServices.length})`}
          </h2>
          <div className="space-y-2.5">
            {services
              .filter((s) => s.status === 'approved')
              .map((srv) => (
                <div
                  key={srv.id}
                  className={`border rounded-2xl p-3.5 flex items-center justify-between gap-3 ${cardBg}`}
                >
                  <div>
                    <div className="text-sm font-bold">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </div>
                    <div className={`text-xs ${mutedText}`}>
                      {srv.category} • {srv.location} • {srv.phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteService(srv.id)}
                    className="px-3 py-1.5 rounded-xl bg-rose-600/15 text-rose-500 hover:bg-rose-600 hover:text-white text-xs font-bold flex items-center gap-1 border border-rose-500/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
                  </button>
                </div>
              ))}
          </div>
        </main>
      ) : viewMode === 'my_ads' ? (
        <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-xl font-extrabold">
                {lang === 'ar' ? 'إعلاناتي المرسلة' : 'My Submitted Ads'}
              </h1>
              <p className={`text-xs ${mutedText}`}>
                {currentUser
                  ? `${currentUser.name} (${currentUser.contact})`
                  : lang === 'ar'
                  ? 'سجل الدخول لعرض إعلاناتك'
                  : 'Sign up or log in to track your submitted ads'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setViewMode('home')}
              className="px-4 py-2 rounded-xl bg-[#7A1C4B] text-white text-xs font-bold"
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
          </div>

          {!currentUser ? (
            <div className={`border rounded-2xl p-6 text-center space-y-3 ${cardBg}`}>
              <p className="text-sm">
                {lang === 'ar'
                  ? 'قم بإنشاء حساب أو تسجيل الدخول لمتابعة حالة إعلاناتك.'
                  : 'Sign up or log in to view the approval status of your ads.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setShowAuthModal(true);
                }}
                className="px-5 py-2.5 rounded-xl bg-[#7A1C4B] text-white text-xs font-bold"
              >
                {lang === 'ar' ? 'تسجيل / دخول' : 'Sign Up / Login'}
              </button>
            </div>
          ) : mySubmittedServices.length === 0 ? (
            <div className={`border rounded-2xl p-6 text-center text-xs ${cardBg}`}>
              {lang === 'ar'
                ? 'لم تقم بإرسال أي إعلان بعد.'
                : 'You have not submitted any ads yet.'}
            </div>
          ) : (
            <div className="space-y-3">
              {mySubmittedServices.map((srv) => (
                <div
                  key={srv.id}
                  className={`border rounded-2xl p-4 flex items-center justify-between gap-3 ${cardBg}`}
                >
                  <div>
                    <div className="text-sm font-extrabold">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </div>
                    <div className={`text-xs ${mutedText}`}>
                      {srv.category} • {srv.location}
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      srv.status === 'approved'
                        ? 'bg-emerald-500/15 text-emerald-500'
                        : 'bg-amber-500/15 text-amber-500'
                    }`}
                  >
                    {srv.status === 'approved'
                      ? lang === 'ar'
                        ? 'منشور'
                        : 'Approved'
                      : lang === 'ar'
                      ? 'قيد المراجعة'
                      : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          )}
        </main>
      ) : (
        <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4">
          {/* Search Bar (Mzad style) */}
          <div
            className={`border rounded-2xl p-2 shadow-sm flex flex-col sm:flex-row items-stretch sm:items-center gap-2 ${cardBg}`}
          >
            <div className={`flex-1 flex items-center gap-2 px-3 py-2 rounded-xl border ${inputBg}`}>
              <Search className="w-4 h-4 text-[#7A1C4B] dark:text-amber-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'ابحث في الخدمات، العقارات، السيارات، الوظائف...'
                    : 'Search services, real estate, cars, jobs, electronics...'
                }
                className="w-full bg-transparent text-sm focus:outline-none"
              />
            </div>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none ${inputBg}`}
            >
              {LOCATIONS.map((loc) => (
                <option key={loc.id} value={loc.id}>
                  {lang === 'ar' ? loc.ar : loc.en}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => scrollToListings()}
              className="px-5 py-2.5 rounded-xl bg-[#7A1C4B] hover:bg-[#62153B] text-white font-bold text-sm transition"
            >
              {lang === 'ar' ? 'بحث' : 'Search'}
            </button>
          </div>

          {/* Banner Showcase Strip */}
          <div className="mt-4 rounded-2xl overflow-hidden bg-gradient-to-r from-[#7A1C4B] via-[#9B2660] to-[#3B1026] text-white p-4 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/15 text-[11px] font-bold mb-1.5">
                {lang === 'ar' ? 'إعلان مميز • قطر' : 'FEATURED QATAR PORTAL'}
              </span>
              <h1 className="text-xl sm:text-3xl font-extrabold leading-tight">
                {lang === 'ar'
                  ? 'كل خدمات وإعلانات قطر في مكان واحد'
                  : 'All Qatar Services & Classifieds in One Place'}
              </h1>
              <p className="text-xs sm:text-sm text-white/85 mt-1">
                {lang === 'ar'
                  ? 'تواصل مباشر عبر الاتصال أو واتساب في الدوحة، الريان، لوسيل، الوكرة وجميع مناطق قطر.'
                  : 'Direct Call & WhatsApp across Doha, Al Rayyan, Lusail, Al Wakrah & all of Qatar.'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPostModal(true)}
              className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shrink-0 transition"
            >
              {lang === 'ar' ? 'أضف إعلانك الآن' : '+ Post Your Ad'}
            </button>
          </div>

          {/* Quick Location Pills */}
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {LOCATIONS.map((loc) => (
              <button
                key={loc.id}
                type="button"
                onClick={() => setSelectedLocation(loc.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap transition ${
                  selectedLocation === loc.id
                    ? 'bg-[#7A1C4B] text-white border-[#7A1C4B]'
                    : isDark
                    ? 'bg-[#0F172A] text-slate-300 border-slate-800 hover:border-slate-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
                }`}
              >
                {lang === 'ar' ? loc.ar : loc.en}
              </button>
            ))}
          </div>

          {/* Mzad Qatar Multi-Section Category Grid */}
          <div className="mt-7 space-y-8">
            {MARKET_SECTIONS.map((section) => {
              const SectionIcon = section.icon;
              return (
                <section key={section.id}>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <SectionIcon className="w-5 h-5 text-[#7A1C4B] dark:text-amber-400" />
                      <h2 className="text-sm sm:text-base font-extrabold tracking-wide uppercase">
                        {lang === 'ar' ? section.titleAr : section.titleEn}
                      </h2>
                    </div>
                    <span className={`text-xs font-semibold ${mutedText}`}>
                      {section.baseCount.toLocaleString()} {lang === 'ar' ? 'إعلان' : 'ads'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {section.cards.map((card) => {
                      const isSelected = selectedCategory === card.id;
                      const cardStyle = isDark ? card.darkBg : card.lightBg;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => scrollToListings(card.id)}
                          className={`group relative overflow-hidden rounded-2xl border p-3.5 text-start min-h-[104px] flex flex-col justify-between transition hover:-translate-y-0.5 hover:shadow-md ${cardStyle} ${
                            isSelected ? 'ring-2 ring-[#7A1C4B] dark:ring-amber-400' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2 z-10">
                            <span className="text-xs sm:text-sm font-extrabold leading-snug pr-12">
                              {lang === 'ar' ? card.ar : card.en}
                            </span>
                          </div>

                          <div className="flex items-center justify-between z-10 mt-2">
                            {card.badge ? (
                              <span className="px-2 py-0.5 rounded bg-[#7A1C4B] text-white text-[10px] font-extrabold uppercase">
                                {card.badge}
                              </span>
                            ) : (
                              <span className="text-[11px] opacity-75 font-semibold inline-flex items-center gap-0.5">
                                {lang === 'ar' ? 'تصفح' : 'Browse'}
                                <ChevronRight className="w-3 h-3" />
                              </span>
                            )}
                          </div>

                          <img
                            src={card.img}
                            alt={card.en}
                            loading="lazy"
                            className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-xl opacity-90 group-hover:scale-105 transition absolute bottom-1.5 end-1.5 shadow-sm"
                          />
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Live Approved Listings Section */}
          <section id="listings-section" className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="text-lg sm:text-xl font-extrabold flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-[#7A1C4B] dark:text-amber-400" />
                <span>
                  {lang === 'ar'
                    ? `الإعلانات المعتمدة (${approvedServices.length})`
                    : `Approved Listings (${approvedServices.length})`}
                </span>
                {selectedCategory !== 'all' && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-[#7A1C4B]/10 text-[#7A1C4B] dark:bg-amber-400/15 dark:text-amber-300 font-bold">
                    {selectedCategory}
                  </span>
                )}
              </h2>

              {(selectedCategory !== 'all' ||
                selectedLocation !== 'All Qatar' ||
                searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedLocation('All Qatar');
                    setSearchQuery('');
                  }}
                  className="text-xs font-bold text-[#7A1C4B] dark:text-amber-400 hover:underline"
                >
                  {lang === 'ar' ? 'عرض الكل' : 'Reset Filters'}
                </button>
              )}
            </div>

            {approvedServices.length === 0 ? (
              <div className={`border rounded-2xl p-8 text-center space-y-3 ${cardBg}`}>
                <p className="text-sm font-semibold">
                  {lang === 'ar'
                    ? 'لا توجد إعلانات مطابقة لهذا الفلتر حالياً.'
                    : 'No approved listings match this filter yet.'}
                </p>
                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="px-4 py-2 rounded-xl bg-[#7A1C4B] text-white text-xs font-bold"
                >
                  {lang === 'ar' ? 'أضف إعلانك في هذه الفئة' : 'Post an Ad in This Category'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {approvedServices.map((srv) => (
                  <div
                    key={srv.id}
                    className={`border rounded-2xl overflow-hidden flex flex-col justify-between transition hover:shadow-md ${cardBg}`}
                  >
                    <div>
                      <div className="h-40 w-full overflow-hidden bg-slate-200 dark:bg-slate-800 relative">
                        <img
                          src={srv.image || INITIAL_SERVICES[0].image}
                          alt={srv.titleEn}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 start-2.5 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-black/70 text-white">
                          {srv.category}
                        </span>
                        <span className="absolute top-2.5 end-2.5 flex items-center gap-1 text-xs font-extrabold px-2 py-0.5 rounded-lg bg-amber-400 text-slate-950">
                          <Star className="w-3 h-3 fill-slate-950" />
                          {srv.rating}
                        </span>
                      </div>

                      <div className="p-4">
                        <h3 className="text-base sm:text-lg font-extrabold leading-snug">
                          {lang === 'ar' ? srv.titleAr : srv.titleEn}
                        </h3>

                        <div className={`mt-1 flex items-center gap-2 text-xs ${mutedText}`}>
                          <span>{lang === 'ar' ? srv.providerAr : srv.providerEn}</span>
                          {srv.verified && (
                            <span className="inline-flex items-center gap-0.5 text-emerald-500 font-bold">
                              <ShieldCheck className="w-3.5 h-3.5" />
                              {lang === 'ar' ? 'موثق' : 'Verified'}
                            </span>
                          )}
                        </div>

                        <p className={`mt-2.5 text-xs sm:text-sm line-clamp-2 ${mutedText}`}>
                          {lang === 'ar' ? srv.descriptionAr : srv.descriptionEn}
                        </p>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-3 border-t border-slate-200/80 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-3">
                        <span className={`flex items-center gap-1 font-medium ${mutedText}`}>
                          <MapPin className="w-3.5 h-3.5 text-[#7A1C4B] dark:text-amber-400" />
                          {LOCATIONS.find((l) => l.id === srv.location)?.[lang] || srv.location}
                        </span>
                        <span className="font-extrabold text-sm text-[#7A1C4B] dark:text-amber-400">
                          {lang === 'ar' ? srv.priceAr : srv.priceEn}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={`tel:${srv.phone}`}
                          className={`py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                            isDark
                              ? 'bg-slate-800 border-slate-700 hover:bg-slate-700 text-white'
                              : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-900'
                          }`}
                        >
                          <Phone className="w-3.5 h-3.5 text-[#7A1C4B] dark:text-amber-400" />
                          <span>{lang === 'ar' ? 'اتصال' : 'Call Now'}</span>
                        </a>
                        <a
                          href={`https://wa.me/${srv.whatsapp}`}
                          target="_blank"
                          rel="noreferrer"
                          className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </main>
      )}

      {/* Mobile Bottom Navigation Bar (Mzad app style) */}
      <nav
        className={`md:hidden fixed bottom-0 inset-x-0 z-40 border-t px-2 py-1.5 flex items-center justify-around ${
          isDark
            ? 'bg-[#070D19]/95 border-slate-800 text-slate-300'
            : 'bg-white/95 border-slate-200 text-slate-700 shadow-lg'
        }`}
      >
        <button
          type="button"
          onClick={() => setViewMode('home')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            viewMode === 'home' ? 'text-[#7A1C4B] dark:text-amber-400' : ''
          }`}
        >
          <Home className="w-4 h-4" />
          <span>{lang === 'ar' ? 'الرئيسية' : 'Home'}</span>
        </button>

        <button
          type="button"
          onClick={() => scrollToListings()}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold"
        >
          <LayoutGrid className="w-4 h-4" />
          <span>{lang === 'ar' ? 'الإعلانات' : 'Listings'}</span>
        </button>

        <button
          type="button"
          onClick={() => setShowPostModal(true)}
          className="-mt-5 w-12 h-12 rounded-full bg-[#7A1C4B] text-white shadow-lg flex items-center justify-center border-4 border-white dark:border-[#070D19]"
          aria-label="Post Ad"
        >
          <PlusCircle className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={() => setViewMode('my_ads')}
          className={`flex flex-col items-center gap-0.5 text-[11px] font-semibold ${
            viewMode === 'my_ads' ? 'text-[#7A1C4B] dark:text-amber-400' : ''
          }`}
        >
          <User className="w-4 h-4" />
          <span>{lang === 'ar' ? 'إعلاناتي' : 'My Ads'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            if (isAdmin) {
              setViewMode(viewMode === 'approval' ? 'home' : 'approval');
            } else {
              setAuthTab('signup');
              setAuthError('');
              setAuthSuccess('');
              setShowAuthModal(true);
            }
          }}
          className="flex flex-col items-center gap-0.5 text-[11px] font-semibold"
        >
          {isAdmin ? (
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          ) : (
            <UserCheck className="w-4 h-4" />
          )}
          <span>
            {isAdmin
              ? lang === 'ar'
                ? 'أدمن'
                : 'Admin'
              : currentUser
              ? currentUser.name.split(' ')[0]
              : lang === 'ar'
              ? 'حسابي'
              : 'Account'}
          </span>
        </button>
      </nav>

      {/* Sign Up / Login / Single Admin Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`border rounded-2xl max-w-md w-full p-6 relative ${cardBg}`}>
            <button
              type="button"
              onClick={() => setShowAuthModal(false)}
              className={`absolute top-4 end-4 ${mutedText} hover:text-rose-500`}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap gap-2 mb-5 border-b border-slate-200 dark:border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('signup');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                  authTab === 'signup'
                    ? 'bg-[#7A1C4B] text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'إنشاء حساب' : 'Sign Up'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthTab('login');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  authTab === 'login'
                    ? 'bg-sky-600 text-white'
                    : isDark
                    ? 'bg-slate-800 text-slate-300'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {lang === 'ar' ? 'تسجيل الدخول' : 'Login'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthTab('admin');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                  authTab === 'admin'
                    ? 'bg-emerald-600 text-white'
                    : isDark
                    ? 'bg-slate-800/70 text-slate-400'
                    : 'bg-slate-100 text-slate-500'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'المسؤول' : 'Single Admin'}</span>
              </button>
            </div>

            {authTab === 'signup' && (
              <form onSubmit={handleSignUpSubmit} className="space-y-3.5">
                <p className={`text-xs ${mutedText}`}>
                  {lang === 'ar'
                    ? 'أنشئ حساباً جديداً لإرسال الإعلانات والخدمات للمراجعة.'
                    : 'Create an account to submit listings for Admin approval.'}
                </p>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohamed'}
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'رقم الجوال في قطر أو البريد' : 'Qatar Phone or Email'}
                  </label>
                  <input
                    type="text"
                    required
                    value={signupContact}
                    onChange={(e) => setSignupContact(e.target.value)}
                    placeholder="+97455123456 or user@mail.com"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                {authError && <p className="text-xs text-rose-500 font-semibold">{authError}</p>}
                {authSuccess && (
                  <p className="text-xs text-emerald-500 font-semibold">{authSuccess}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-[#7A1C4B] hover:bg-[#62153B] text-white font-bold text-sm"
                >
                  {lang === 'ar' ? 'إنشاء حساب' : 'Sign Up'}
                </button>
              </form>
            )}

            {authTab === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-3.5">
                <p className={`text-xs ${mutedText}`}>
                  {lang === 'ar'
                    ? 'سجل الدخول بحسابك المسجل.'
                    : 'Log in with your registered phone or email.'}
                </p>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'رقم الجوال أو البريد' : 'Phone or Email'}
                  </label>
                  <input
                    type="text"
                    required
                    value={loginContact}
                    onChange={(e) => setLoginContact(e.target.value)}
                    placeholder="+97455123456"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                {authError && <p className="text-xs text-rose-500 font-semibold">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm"
                >
                  {lang === 'ar' ? 'تسجيل الدخول' : 'Login'}
                </button>
              </form>
            )}

            {authTab === 'admin' && (
              <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
                <p className={`text-xs ${mutedText}`}>
                  {lang === 'ar'
                    ? 'هذا الدخول مخصص للمسؤول الوحيد فقط.'
                    : 'Exclusive login for the single owner to approve or manage listings.'}
                </p>
                <div>
                  <label className="block text-xs font-semibold mb-1">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@qatarservice.qa"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Admin Passcode</label>
                  <input
                    type="password"
                    required
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder="••••••••••••"
                    className={`w-full px-3.5 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                {authError && <p className="text-xs text-rose-500 font-semibold">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm"
                >
                  {lang === 'ar' ? 'تسجيل الدخول كمسؤول' : 'Login as Admin'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Post Ad / Service Modal */}
      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className={`border rounded-2xl max-w-lg w-full p-6 relative my-8 ${cardBg}`}>
            <button
              type="button"
              onClick={() => setShowPostModal(false)}
              className={`absolute top-4 end-4 ${mutedText} hover:text-rose-500`}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-extrabold mb-1">
              {isAdmin
                ? lang === 'ar'
                  ? 'نشر إعلان مباشر (المسؤول)'
                  : 'Post Listing (Direct Admin Publish)'
                : lang === 'ar'
                ? 'إرسال إعلان للمراجعة'
                : 'Submit Listing for Approval'}
            </h3>
            <p className={`text-xs mb-4 ${mutedText}`}>
              {isAdmin
                ? lang === 'ar'
                  ? 'سيتم نشر الإعلان مباشرة في الموقع.'
                  : 'Published immediately to approved listings.'
                : lang === 'ar'
                ? 'لن يظهر الإعلان للعامة حتى يوافق عليه المسؤول.'
                : 'Held in pending review until approved by the Admin.'}
            </p>

            <form onSubmit={handleCreateService} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Title (EN)</label>
                  <input
                    type="text"
                    required
                    value={newService.titleEn}
                    onChange={(e) =>
                      setNewService({ ...newService, titleEn: e.target.value })
                    }
                    placeholder="e.g. AC Maintenance or Villa Rent"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">العنوان (عربي)</label>
                  <input
                    type="text"
                    value={newService.titleAr}
                    onChange={(e) =>
                      setNewService({ ...newService, titleAr: e.target.value })
                    }
                    placeholder="صيانة مكيفات أو إيجار"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Category</label>
                  <select
                    value={newService.category}
                    onChange={(e) =>
                      setNewService({ ...newService, category: e.target.value })
                    }
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  >
                    {ALL_SUBCATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {lang === 'ar' ? c.ar : c.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Area in Qatar</label>
                  <select
                    value={newService.location}
                    onChange={(e) =>
                      setNewService({ ...newService, location: e.target.value })
                    }
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  >
                    {LOCATIONS.slice(1).map((l) => (
                      <option key={l.id} value={l.id}>
                        {lang === 'ar' ? l.ar : l.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Provider / Seller</label>
                  <input
                    type="text"
                    required
                    value={newService.providerEn}
                    onChange={(e) =>
                      setNewService({ ...newService, providerEn: e.target.value })
                    }
                    placeholder="Name or Company"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Qatar Phone / WhatsApp
                  </label>
                  <input
                    type="text"
                    required
                    value={newService.phone}
                    onChange={(e) =>
                      setNewService({ ...newService, phone: e.target.value })
                    }
                    placeholder="+97455123456"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Price (EN)</label>
                  <input
                    type="text"
                    required
                    value={newService.priceEn}
                    onChange={(e) =>
                      setNewService({ ...newService, priceEn: e.target.value })
                    }
                    placeholder="From 100 QAR"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">السعر (عربي)</label>
                  <input
                    type="text"
                    value={newService.priceAr}
                    onChange={(e) =>
                      setNewService({ ...newService, priceAr: e.target.value })
                    }
                    placeholder="يبدأ من 100 ر.ق"
                    className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">
                  Photo URL (Optional)
                </label>
                <input
                  type="text"
                  value={newService.image}
                  onChange={(e) =>
                    setNewService({ ...newService, image: e.target.value })
                  }
                  placeholder="https://... (auto-uses category photo if empty)"
                  className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Description</label>
                <textarea
                  rows="2"
                  required
                  value={newService.descriptionEn}
                  onChange={(e) =>
                    setNewService({ ...newService, descriptionEn: e.target.value })
                  }
                  placeholder="Details about your service or listing..."
                  className={`w-full px-3 py-2 rounded-xl border text-sm ${inputBg}`}
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#7A1C4B] hover:bg-[#62153B] text-white font-extrabold text-sm transition"
              >
                {isAdmin
                  ? lang === 'ar'
                    ? 'نشر الآن'
                    : 'Publish Now'
                  : lang === 'ar'
                  ? 'إرسال للموافقة'
                  : 'Submit for Approval'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
