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
  UserCheck
} from 'lucide-react';

const ADMIN_EMAIL = 'aggoni332@gmail.com';
const ADMIN_PASSCODE = 'AGgoni332';

const CATEGORIES = [
  { id: 'all', en: 'All Categories', ar: 'جميع الفئات' },
  { id: 'Construction & Tiles', en: 'Construction & Tiles', ar: 'البناء والبلاط' },
  { id: 'AC & Electrical', en: 'AC & Electrical', ar: 'التكييف والكهرباء' },
  { id: 'Cleaning', en: 'Cleaning', ar: 'التنظيف' },
  { id: 'Movers & Packing', en: 'Movers & Packing', ar: 'النقل والتغليف' },
  { id: 'Plumbing', en: 'Plumbing', ar: 'السباكة' }
];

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
    descriptionEn: 'Floor tiles, wall tiles, and outdoor interlock paving across Doha and nearby areas.',
    descriptionAr: 'تركيب بلاط الأرضيات والجدران والإنترلوك الخارجي في الدوحة والمناطق المجاورة.'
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
    descriptionEn: 'Fast AC gas refill, deep coil cleaning, and electrical fault troubleshooting.',
    descriptionAr: 'تعبئة غاز المكيف، تنظيف شامل، وإصلاح الأعطال الكهربائية.'
  }
];

export default function App() {
  const [lang, setLang] = useState('en');

  const [services, setServices] = useState(() => {
    try {
      const saved = localStorage.getItem('qs_services_main_v1');
      return saved ? JSON.parse(saved) : INITIAL_SERVICES;
    } catch {
      return INITIAL_SERVICES;
    }
  });

  const [clients, setClients] = useState(() => {
    try {
      const saved = localStorage.getItem('qs_clients_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentClient, setCurrentClient] = useState(() => {
    try {
      const saved = sessionStorage.getItem('qs_current_client');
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
  const [authTab, setAuthTab] = useState('client_register');
  const [showPostModal, setShowPostModal] = useState(false);

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPass, setAdminPass] = useState('');

  const [clientName, setClientName] = useState('');
  const [clientContact, setClientContact] = useState('');
  const [clientPassword, setClientPassword] = useState('');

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
    descriptionEn: '',
    descriptionAr: ''
  });

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem('qs_services_main_v1', JSON.stringify(services));
    } catch {
      // ignore storage errors
    }
  }, [services]);

  useEffect(() => {
    try {
      localStorage.setItem('qs_clients_v1', JSON.stringify(clients));
    } catch {
      // ignore storage errors
    }
  }, [clients]);

  useEffect(() => {
    if (currentClient && currentClient.name) {
      setNewService((prev) => ({
        ...prev,
        providerEn: prev.providerEn || currentClient.name,
        phone:
          prev.phone && prev.phone !== '+974'
            ? prev.phone
            : currentClient.contact || '+974'
      }));
    }
  }, [currentClient]);

  const approvedServices = useMemo(() => {
    return services.filter((srv) => {
      if (srv.status !== 'approved') return false;
      const matchesCat = selectedCategory === 'all' || srv.category === selectedCategory;
      const matchesLoc = selectedLocation === 'All Qatar' || srv.location === selectedLocation;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        srv.titleEn.toLowerCase().includes(q) ||
        srv.titleAr.includes(q) ||
        srv.providerEn.toLowerCase().includes(q) ||
        srv.providerAr.includes(q) ||
        srv.location.toLowerCase().includes(q);
      return matchesCat && matchesLoc && matchesQuery;
    });
  }, [services, selectedCategory, selectedLocation, searchQuery]);

  const pendingServices = useMemo(() => {
    return services.filter((srv) => srv.status === 'pending');
  }, [services]);

  const handleClientRegisterSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const normalizedContact = clientContact.trim().toLowerCase();
    if (!clientName.trim() || !normalizedContact || clientPassword.length < 4) {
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

    const exists = clients.some((c) => c.contact.toLowerCase() === normalizedContact);
    if (exists) {
      setAuthError(
        lang === 'ar'
          ? 'يوجد حساب مسجل بالفعل بهذا الهاتف أو البريد. يرجى تسجيل الدخول.'
          : 'An account with this phone or email already exists. Please log in.'
      );
      return;
    }

    const newClient = {
      id: 'cli-' + Date.now(),
      name: clientName.trim(),
      contact: clientContact.trim(),
      password: clientPassword,
      role: 'client'
    };

    setClients((prev) => [newClient, ...prev]);
    const sessionClient = { id: newClient.id, name: newClient.name, contact: newClient.contact, role: 'client' };
    setCurrentClient(sessionClient);
    sessionStorage.setItem('qs_current_client', JSON.stringify(sessionClient));

    setClientName('');
    setClientContact('');
    setClientPassword('');
    setAuthSuccess(
      lang === 'ar'
        ? 'تم إنشاء حساب العميل وتسجيل الدخول بنجاح!'
        : 'Client account created and logged in successfully!'
    );

    setTimeout(() => {
      setAuthSuccess('');
      setShowAuthModal(false);
    }, 800);
  };

  const handleClientLoginSubmit = (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    const normalizedContact = loginContact.trim().toLowerCase();
    const matched = clients.find(
      (c) =>
        c.contact.toLowerCase() === normalizedContact && c.password === loginPassword
    );

    if (!matched) {
      setAuthError(
        lang === 'ar'
          ? 'بيانات حساب العميل غير صحيحة.'
          : 'Invalid client phone/email or password.'
      );
      return;
    }

    const sessionClient = { id: matched.id, name: matched.name, contact: matched.contact, role: 'client' };
    setCurrentClient(sessionClient);
    sessionStorage.setItem('qs_current_client', JSON.stringify(sessionClient));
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
      setCurrentClient(null);
      sessionStorage.removeItem('qs_current_client');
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
    setCurrentClient(null);
    sessionStorage.removeItem('qs_admin_logged_in');
    sessionStorage.removeItem('qs_current_client');
    setViewMode('home');
  };

  const handleCreateService = (e) => {
    e.preventDefault();
    const cleanPhone = newService.phone.replace(/[^0-9]/g, '') || '97455000000';
    const created = {
      id: 'srv-' + Date.now(),
      ...newService,
      titleAr: newService.titleAr || newService.titleEn,
      providerAr: newService.providerAr || newService.providerEn,
      priceAr: newService.priceAr || newService.priceEn,
      descriptionAr: newService.descriptionAr || newService.descriptionEn,
      whatsapp: cleanPhone,
      rating: 5.0,
      verified: isAdmin,
      status: isAdmin ? 'approved' : 'pending',
      submittedByClientId: currentClient ? currentClient.id : null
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
      providerEn: currentClient ? currentClient.name : '',
      providerAr: '',
      phone: currentClient && currentClient.contact.startsWith('+974') ? currentClient.contact : '+974',
      descriptionEn: '',
      descriptionAr: ''
    });

    if (!isAdmin) {
      alert(
        lang === 'ar'
          ? 'تم إرسال الخدمة للمراجعة. ستظهر بعد موافقة المسؤول.'
          : 'Service submitted! It will appear publicly only after Admin approval.'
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

  return (
    <div className="min-h-screen bg-[#070D19] text-slate-100 flex flex-col">
      <header className="sticky top-0 z-40 bg-[#070D19]/95 backdrop-blur border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div
            onClick={() => setViewMode('home')}
            className="flex items-center gap-2.5 cursor-pointer"
          >
            <div className="w-9 h-9 rounded-lg bg-amber-400 text-slate-950 font-extrabold flex items-center justify-center text-sm">
              QS
            </div>
            <div>
              <div className="font-bold text-white text-sm sm:text-base leading-tight">
                {lang === 'ar' ? 'قطر سيرفس' : 'Qatar Service'}
              </div>
              <div className="text-[10px] uppercase tracking-wider text-amber-400 font-semibold">
                {lang === 'ar' ? 'سوق الخدمات' : 'QATAR MARKETPLACE'}
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <button
              onClick={() => setViewMode('home')}
              className={`transition ${
                viewMode === 'home' ? 'text-amber-400' : 'text-slate-300 hover:text-white'
              }`}
            >
              {lang === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <a
              href="#services-list"
              onClick={() => setViewMode('home')}
              className="text-slate-300 hover:text-white transition"
            >
              {lang === 'ar' ? 'تصفح الخدمات' : 'Browse Services'}
            </a>
            {isAdmin && (
              <button
                onClick={() => setViewMode(viewMode === 'approval' ? 'home' : 'approval')}
                className={`flex items-center gap-1.5 transition ${
                  viewMode === 'approval'
                    ? 'text-amber-400'
                    : 'text-emerald-400 hover:text-emerald-300'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{lang === 'ar' ? 'موافقات الأدمن' : 'Admin Approvals'}</span>
                {pendingServices.length > 0 && (
                  <span className="bg-amber-400 text-slate-950 text-xs font-bold px-1.5 py-0.5 rounded-full">
                    {pendingServices.length}
                  </span>
                )}
              </button>
            )}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-sm font-medium border border-slate-700"
            >
              <Globe className="w-3.5 h-3.5 text-amber-400" />
              <span>{lang === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {isAdmin ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setViewMode(viewMode === 'approval' ? 'home' : 'approval')}
                  className="px-3 py-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/40 text-xs font-semibold flex items-center gap-1"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>
                    {lang === 'ar' ? 'أدمن' : 'Admin'} ({pendingServices.length})
                  </span>
                </button>
                <button
                  onClick={handleLogoutAll}
                  title="Logout"
                  className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300 border border-slate-700"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : currentClient ? (
              <div className="flex items-center gap-1.5">
                <span className="px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/40 text-xs font-semibold flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{currentClient.name}</span>
                </span>
                <button
                  onClick={handleLogoutAll}
                  title="Logout"
                  className="p-2 rounded-lg bg-slate-800 hover:bg-rose-950 text-slate-300 hover:text-rose-300 border border-slate-700"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setAuthTab('client_register');
                  setAuthError('');
                  setAuthSuccess('');
                  setShowAuthModal(true);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-xs sm:text-sm font-medium border border-slate-700"
              >
                {lang === 'ar' ? 'تسجيل / دخول' : 'Register / Login'}
              </button>
            )}

            <button
              onClick={() => setShowPostModal(true)}
              className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 transition"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{lang === 'ar' ? 'أضف خدمتك' : 'Post Your Service'}</span>
            </button>
          </div>
        </div>
      </header>

      {isAdmin && viewMode === 'approval' ? (
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800">
            <div>
              <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-6 h-6 text-emerald-400" />
                <span>
                  {lang === 'ar'
                    ? 'قائمة الموافقات وإدارة الخدمات'
                    : 'Admin Approval & Service Control'}
                </span>
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                {lang === 'ar'
                  ? `أنت المسؤول الوحيد. العملاء المسجلون في هذا المتصفح: ${clients.length}`
                  : `Single-admin control active. Registered clients in this browser: ${clients.length}`}
              </p>
            </div>
            <button
              onClick={() => setViewMode('home')}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold border border-slate-700"
            >
              {lang === 'ar' ? 'العودة إلى الموقع' : 'Back to Marketplace'}
            </button>
          </div>

          <h2 className="text-base font-bold text-amber-400 mb-3">
            {lang === 'ar'
              ? `بانتظار الموافقة (${pendingServices.length})`
              : `Pending Approval (${pendingServices.length})`}
          </h2>

          {pendingServices.length === 0 ? (
            <div className="bg-[#0F172A] border border-slate-800 rounded-xl p-6 text-center text-xs text-slate-400 mb-8">
              {lang === 'ar'
                ? 'لا توجد خدمات معلقة حالياً.'
                : 'No pending service requests right now.'}
            </div>
          ) : (
            <div className="space-y-3 mb-10">
              {pendingServices.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-[#0F172A] border border-amber-500/30 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="text-xs text-amber-400 font-semibold">
                      {srv.category} • {srv.location} • {srv.phone}
                    </div>
                    <div className="text-base font-bold text-white mt-0.5">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">
                      {lang === 'ar' ? srv.providerAr : srv.providerEn} —{' '}
                      <span className="text-amber-300">
                        {lang === 'ar' ? srv.priceAr : srv.priceEn}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleApproveService(srv.id)}
                      className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'موافقة ونشر' : 'Approve'}</span>
                    </button>
                    <button
                      onClick={() => handleDeleteService(srv.id)}
                      className="px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-bold flex items-center gap-1 border border-rose-500/30"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h2 className="text-base font-bold text-slate-200 mb-3">
            {lang === 'ar'
              ? `الخدمات المنشورة حالياً (${approvedServices.length})`
              : `Live Approved Services (${approvedServices.length})`}
          </h2>
          <div className="space-y-2.5">
            {services
              .filter((s) => s.status === 'approved')
              .map((srv) => (
                <div
                  key={srv.id}
                  className="bg-[#0F172A] border border-slate-800 rounded-xl p-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <div className="text-sm font-bold text-white">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </div>
                    <div className="text-xs text-slate-400">
                      {srv.category} • {srv.location} • {srv.phone}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteService(srv.id)}
                    className="px-3 py-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-semibold flex items-center gap-1 border border-rose-500/30"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{lang === 'ar' ? 'حذف' : 'Delete'}</span>
                  </button>
                </div>
              ))}
          </div>
        </main>
      ) : (
        <main className="flex-1">
          <section className="py-12 sm:py-16 px-4 sm:px-6 bg-gradient-to-b from-[#0E182E] to-[#070D19] border-b border-slate-800/70">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-400 text-xs font-semibold mb-5">
                <span>
                  {lang === 'ar'
                    ? 'سوق الخدمات الموثوق الأول في قطر 🇶🇦'
                    : "Qatar's #1 Trusted Services Marketplace 🇶🇦"}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {lang === 'ar' ? (
                  <>
                    ابحث عن الخدمات. تواصل مع المحترفين.
                    <br />
                    أنجز أعمالك.
                  </>
                ) : (
                  <>
                    Find Services. Contact Professionals.
                    <br />
                    Get Things Done.
                  </>
                )}
              </h1>

              <p className="mt-4 text-slate-300 text-xs sm:text-base max-w-2xl mx-auto leading-relaxed">
                {lang === 'ar'
                  ? 'تواصل مباشرة عبر الاتصال أو واتساب مع فنيين ومختصين موثوقين في الدوحة، لوسيل، الريان، الوكرة وجميع مناطق قطر.'
                  : 'Connect directly via Call or WhatsApp with verified technicians, cleaners, movers, and specialists across Doha, Lusail, Al Rayyan, Al Wakrah & all Qatar.'}
              </p>

              <div className="mt-8 bg-[#101A30] p-2 rounded-2xl border border-slate-700/80 shadow-2xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-[#09101E] rounded-xl">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'ابحث عن خدمة، فني، منطقة...'
                        : 'What service are you looking for? e.g. AC, cleaning, tiles...'
                    }
                    className="w-full bg-transparent text-sm text-white placeholder-slate-400 focus:outline-none"
                  />
                </div>

                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#09101E] text-xs sm:text-sm text-slate-200 border border-slate-800 focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {lang === 'ar' ? cat.ar : cat.en}
                    </option>
                  ))}
                </select>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-2.5 rounded-xl bg-[#09101E] text-xs sm:text-sm text-slate-200 border border-slate-800 focus:outline-none"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {lang === 'ar' ? loc.ar : loc.en}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('services-list');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"
                >
                  {lang === 'ar' ? 'بحث' : 'Search'}
                </button>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
                {LOCATIONS.slice(1).map((loc) => (
                  <button
                    key={loc.id}
                    onClick={() =>
                      setSelectedLocation(selectedLocation === loc.id ? 'All Qatar' : loc.id)
                    }
                    className={`px-3 py-1 rounded-full text-xs font-medium border transition ${
                      selectedLocation === loc.id
                        ? 'bg-amber-400 text-slate-950 border-amber-400 font-bold'
                        : 'bg-[#101A30] text-slate-300 border-slate-700/80 hover:border-slate-500'
                    }`}
                  >
                    {lang === 'ar' ? loc.ar : loc.en}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section id="services-list" className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-amber-400" />
                <span>
                  {lang === 'ar'
                    ? `الخدمات المعتمدة (${approvedServices.length})`
                    : `Verified Services (${approvedServices.length})`}
                </span>
              </h2>

              {(selectedCategory !== 'all' ||
                selectedLocation !== 'All Qatar' ||
                searchQuery) && (
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedLocation('All Qatar');
                    setSearchQuery('');
                  }}
                  className="text-xs text-amber-400 hover:underline"
                >
                  {lang === 'ar' ? 'إعادة ضبط' : 'Reset Filters'}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {approvedServices.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-[#0F172A] border border-slate-800 hover:border-amber-400/40 rounded-2xl p-5 flex flex-col justify-between transition"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-slate-800 text-amber-400">
                        {CATEGORIES.find((c) => c.id === srv.category)?.[lang] || srv.category}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-amber-400 font-semibold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {srv.rating}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug">
                      {lang === 'ar' ? srv.titleAr : srv.titleEn}
                    </h3>

                    <div className="mt-1.5 flex items-center gap-2 text-xs text-slate-400">
                      <span>{lang === 'ar' ? srv.providerAr : srv.providerEn}</span>
                      {srv.verified && (
                        <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          {lang === 'ar' ? 'موثق' : 'Verified'}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs sm:text-sm text-slate-300 line-clamp-2">
                      {lang === 'ar' ? srv.descriptionAr : srv.descriptionEn}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-800">
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="flex items-center gap-1 text-slate-400">
                        <MapPin className="w-3.5 h-3.5 text-amber-400" />
                        {LOCATIONS.find((l) => l.id === srv.location)?.[lang] || srv.location}
                      </span>
                      <span className="font-bold text-amber-400">
                        {lang === 'ar' ? srv.priceAr : srv.priceEn}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${srv.phone}`}
                        className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                      >
                        <Phone className="w-3.5 h-3.5 text-amber-400" />
                        <span>{lang === 'ar' ? 'اتصال' : 'Call Now'}</span>
                      </a>
                      <a
                        href={`https://wa.me/${srv.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-md w-full p-6 relative">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex flex-wrap gap-2 mb-5 border-b border-slate-800 pb-3">
              <button
                type="button"
                onClick={() => {
                  setAuthTab('client_register');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                  authTab === 'client_register'
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'تسجيل عميل جديد' : 'Client Sign Up'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthTab('client_login');
                  setAuthError('');
                  setAuthSuccess('');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  authTab === 'client_login'
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300'
                }`}
              >
                {lang === 'ar' ? 'دخول عميل' : 'Client Login'}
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
                    ? 'bg-emerald-400 text-slate-950'
                    : 'bg-slate-800/70 text-slate-400'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{lang === 'ar' ? 'المسؤول' : 'Single Admin'}</span>
              </button>
            </div>

            {authTab === 'client_register' && (
              <form onSubmit={handleClientRegisterSubmit} className="space-y-3.5">
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'أنشئ حساب عميل لإرسال طلبات الخدمات بسهولة. حساب العميل لا يمنح صلاحيات الأدمن.'
                    : 'Create a client account to submit service listings. Client accounts never have Admin access.'}
                </p>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    {lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}
                  </label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder={lang === 'ar' ? 'مثال: أحمد محمد' : 'e.g. Ahmed Mohamed'}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    {lang === 'ar' ? 'رقم الجوال في قطر أو البريد' : 'Qatar Phone or Email'}
                  </label>
                  <input
                    type="text"
                    required
                    value={clientContact}
                    onChange={(e) => setClientContact(e.target.value)}
                    placeholder="+97455123456 or client@mail.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={clientPassword}
                    onChange={(e) => setClientPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                {authError && <p className="text-xs text-rose-400">{authError}</p>}
                {authSuccess && <p className="text-xs text-emerald-400">{authSuccess}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm"
                >
                  {lang === 'ar' ? 'إنشاء حساب عميل' : 'Create Client Account'}
                </button>
              </form>
            )}

            {authTab === 'client_login' && (
              <form onSubmit={handleClientLoginSubmit} className="space-y-3.5">
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'سجل الدخول بحساب العميل الخاص بك.'
                    : 'Log in with your registered client phone or email.'}
                </p>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    {lang === 'ar' ? 'رقم الجوال أو البريد' : 'Phone or Email'}
                  </label>
                  <input
                    type="text"
                    required
                    value={loginContact}
                    onChange={(e) => setLoginContact(e.target.value)}
                    placeholder="+97455123456"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    {lang === 'ar' ? 'كلمة المرور' : 'Password'}
                  </label>
                  <input
                    type="password"
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                {authError && <p className="text-xs text-rose-400">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm"
                >
                  {lang === 'ar' ? 'دخول العميل' : 'Login as Client'}
                </button>
              </form>
            )}

            {authTab === 'admin' && (
              <form onSubmit={handleAdminLoginSubmit} className="space-y-4">
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'هذا الدخول مخصص لك وحدك لإدارة واعتماد الخدمات.'
                    : 'Exclusive login for the single owner to approve or manage services.'}
                </p>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Admin Email</label>
                  <input
                    type="email"
                    required
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    placeholder="admin@qatarservice.qa"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Admin Passcode</label>
                  <input
                    type="password"
                    required
                    value={adminPass}
                    onChange={(e) => setAdminPass(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                {authError && <p className="text-xs text-rose-400">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm"
                >
                  {lang === 'ar' ? 'تسجيل الدخول كمسؤول' : 'Login as Admin'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {showPostModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#0F172A] border border-slate-700 rounded-2xl max-w-lg w-full p-6 relative my-8">
            <button
              onClick={() => setShowPostModal(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-1">
              {isAdmin
                ? lang === 'ar'
                  ? 'إضافة خدمة (نشر مباشر للمسؤول)'
                  : 'Post Service (Direct Admin Publish)'
                : lang === 'ar'
                ? 'إرسال خدمة للمراجعة'
                : 'Submit Service for Approval'}
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              {isAdmin
                ? lang === 'ar'
                  ? 'سيتم نشر الخدمة مباشرة في الموقع.'
                  : 'Published immediately to the live list.'
                : lang === 'ar'
                ? 'لن تظهر الخدمة للعامة حتى يوافق عليها المسؤول.'
                : 'Held in pending queue until approved by the Admin.'}
            </p>

            <form onSubmit={handleCreateService} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Title (EN)</label>
                  <input
                    type="text"
                    required
                    value={newService.titleEn}
                    onChange={(e) => setNewService({ ...newService, titleEn: e.target.value })}
                    placeholder="e.g. Tiles & Interlock Work"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">العنوان (عربي)</label>
                  <input
                    type="text"
                    value={newService.titleAr}
                    onChange={(e) => setNewService({ ...newService, titleAr: e.target.value })}
                    placeholder="تركيب بلاط وإنترلوك"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Category</label>
                  <select
                    value={newService.category}
                    onChange={(e) => setNewService({ ...newService, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  >
                    {CATEGORIES.slice(1).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.en}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Area in Qatar</label>
                  <select
                    value={newService.location}
                    onChange={(e) => setNewService({ ...newService, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  >
                    {LOCATIONS.slice(1).map((l) => (
                      <option key={l.id} value={l.id}>
                        {l.en}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Provider Name</label>
                  <input
                    type="text"
                    required
                    value={newService.providerEn}
                    onChange={(e) => setNewService({ ...newService, providerEn: e.target.value })}
                    placeholder="Provider / Company Name"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Qatar Phone / WhatsApp</label>
                  <input
                    type="text"
                    required
                    value={newService.phone}
                    onChange={(e) => setNewService({ ...newService, phone: e.target.value })}
                    placeholder="+97455123456"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">Price (EN)</label>
                  <input
                    type="text"
                    required
                    value={newService.priceEn}
                    onChange={(e) => setNewService({ ...newService, priceEn: e.target.value })}
                    placeholder="From 100 QAR"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">السعر (عربي)</label>
                  <input
                    type="text"
                    value={newService.priceAr}
                    onChange={(e) => setNewService({ ...newService, priceAr: e.target.value })}
                    placeholder="يبدأ من 100 ر.ق"
                    className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-slate-300 mb-1">Description</label>
                <textarea
                  rows="2"
                  required
                  value={newService.descriptionEn}
                  onChange={(e) =>
                    setNewService({ ...newService, descriptionEn: e.target.value })
                  }
                  placeholder="Service details..."
                  className="w-full px-3 py-2 rounded-xl bg-[#070D19] border border-slate-700 text-sm text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition"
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
