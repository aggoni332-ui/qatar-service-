import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const ADMIN_EMAIL = 'aggoni332@gmail.com';

const PROMO_TIERS = [
  {
    id: 'none',
    rank: 0,
    en: 'Standard Free Ad',
    ar: 'إعلان عادي مجاني',
    badgeEn: 'Standard',
    badgeAr: 'عادي',
    priceQar: 0,
    descEn: 'Regular listing after admin approval.',
    descAr: 'نشر عادي بعد موافقة الإدارة.',
  },
  {
    id: 'tier1_top',
    rank: 1,
    en: 'Tier 1: Top Boost',
    ar: 'المستوى ١: رفع للأعلى',
    badgeEn: 'Tier 1 • Top',
    badgeAr: 'مستوى ١ • مميز',
    priceQar: 25,
    descEn: 'Shown above standard posts in listings.',
    descAr: 'يظهر أعلى الإعلانات العادية في القوائم.',
  },
  {
    id: 'tier2_featured',
    rank: 2,
    en: 'Tier 2: Featured Spotlight',
    ar: 'المستوى ٢: إعلان بارز',
    badgeEn: 'Tier 2 • Featured',
    badgeAr: 'مستوى ٢ • بارز',
    priceQar: 50,
    descEn: 'Higher priority above Tier 1 & standard posts with gold highlight.',
    descAr: 'أولوية أعلى من المستوى ١ والعادي مع تمييز ذهبي.',
  },
  {
    id: 'tier3_vip_banner',
    rank: 3,
    en: 'Tier 3: VIP Top Banner & Priority',
    ar: 'المستوى ٣: VIP واجهة وأولوية قصوى',
    badgeEn: 'Tier 3 • VIP Top',
    badgeAr: 'مستوى ٣ • VIP',
    priceQar: 100,
    descEn: 'Highest priority at the very top of posts and paid spotlight banner.',
    descAr: 'أعلى أولوية في مقدمة الإعلانات والبانر المميز.',
  },
];

const CATEGORIES = [
  { id: 'all', en: 'All Services', ar: 'جميع الخدمات', icon: '🌐', bg: '#fce7f3' },
  { id: 'construction', en: 'Construction & Tiles', ar: 'بلاط ومقاولات', icon: '🏗️', bg: '#ffedd5' },
  { id: 'maintenance', en: 'AC & Maintenance', ar: 'تكييف وصيانة', icon: '🔧', bg: '#e0f2fe' },
  { id: 'cleaning', en: 'Cleaning & Moving', ar: 'تنظيف ونقل عفش', icon: '🧹', bg: '#dcfce7' },
  { id: 'transport', en: 'Transport & Delivery', ar: 'نقل وتوصيل', icon: '🚚', bg: '#fef9c3' },
  { id: 'electronics', en: 'IT & Electronics', ar: 'إلكترونيات وبرمجة', icon: '💻', bg: '#ede9fe' },
  { id: 'realestate', en: 'Real Estate', ar: 'عقارات', icon: '🏠', bg: '#fee2e2' },
  { id: 'vehicles', en: 'Vehicles', ar: 'سيارات ومركبات', icon: '🚗', bg: '#e0e7ff' },
  { id: 'jobs', en: 'Jobs & Freelancers', ar: 'وظائف وخدمات', icon: '💼', bg: '#f3e8ff' },
  { id: 'other', en: 'Other Classifieds', ar: 'إعلانات أخرى', icon: '📌', bg: '#f3f4f6' },
];

const LOCATIONS = [
  'All Qatar',
  'Doha',
  'Al Rayyan',
  'Al Wakrah',
  'Umm Salal',
  'Al Khor',
  'Lusail',
  'Industrial Area',
  'Al Shamal',
];

function getPromoRank(tierId) {
  const found = PROMO_TIERS.find((t) => t.id === tierId);
  return found ? found.rank : 0;
}

export default function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('All Qatar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAd, setSelectedAd] = useState(null);

  // Client registration & profile state
  const [clientAccount, setClientAccount] = useState({
    name: '',
    phone: '',
    email: '',
    registered: false,
  });
  const [regForm, setRegForm] = useState({
    name: '',
    phone: '',
    email: '',
  });
  const [regSuccess, setRegSuccess] = useState('');
  const [submittedIds, setSubmittedIds] = useState([]);

  // Ad submission form state (includes 3-tier promote selection)
  const [formData, setFormData] = useState({
    title: '',
    category: 'construction',
    location: 'Doha',
    phone: '',
    poster_name: '',
    promo_tier: 'none',
    payment_ref: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Admin auth & approval tier editor state
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [adminTierChoice, setAdminTierChoice] = useState({});

  const isAr = lang === 'ar';

  useEffect(() => {
    try {
      const savedAcc = localStorage.getItem('qs_client_account');
      if (savedAcc) {
        const parsed = JSON.parse(savedAcc);
        setClientAccount(parsed);
        setRegForm({
          name: parsed.name || '',
          phone: parsed.phone || '',
          email: parsed.email || '',
        });
        setFormData((prev) => ({
          ...prev,
          poster_name: parsed.name || prev.poster_name,
          phone: parsed.phone || prev.phone,
        }));
      }
      const savedIds = localStorage.getItem('qs_submitted_ad_ids');
      if (savedIds) {
        setSubmittedIds(JSON.parse(savedIds));
      }
    } catch (_) {}

    fetchAds();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchAds() {
    setLoading(true);
    const { data, error } = await supabase
      .from('ads')
      .select('*')
      .order('created_at', { ascending: false });

    if (!error && data) {
      setAds(data);
      const nextChoices = {};
      data.forEach((ad) => {
        nextChoices[ad.id] = ad.promo_tier || 'none';
      });
      setAdminTierChoice(nextChoices);
    }
    setLoading(false);
  }

  function navigateTo(tab) {
    setActiveTab(tab);
    setMenuOpen(false);
  }

  function handleClientRegister(e) {
    e.preventDefault();
    const cleanName = regForm.name.trim();
    const cleanPhone = regForm.phone.trim();
    const cleanEmail = regForm.email.trim();
    if (!cleanName || !cleanPhone) return;

    const updated = {
      name: cleanName,
      phone: cleanPhone,
      email: cleanEmail,
      registered: true,
    };
    setClientAccount(updated);
    setFormData((prev) => ({
      ...prev,
      poster_name: cleanName,
      phone: cleanPhone,
    }));
    try {
      localStorage.setItem('qs_client_account', JSON.stringify(updated));
    } catch (_) {}
    setRegSuccess(
      isAr
        ? 'تم تسجيل حساب العميل بنجاح! يمكنك الآن إضافة إعلانك ومتابعة حالته.'
        : 'Client account registered successfully! You can now post ads and track them.'
    );
  }

  function handleClientLogout() {
    const cleared = { name: '', phone: '', email: '', registered: false };
    setClientAccount(cleared);
    setRegForm({ name: '', phone: '', email: '' });
    try {
      localStorage.removeItem('qs_client_account');
    } catch (_) {}
    setRegSuccess('');
  }

  function recordSubmittedAdId(id) {
    if (!id) return;
    setSubmittedIds((prev) => {
      const next = prev.includes(id) ? prev : [id, ...prev];
      try {
        localStorage.setItem('qs_submitted_ad_ids', JSON.stringify(next));
      } catch (_) {}
      return next;
    });
  }

  function parsePromoFromDescription(descText) {
    if (!descText) return 'none';
    if (descText.includes('[PROMO:tier3_vip_banner]')) return 'tier3_vip_banner';
    if (descText.includes('[PROMO:tier2_featured]')) return 'tier2_featured';
    if (descText.includes('[PROMO:tier1_top]')) return 'tier1_top';
    return 'none';
  }

  function getEffectivePromoTier(ad) {
    if (ad.promo_tier && PROMO_TIERS.some((t) => t.id === ad.promo_tier)) {
      return ad.promo_tier;
    }
    return parsePromoFromDescription(ad.description);
  }

  function getCleanDescription(descText) {
    if (!descText) return '';
    return descText.replace(/
?\[PROMO:[^\]]+\]/g, '').trim();
  }

  async function handlePostSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    const posterName =
      formData.poster_name.trim() || clientAccount.name || 'Registered Client';
    const posterPhone = formData.phone.trim() || clientAccount.phone || '';
    const chosenTier = formData.promo_tier || 'none';
    const payNote = formData.payment_ref.trim()
      ? ` | PaidRef:${formData.payment_ref.trim()}`
      : '';
    const encodedDescription =
      chosenTier !== 'none' || payNote
        ? `${formData.description.trim()}
[PROMO:${chosenTier}${payNote}]`
        : formData.description.trim();

    const payload = {
      title: formData.title.trim(),
      category: formData.category,
      location: formData.location,
      phone: posterPhone,
      poster_name: posterName,
      description: encodedDescription,
      status: 'pending',
    };

    // Attempt inserting promo_tier if column exists; fallback gracefully if not
    let insertRes = await supabase
      .from('ads')
      .insert([{ ...payload, promo_tier: chosenTier }])
      .select();

    if (insertRes.error) {
      insertRes = await supabase.from('ads').insert([payload]).select();
    }

    setSubmitting(false);

    if (insertRes.error) {
      setSubmitMessage('Error: ' + insertRes.error.message);
    } else {
      if (insertRes.data && insertRes.data[0]?.id) {
        recordSubmittedAdId(insertRes.data[0].id);
      }
      setSubmitMessage(
        isAr
          ? 'تم إرسال إعلانك بنجاح! الحالة: قيد المراجعة (Pending). سيظهر بعد موافقة الإدارة وتفعيل مستوى الترويج.'
          : 'Your ad has been submitted as Pending! Admin will review, approve, and apply your selected promote tier.'
      );
      setFormData({
        title: '',
        category: 'construction',
        location: 'Doha',
        phone: posterPhone,
        poster_name: posterName,
        promo_tier: 'none',
        payment_ref: '',
        description: '',
      });
      fetchAds();
    }
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    setAuthLoading(true);
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    setAuthLoading(false);
    if (error) {
      setAuthError(error.message);
    } else {
      setPassword('');
      fetchAds();
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSession(null);
  }

  async function handleApproveWithTier(ad) {
    const selectedTier =
      adminTierChoice[ad.id] || getEffectivePromoTier(ad) || 'none';

    let res = await supabase
      .from('ads')
      .update({ status: 'approved', promo_tier: selectedTier })
      .eq('id', ad.id);

    if (res.error) {
      res = await supabase
        .from('ads')
        .update({ status: 'approved' })
        .eq('id', ad.id);
    }

    if (!res.error) {
      fetchAds();
    } else {
      alert('Failed to approve: ' + res.error.message);
    }
  }

  async function handleDeleteAd(id) {
    if (!window.confirm('Are you sure you want to delete this ad?')) return;
    const { error } = await supabase.from('ads').delete().eq('id', id);

    if (!error) {
      fetchAds();
    } else {
      alert('Failed to delete: ' + error.message);
    }
  }

  const approvedAds = ads
    .filter((ad) => ad.status === 'approved')
    .sort((a, b) => {
      const rankDiff =
        getPromoRank(getEffectivePromoTier(b)) -
        getPromoRank(getEffectivePromoTier(a));
      if (rankDiff !== 0) return rankDiff;
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    });

  const pendingAds = ads.filter((ad) => ad.status === 'pending');

  const promotedSpotlightAds = approvedAds.filter(
    (ad) => getPromoRank(getEffectivePromoTier(ad)) > 0
  );

  const mySubmittedAds = ads.filter((ad) => {
    const matchesId = submittedIds.includes(ad.id);
    const matchesName =
      clientAccount.name &&
      ad.poster_name &&
      ad.poster_name.trim().toLowerCase() ===
        clientAccount.name.trim().toLowerCase();
    const matchesPhone =
      clientAccount.phone &&
      ad.phone &&
      ad.phone.trim() === clientAccount.phone.trim();
    return matchesId || matchesName || matchesPhone;
  });

  const filteredAds = approvedAds.filter((ad) => {
    const matchesCat =
      selectedCategory === 'all' || ad.category === selectedCategory;
    const matchesLoc =
      selectedLocation === 'All Qatar' || ad.location === selectedLocation;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      ad.title?.toLowerCase().includes(q) ||
      ad.description?.toLowerCase().includes(q) ||
      ad.poster_name?.toLowerCase().includes(q);
    return matchesCat && matchesLoc && matchesSearch;
  });

  const getCategoryInfo = (catId) =>
    CATEGORIES.find((c) => c.id === catId) || CATEGORIES[CATEGORIES.length - 1];

  const getTierInfo = (tierId) =>
    PROMO_TIERS.find((t) => t.id === tierId) || PROMO_TIERS[0];

  const isAdmin =
    session?.user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <div
      className={`qs-app ${darkMode ? 'qs-dark' : 'qs-light'}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }

        .qs-app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          padding-bottom: 72px;
          transition: background 0.2s, color 0.2s;
        }
        .qs-app.qs-dark {
          background: #09090b;
          color: #f4f4f5;
        }
        .qs-app.qs-light {
          background: #f4f5f7;
          color: #18181b;
        }

        /* Header */
        .qs-header {
          position: sticky;
          top: 0;
          z-index: 60;
          border-bottom: 2px solid #8a1538;
        }
        .qs-dark .qs-header {
          background: #111114;
          color: #fff;
        }
        .qs-light .qs-header {
          background: #ffffff;
          color: #18181b;
          box-shadow: 0 2px 10px rgba(0,0,0,0.06);
        }
        .qs-header-inner {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .qs-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }
        .qs-brand-mark {
          background: #8a1538;
          color: #fff;
          font-weight: 900;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 16px;
        }
        .qs-brand-title {
          font-size: 19px;
          font-weight: 800;
          letter-spacing: -0.3px;
        }
        .qs-brand-sub {
          font-size: 10px;
          color: #f59e0b;
          font-weight: 700;
          letter-spacing: 0.6px;
          display: block;
        }

        .qs-header-right {
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .qs-icon-btn {
          background: transparent;
          border: 1px solid rgba(138, 21, 56, 0.35);
          color: inherit;
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 17px;
        }
        .qs-hamburger {
          background: #8a1538;
          color: #fff;
          border: none;
          width: 42px;
          height: 40px;
          border-radius: 10px;
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 4px;
          cursor: pointer;
        }
        .qs-hamburger span {
          width: 20px;
          height: 2px;
          background: #fff;
          border-radius: 2px;
          display: block;
        }

        /* Slide-over Menu (3-line Hamburger) */
        .qs-drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.65);
          z-index: 90;
          display: flex;
          justify-content: flex-end;
        }
        .qs-drawer {
          width: 310px;
          max-width: 88vw;
          height: 100%;
          padding: 20px;
          overflow-y: auto;
          box-shadow: -8px 0 28px rgba(0,0,0,0.35);
        }
        .qs-dark .qs-drawer {
          background: #141418;
          color: #f4f4f5;
          border-left: 1px solid #27272a;
        }
        .qs-light .qs-drawer {
          background: #ffffff;
          color: #18181b;
          border-left: 1px solid #e4e4e7;
        }
        .qs-drawer-item {
          width: 100%;
          text-align: start;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid transparent;
          background: transparent;
          color: inherit;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 6px;
        }
        .qs-drawer-item:hover, .qs-drawer-item.active {
          background: #8a1538;
          color: #fff;
        }

        /* Container & Search */
        .qs-container {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 16px;
          flex: 1;
        }
        .qs-search-bar {
          display: grid;
          grid-template-columns: 2fr 1fr auto;
          gap: 10px;
          padding: 10px;
          border-radius: 14px;
          margin-bottom: 16px;
        }
        .qs-dark .qs-search-bar {
          background: #18181d;
          border: 1px solid #27272a;
        }
        .qs-light .qs-search-bar {
          background: #ffffff;
          border: 1px solid #e4e4e7;
          box-shadow: 0 4px 12px rgba(0,0,0,0.04);
        }
        @media (max-width: 768px) {
          .qs-search-bar { grid-template-columns: 1fr; }
        }

        .qs-input, .qs-select, .qs-textarea {
          width: 100%;
          padding: 10px 12px;
          border-radius: 10px;
          border: 1px solid #3f3f46;
          font-size: 14px;
        }
        .qs-dark .qs-input, .qs-dark .qs-select, .qs-dark .qs-textarea {
          background: #222229;
          color: #fff;
          border-color: #3f3f46;
        }
        .qs-light .qs-input, .qs-light .qs-select, .qs-light .qs-textarea {
          background: #fff;
          color: #18181b;
          border-color: #d4d4d8;
        }

        /* Paid Spotlight Banner */
        .qs-spotlight-box {
          border-radius: 14px;
          padding: 14px;
          margin-bottom: 20px;
          border: 1px solid rgba(245, 158, 11, 0.45);
        }
        .qs-dark .qs-spotlight-box {
          background: linear-gradient(135deg, #1d141b 0%, #271522 100%);
        }
        .qs-light .qs-spotlight-box {
          background: linear-gradient(135deg, #fffbeb 0%, #fef2f2 100%);
        }
        .qs-spotlight-scroll {
          display: flex;
          gap: 12px;
          overflow-x: auto;
          padding-top: 8px;
        }
        .qs-spotlight-card {
          min-width: 260px;
          max-width: 280px;
          border-radius: 12px;
          padding: 12px;
          border: 1px solid #f59e0b;
          cursor: pointer;
          flex-shrink: 0;
        }
        .qs-dark .qs-spotlight-card { background: #141418; }
        .qs-light .qs-spotlight-card { background: #ffffff; }

        /* Category Tiles Grid (Mzad Qatar Style) */
        .qs-section-head {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin: 18px 0 12px;
        }
        .qs-section-head h2 {
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 0.2px;
        }
        .qs-cat-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
          gap: 10px;
          margin-bottom: 22px;
        }
        .qs-cat-tile {
          border-radius: 12px;
          padding: 14px 12px;
          border: 2px solid transparent;
          cursor: pointer;
          text-align: start;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 92px;
          color: #18181b;
          transition: transform 0.15s, border-color 0.15s;
        }
        .qs-cat-tile:hover { transform: translateY(-2px); }
        .qs-cat-tile.active {
          border-color: #f59e0b;
          box-shadow: 0 0 0 2px #8a1538;
        }

        /* Ads Grid */
        .qs-ads-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 16px;
        }
        .qs-ad-card {
          border-radius: 14px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          border: 1px solid #27272a;
        }
        .qs-dark .qs-ad-card {
          background: #141418;
          border-color: #27272a;
        }
        .qs-light .qs-ad-card {
          background: #ffffff;
          border-color: #e4e4e7;
          box-shadow: 0 2px 8px rgba(0,0,0,0.04);
        }
        .qs-ad-card.promo-vip {
          border: 2px solid #f59e0b;
          box-shadow: 0 6px 20px rgba(245, 158, 11, 0.22);
        }
        .qs-ad-card.promo-tier2 {
          border: 2px solid #ec4899;
        }
        .qs-ad-card.promo-tier1 {
          border: 2px solid #8a1538;
        }

        .qs-ad-top {
          padding: 14px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(138, 21, 56, 0.14);
        }
        .qs-ad-body {
          padding: 14px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .qs-ad-title { font-size: 16px; font-weight: 700; }
        .qs-ad-desc {
          font-size: 13px;
          opacity: 0.85;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .qs-ad-footer {
          padding: 10px 14px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          border-top: 1px solid rgba(128,128,128,0.2);
        }

        /* Badges & Buttons */
        .qs-btn {
          border: none;
          border-radius: 10px;
          padding: 9px 14px;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          text-decoration: none;
        }
        .qs-btn-maroon { background: #8a1538; color: #fff; }
        .qs-btn-maroon:hover { background: #6b112c; }
        .qs-btn-gold { background: #f59e0b; color: #111827; }
        .qs-btn-green { background: #16a34a; color: #fff; }

        .qs-badge-tier3 {
          background: #f59e0b;
          color: #111827;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 800;
        }
        .qs-badge-tier2 {
          background: #db2777;
          color: #fff;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
        }
        .qs-badge-tier1 {
          background: #8a1538;
          color: #fff;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
        }
        .qs-badge-pending {
          background: #fef3c7;
          color: #92400e;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }
        .qs-badge-approved {
          background: #d1fae5;
          color: #065f46;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }

        /* Promote Tier Cards inside Post Form */
        .qs-tier-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(155px, 1fr));
          gap: 10px;
          margin-top: 6px;
        }
        .qs-tier-option {
          border-radius: 12px;
          padding: 12px;
          border: 2px solid #3f3f46;
          cursor: pointer;
          text-align: start;
          background: transparent;
          color: inherit;
        }
        .qs-tier-option.selected {
          border-color: #f59e0b;
          background: rgba(245, 158, 11, 0.14);
        }

        /* Panels & Admin Rows */
        .qs-panel {
          max-width: 740px;
          margin: 0 auto;
          padding: 22px;
          border-radius: 14px;
          border: 1px solid #27272a;
        }
        .qs-dark .qs-panel { background: #141418; }
        .qs-light .qs-panel {
          background: #ffffff;
          border-color: #e4e4e7;
          box-shadow: 0 4px 14px rgba(0,0,0,0.04);
        }

        .qs-admin-card {
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          border: 1px solid #27272a;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .qs-dark .qs-admin-card { background: #141418; }
        .qs-light .qs-admin-card {
          background: #ffffff;
          border-color: #e4e4e7;
        }

        /* Bottom Navigation Bar (App-like) */
        .qs-bottom-nav {
          position: fixed;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 55;
          border-top: 1px solid #27272a;
        }
        .qs-dark .qs-bottom-nav {
          background: #111114;
          color: #e4e4e7;
        }
        .qs-light .qs-bottom-nav {
          background: #ffffff;
          color: #18181b;
          border-top-color: #e4e4e7;
          box-shadow: 0 -2px 10px rgba(0,0,0,0.06);
        }
        .qs-bottom-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          align-items: center;
          padding: 6px 8px;
        }
        .qs-bnav-btn {
          background: transparent;
          border: none;
          color: inherit;
          font-size: 11px;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 4px;
        }
        .qs-bnav-btn.active { color: #f59e0b; }
        .qs-plus-fab {
          width: 44px;
          height: 44px;
          border-radius: 999px;
          background: #8a1538;
          color: #fff;
          border: 3px solid #f59e0b;
          font-size: 24px;
          line-height: 1;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          margin: 0 auto;
        }

        /* Modal */
        .qs-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          z-index: 110;
        }
        .qs-modal {
          max-width: 520px;
          width: 100%;
          border-radius: 14px;
          padding: 22px;
        }
        .qs-dark .qs-modal {
          background: #18181d;
          color: #f4f4f5;
          border: 1px solid #3f3f46;
        }
        .qs-light .qs-modal {
          background: #ffffff;
          color: #18181b;
        }
      `}</style>

      {/* Top App Header with 3-Line Menu on Right */}
      <header className="qs-header">
        <div className="qs-header-inner">
          <div className="qs-brand" onClick={() => navigateTo('home')}>
            <div className="qs-brand-mark">QS</div>
            <div>
              <span className="qs-brand-title">Qatar Service</span>
              <span className="qs-brand-sub">QATAR SERVICES & CLASSIFIEDS</span>
            </div>
          </div>

          <div className="qs-header-right">
            <button
              className="qs-icon-btn"
              title="Toggle Theme"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            <button
              className="qs-icon-btn"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
            >
              {isAr ? 'EN' : 'ع'}
            </button>

            <button
              className="qs-hamburger"
              aria-label="Open Menu"
              onClick={() => setMenuOpen(true)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      {/* 3-Line Hamburger Menu Drawer */}
      {menuOpen && (
        <div
          className="qs-drawer-backdrop"
          onClick={() => setMenuOpen(false)}
        >
          <div className="qs-drawer" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '16px',
                paddingBottom: '12px',
                borderBottom: '1px solid rgba(128,128,128,0.25)',
              }}
            >
              <div>
                <strong style={{ fontSize: '16px' }}>
                  {isAr ? 'القائمة الرئيسية' : 'Qatar Service Menu'}
                </strong>
                <div style={{ fontSize: '12px', opacity: 0.75 }}>
                  {clientAccount.registered
                    ? `${clientAccount.name} (${clientAccount.phone})`
                    : isAr
                      ? 'زائر / حساب عميل'
                      : 'Guest / Client Account'}
                </div>
              </div>
              <button
                className="qs-icon-btn"
                onClick={() => setMenuOpen(false)}
              >
                ✕
              </button>
            </div>

            <button
              className={`qs-drawer-item ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => navigateTo('home')}
            >
              <span>🏠 {isAr ? 'الرئيسية والإعلانات' : 'Home & Listings'}</span>
            </button>

            <button
              className={`qs-drawer-item ${activeTab === 'post' ? 'active' : ''}`}
              onClick={() => navigateTo('post')}
            >
              <span>➕ {isAr ? 'إضافة إعلان وترويج' : 'Post Ad & Promote (3 Tiers)'}</span>
            </button>

            <button
              className={`qs-drawer-item ${activeTab === 'client_account' ? 'active' : ''}`}
              onClick={() => navigateTo('client_account')}
            >
              <span>
                👤{' '}
                {clientAccount.registered
                  ? isAr
                    ? 'حسابي وإعلاناتي'
                    : 'My Account & Ads'
                  : isAr
                    ? 'تسجيل حساب عميل'
                    : 'Client Registration'}
              </span>
            </button>

            <button
              className={`qs-drawer-item ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => navigateTo('admin')}
            >
              <span>🛡️ {isAr ? 'لوحة الإدارة والموافقة' : 'Admin Approval Panel'}</span>
              {pendingAds.length > 0 && (
                <span className="qs-badge-pending">{pendingAds.length}</span>
              )}
            </button>

            <div
              style={{
                marginTop: '14px',
                paddingTop: '14px',
                borderTop: '1px solid rgba(128,128,128,0.25)',
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '8px',
              }}
            >
              <button
                className="qs-btn qs-btn-maroon"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? '☀️ Light' : '🌙 Dark'}
              </button>
              <button
                className="qs-btn qs-btn-gold"
                onClick={() => setLang(isAr ? 'en' : 'ar')}
              >
                🌐 {isAr ? 'English' : 'العربية'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="qs-container">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <>
            {/* Search & Location Filter */}
            <div className="qs-search-bar">
              <input
                type="text"
                className="qs-input"
                placeholder={
                  isAr
                    ? 'ابحث عن خدمة، بلاط، صيانة، نقل...'
                    : 'Search tiles, AC repair, cleaning, transport...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <select
                className="qs-select"
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    📍 {loc}
                  </option>
                ))}
              </select>
              <button className="qs-btn qs-btn-maroon" onClick={fetchAds}>
                🔍 {isAr ? 'بحث' : 'Search'}
              </button>
            </div>

            {/* Paid / Promoted Spotlight Strip Above Standard Posts */}
            {promotedSpotlightAds.length > 0 && (
              <div className="qs-spotlight-box">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <strong style={{ color: '#f59e0b', fontSize: '14px' }}>
                    ⭐{' '}
                    {isAr
                      ? 'إعلانات مميزة ومروّجة (أعلى الإعلانات)'
                      : 'Promoted & Featured Ads (Top Placement)'}
                  </strong>
                  <span style={{ fontSize: '12px', opacity: 0.75 }}>
                    {promotedSpotlightAds.length}
                  </span>
                </div>

                <div className="qs-spotlight-scroll">
                  {promotedSpotlightAds.map((ad) => {
                    const tierId = getEffectivePromoTier(ad);
                    const tierInfo = getTierInfo(tierId);
                    return (
                      <div
                        key={ad.id}
                        className="qs-spotlight-card"
                        onClick={() => setSelectedAd(ad)}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '6px',
                          }}
                        >
                          <span
                            className={
                              tierId === 'tier3_vip_banner'
                                ? 'qs-badge-tier3'
                                : tierId === 'tier2_featured'
                                  ? 'qs-badge-tier2'
                                  : 'qs-badge-tier1'
                            }
                          >
                            {isAr ? tierInfo.badgeAr : tierInfo.badgeEn}
                          </span>
                          <span style={{ fontSize: '11px', opacity: 0.75 }}>
                            📍 {ad.location}
                          </span>
                        </div>
                        <div style={{ fontWeight: 700, fontSize: '14px', marginBottom: '4px' }}>
                          {ad.title}
                        </div>
                        <div style={{ fontSize: '12px', opacity: 0.8 }}>
                          📞 {ad.phone} • {ad.poster_name}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Category Tiles */}
            <div className="qs-section-head">
              <h2>{isAr ? 'الأقسام' : 'CATEGORIES'}</h2>
              {selectedCategory !== 'all' && (
                <button
                  className="qs-btn qs-btn-maroon"
                  style={{ padding: '5px 10px', fontSize: '12px' }}
                  onClick={() => setSelectedCategory('all')}
                >
                  {isAr ? 'عرض الكل' : 'Show All'}
                </button>
              )}
            </div>

            <div className="qs-cat-grid">
              {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                <button
                  key={cat.id}
                  className={`qs-cat-tile ${selectedCategory === cat.id ? 'active' : ''}`}
                  style={{ background: cat.bg }}
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === cat.id ? 'all' : cat.id
                    )
                  }
                >
                  <span style={{ fontWeight: 800, fontSize: '13px', lineHeight: 1.25 }}>
                    {isAr ? cat.ar : cat.en}
                  </span>
                  <span style={{ fontSize: '24px', alignSelf: 'flex-end' }}>
                    {cat.icon}
                  </span>
                </button>
              ))}
            </div>

            {/* Approved Live Listings (Promoted Tiers Sorted First) */}
            <div className="qs-section-head">
              <h2>
                {isAr ? 'الإعلانات المعتمدة' : 'APPROVED LIVE LISTINGS'}
              </h2>
              <span className="qs-badge-tier1">
                {filteredAds.length} {isAr ? 'إعلان' : 'Ads'}
              </span>
            </div>

            {loading ? (
              <p>{isAr ? 'جاري التحميل...' : 'Loading listings...'}</p>
            ) : filteredAds.length === 0 ? (
              <div className="qs-panel" style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '12px', opacity: 0.8 }}>
                  {isAr
                    ? 'لا توجد إعلانات معتمدة حالياً.'
                    : 'No approved ads match your current filter.'}
                </p>
                <button
                  className="qs-btn qs-btn-maroon"
                  onClick={() => navigateTo('post')}
                >
                  + {isAr ? 'أضف إعلانك الآن' : 'Post an Ad Now'}
                </button>
              </div>
            ) : (
              <div className="qs-ads-grid">
                {filteredAds.map((ad) => {
                  const catInfo = getCategoryInfo(ad.category);
                  const tierId = getEffectivePromoTier(ad);
                  const tierInfo = getTierInfo(tierId);
                  const cleanDesc = getCleanDescription(ad.description);

                  const promoCardClass =
                    tierId === 'tier3_vip_banner'
                      ? 'promo-vip'
                      : tierId === 'tier2_featured'
                        ? 'promo-tier2'
                        : tierId === 'tier1_top'
                          ? 'promo-tier1'
                          : '';

                  return (
                    <article
                      key={ad.id}
                      className={`qs-ad-card ${promoCardClass}`}
                    >
                      <div className="qs-ad-top">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '26px' }}>{catInfo.icon}</span>
                          <span style={{ fontSize: '12px', fontWeight: 700 }}>
                            {isAr ? catInfo.ar : catInfo.en}
                          </span>
                        </div>
                        {tierId !== 'none' && (
                          <span
                            className={
                              tierId === 'tier3_vip_banner'
                                ? 'qs-badge-tier3'
                                : tierId === 'tier2_featured'
                                  ? 'qs-badge-tier2'
                                  : 'qs-badge-tier1'
                            }
                          >
                            {isAr ? tierInfo.badgeAr : tierInfo.badgeEn}
                          </span>
                        )}
                      </div>

                      <div className="qs-ad-body">
                        <h3 className="qs-ad-title">{ad.title}</h3>
                        <p className="qs-ad-desc">{cleanDesc}</p>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '12px',
                            opacity: 0.75,
                            paddingTop: '8px',
                            borderTop: '1px dashed rgba(128,128,128,0.25)',
                          }}
                        >
                          <span>📍 {ad.location || 'Doha'}</span>
                          <span>👤 {ad.poster_name || 'Client'}</span>
                        </div>
                      </div>

                      <div className="qs-ad-footer">
                        <a href={`tel:${ad.phone}`} className="qs-btn qs-btn-green">
                          📞 {ad.phone}
                        </a>
                        <button
                          className="qs-btn qs-btn-maroon"
                          onClick={() => setSelectedAd(ad)}
                        >
                          {isAr ? 'التفاصيل' : 'Details'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* CLIENT REGISTRATION & MY ADS VIEW */}
        {activeTab === 'client_account' && (
          <div>
            <div className="qs-panel" style={{ marginBottom: '20px' }}>
              <h2 style={{ color: '#f59e0b', marginBottom: '6px' }}>
                {isAr
                  ? 'تسجيل حساب العميل وإدارة إعلاناتي'
                  : 'Client Registration & My Ads'}
              </h2>
              <p style={{ fontSize: '13px', opacity: 0.8, marginBottom: '16px' }}>
                {isAr
                  ? 'سجل حسابك لربط إعلاناتك ومتابعة حالة المراجعة (Pending / Approved).'
                  : 'Register your client account to post ads and track their Pending or Approved status.'}
              </p>

              {regSuccess && (
                <div
                  style={{
                    padding: '10px 12px',
                    borderRadius: '10px',
                    background: 'rgba(22, 163, 74, 0.16)',
                    border: '1px solid #16a34a',
                    marginBottom: '14px',
                    fontSize: '13px',
                  }}
                >
                  {regSuccess}
                </div>
              )}

              <form onSubmit={handleClientRegister}>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '12px',
                    marginBottom: '14px',
                  }}
                >
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      {isAr ? 'الاسم الكامل *' : 'Full Name *'}
                    </label>
                    <input
                      required
                      className="qs-input"
                      placeholder="e.g., Gias Uddin"
                      value={regForm.name}
                      onChange={(e) =>
                        setRegForm({ ...regForm, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      {isAr ? 'رقم الجوال / واتساب *' : 'Phone / WhatsApp *'}
                    </label>
                    <input
                      required
                      className="qs-input"
                      placeholder="+974 XXXXXXXX"
                      value={regForm.phone}
                      onChange={(e) =>
                        setRegForm({ ...regForm, phone: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      {isAr ? 'البريد الإلكتروني (اختياري)' : 'Email (Optional)'}
                    </label>
                    <input
                      type="email"
                      className="qs-input"
                      placeholder="client@example.com"
                      value={regForm.email}
                      onChange={(e) =>
                        setRegForm({ ...regForm, email: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  <button type="submit" className="qs-btn qs-btn-gold">
                    ✓{' '}
                    {clientAccount.registered
                      ? isAr
                        ? 'تحديث بيانات الحساب'
                        : 'Update Client Account'
                      : isAr
                        ? 'إنشاء حساب عميل'
                        : 'Register Client Account'}
                  </button>
                  <button
                    type="button"
                    className="qs-btn qs-btn-maroon"
                    onClick={() => navigateTo('post')}
                  >
                    + {isAr ? 'إضافة إعلان جديد' : 'Post New Ad'}
                  </button>
                  {clientAccount.registered && (
                    <button
                      type="button"
                      className="qs-btn"
                      style={{ background: '#3f3f46', color: '#fff' }}
                      onClick={handleClientLogout}
                    >
                      {isAr ? 'خروج من الحساب' : 'Clear Account'}
                    </button>
                  )}
                </div>
              </form>
            </div>

            <div className="qs-section-head">
              <h2>
                {isAr ? 'إعلاناتي المرسلة' : 'My Submitted Ads'} ({mySubmittedAds.length})
              </h2>
            </div>

            {mySubmittedAds.length === 0 ? (
              <div className="qs-panel" style={{ textAlign: 'center' }}>
                <p style={{ opacity: 0.75 }}>
                  {isAr
                    ? 'لا توجد إعلانات مسجلة تحت هذا الحساب بعد.'
                    : 'No ads submitted under this client profile yet.'}
                </p>
              </div>
            ) : (
              mySubmittedAds.map((ad) => {
                const tierInfo = getTierInfo(getEffectivePromoTier(ad));
                return (
                  <div key={ad.id} className="qs-admin-card">
                    <div>
                      <strong style={{ fontSize: '15px' }}>{ad.title}</strong>
                      <div style={{ fontSize: '12px', opacity: 0.75, marginTop: '4px' }}>
                        📍 {ad.location} • 📞 {ad.phone} •{' '}
                        {isAr ? tierInfo.ar : tierInfo.en}
                      </div>
                    </div>
                    <span
                      className={
                        ad.status === 'approved'
                          ? 'qs-badge-approved'
                          : 'qs-badge-pending'
                      }
                    >
                      {ad.status === 'approved'
                        ? isAr
                          ? 'معتمد'
                          : 'Approved'
                        : isAr
                          ? 'قيد الانتظار'
                          : 'Pending'}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* POST NEW AD & 3-TIER PROMOTE VIEW */}
        {activeTab === 'post' && (
          <div className="qs-panel">
            <h2 style={{ color: '#f59e0b', marginBottom: '6px' }}>
              {isAr
                ? 'إضافة إعلان جديد واختيار باقة الترويج'
                : 'Post a New Ad & Choose Promote Tier'}
            </h2>
            <p style={{ fontSize: '13px', opacity: 0.8, marginBottom: '16px' }}>
              {isAr
                ? 'كل إعلان يُرسل بحالة Pending، وبعد الدفع وموافقة الإدارة يظهر حسب مستوى الترويج المختار.'
                : 'Every ad starts as Pending. Once paid and approved by Admin, promoted tiers appear at the top.'}
            </p>

            {submitMessage && (
              <div
                style={{
                  padding: '12px',
                  borderRadius: '10px',
                  marginBottom: '16px',
                  fontSize: '13px',
                  background: submitMessage.startsWith('Error')
                    ? 'rgba(220, 38, 38, 0.16)'
                    : 'rgba(22, 163, 74, 0.16)',
                  border: `1px solid ${submitMessage.startsWith('Error') ? '#dc2626' : '#16a34a'}`,
                }}
              >
                {submitMessage}
              </div>
            )}

            <form onSubmit={handlePostSubmit}>
              <div style={{ marginBottom: '12px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                  {isAr ? 'عنوان الإعلان *' : 'Ad Title *'}
                </label>
                <input
                  required
                  className="qs-input"
                  placeholder="e.g., Ceramic Tiles & Interlock Installation"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '12px',
                  marginBottom: '12px',
                }}
              >
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                    {isAr ? 'القسم *' : 'Category *'}
                  </label>
                  <select
                    className="qs-select"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.icon} {isAr ? cat.ar : cat.en}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                    {isAr ? 'المنطقة *' : 'Location in Qatar *'}
                  </label>
                  <select
                    className="qs-select"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                  >
                    {LOCATIONS.filter((l) => l !== 'All Qatar').map((loc) => (
                      <option key={loc} value={loc}>
                        {loc}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
                  gap: '12px',
                  marginBottom: '14px',
                }}
              >
                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                    {isAr ? 'رقم الجوال / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <input
                    required
                    className="qs-input"
                    placeholder="+974 XXXXXXXX"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                    {isAr ? 'اسم المعلن *' : 'Your Name / Company *'}
                  </label>
                  <input
                    required
                    className="qs-input"
                    placeholder="e.g., Gias Uddin"
                    value={formData.poster_name}
                    onChange={(e) =>
                      setFormData({ ...formData, poster_name: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* 3-Level Promote Selection */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                  {isAr
                    ? 'اختر مستوى الترويج (٣ مستويات)'
                    : 'Select Ad Promote Option (3 Levels)'}
                </label>

                <div className="qs-tier-grid">
                  {PROMO_TIERS.map((tier) => {
                    const selected = formData.promo_tier === tier.id;
                    return (
                      <button
                        type="button"
                        key={tier.id}
                        className={`qs-tier-option ${selected ? 'selected' : ''}`}
                        onClick={() =>
                          setFormData({ ...formData, promo_tier: tier.id })
                        }
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '4px',
                          }}
                        >
                          <strong style={{ fontSize: '13px' }}>
                            {isAr ? tier.ar : tier.en}
                          </strong>
                        </div>
                        <div
                          style={{
                            color: '#f59e0b',
                            fontWeight: 800,
                            fontSize: '13px',
                            marginBottom: '4px',
                          }}
                        >
                          {tier.priceQar === 0
                            ? isAr
                              ? 'مجاني'
                              : 'Free'
                            : `${tier.priceQar} QAR`}
                        </div>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>
                          {isAr ? tier.descAr : tier.descEn}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {formData.promo_tier !== 'none' && (
                <div style={{ marginBottom: '14px' }}>
                  <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                    {isAr
                      ? 'مرجع الدفع / ملاحظة التحويل (اختياري)'
                      : 'Payment Reference / Transfer Note (Optional)'}
                  </label>
                  <input
                    className="qs-input"
                    placeholder="e.g., Paid via transfer / reference #1234"
                    value={formData.payment_ref}
                    onChange={(e) =>
                      setFormData({ ...formData, payment_ref: e.target.value })
                    }
                  />
                </div>
              )}

              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '13px', fontWeight: 700, display: 'block', marginBottom: '5px' }}>
                  {isAr ? 'تفاصيل الإعلان *' : 'Ad Description *'}
                </label>
                <textarea
                  required
                  rows="4"
                  className="qs-textarea"
                  placeholder="Describe your service, pricing, and location details..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="qs-btn qs-btn-maroon"
                style={{ width: '100%', padding: '12px', fontSize: '14px' }}
              >
                {submitting
                  ? 'Submitting...'
                  : isAr
                    ? 'إرسال الإعلان للمراجعة'
                    : 'Submit Ad (Pending Admin Approval)'}
              </button>
            </form>
          </div>
        )}

        {/* ADMIN PROFILE & APPROVAL PANEL */}
        {activeTab === 'admin' && (
          <div>
            {!session || !isAdmin ? (
              <div className="qs-panel" style={{ maxWidth: '420px' }}>
                <h2 style={{ color: '#f59e0b', marginBottom: '6px' }}>
                  Admin Approval Login
                </h2>
                <p style={{ fontSize: '13px', opacity: 0.75, marginBottom: '14px' }}>
                  Sign in with {ADMIN_EMAIL} to approve pending ads and set promote tiers.
                </p>
                {authError && (
                  <div
                    style={{
                      padding: '10px',
                      borderRadius: '8px',
                      background: 'rgba(220,38,38,0.16)',
                      border: '1px solid #dc2626',
                      marginBottom: '12px',
                      fontSize: '13px',
                    }}
                  >
                    {authError}
                  </div>
                )}
                <form onSubmit={handleAdminLogin}>
                  <div style={{ marginBottom: '12px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      Admin Email
                    </label>
                    <input
                      type="email"
                      required
                      className="qs-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div style={{ marginBottom: '14px' }}>
                    <label style={{ fontSize: '12px', fontWeight: 700, display: 'block', marginBottom: '4px' }}>
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      className="qs-input"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={authLoading}
                    className="qs-btn qs-btn-maroon"
                    style={{ width: '100%', padding: '11px' }}
                  >
                    {authLoading ? 'Signing in...' : 'Login as Admin'}
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <div className="qs-admin-card">
                  <div>
                    <h2 style={{ color: '#f59e0b', fontSize: '18px' }}>
                      Admin Approval & Promote Control
                    </h2>
                    <p style={{ fontSize: '12px', opacity: 0.8 }}>
                      {session.user.email} • Pending: {pendingAds.length} •
                      Approved: {approvedAds.length}
                    </p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button className="qs-btn qs-btn-gold" onClick={fetchAds}>
                      ↻ Refresh
                    </button>
                    <button
                      className="qs-btn qs-btn-maroon"
                      onClick={handleLogout}
                    >
                      Logout
                    </button>
                  </div>
                </div>

                {ads.length === 0 ? (
                  <div className="qs-panel" style={{ textAlign: 'center' }}>
                    <p style={{ opacity: 0.75 }}>No ads in database right now.</p>
                  </div>
                ) : (
                  ads.map((ad) => {
                    const currentTier =
                      adminTierChoice[ad.id] ?? getEffectivePromoTier(ad);
                    return (
                      <div key={ad.id} className="qs-admin-card">
                        <div style={{ flex: 1, minWidth: '240px' }}>
                          <div
                            style={{
                              display: 'flex',
                              flexWrap: 'wrap',
                              gap: '8px',
                              alignItems: 'center',
                              marginBottom: '6px',
                            }}
                          >
                            <span
                              className={
                                ad.status === 'approved'
                                  ? 'qs-badge-approved'
                                  : 'qs-badge-pending'
                              }
                            >
                              {ad.status.toUpperCase()}
                            </span>
                            <strong style={{ fontSize: '15px' }}>{ad.title}</strong>
                          </div>
                          <p style={{ fontSize: '13px', opacity: 0.85, marginBottom: '4px' }}>
                            {ad.description}
                          </p>
                          <small style={{ opacity: 0.7 }}>
                            📍 {ad.location} • 📞 {ad.phone} • 👤 {ad.poster_name}
                          </small>
                        </div>

                        <div
                          style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            gap: '8px',
                          }}
                        >
                          <select
                            className="qs-select"
                            style={{ width: 'auto', padding: '8px 10px', fontSize: '12px' }}
                            value={currentTier}
                            onChange={(e) =>
                              setAdminTierChoice((prev) => ({
                                ...prev,
                                [ad.id]: e.target.value,
                              }))
                            }
                          >
                            {PROMO_TIERS.map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.en}
                              </option>
                            ))}
                          </select>

                          <button
                            className="qs-btn qs-btn-green"
                            onClick={() => handleApproveWithTier(ad)}
                          >
                            ✓ {ad.status === 'approved' ? 'Save Tier' : 'Approve'}
                          </button>

                          <button
                            className="qs-btn"
                            style={{ background: '#dc2626', color: '#fff' }}
                            onClick={() => handleDeleteAd(ad.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        )}
      </main>

      {/* Ad Details Modal */}
      {selectedAd && (
        <div
          className="qs-modal-backdrop"
          onClick={() => setSelectedAd(null)}
        >
          <div className="qs-modal" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '12px',
              }}
            >
              <span className="qs-badge-tier1">
                {isAr
                  ? getCategoryInfo(selectedAd.category).ar
                  : getCategoryInfo(selectedAd.category).en}
              </span>
              <button
                className="qs-icon-btn"
                onClick={() => setSelectedAd(null)}
              >
                ✕
              </button>
            </div>
            <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>
              {selectedAd.title}
            </h2>
            <p style={{ lineHeight: 1.6, marginBottom: '14px', opacity: 0.9 }}>
              {getCleanDescription(selectedAd.description)}
            </p>
            <div
              style={{
                padding: '12px',
                borderRadius: '10px',
                background: 'rgba(128,128,128,0.12)',
                marginBottom: '14px',
                fontSize: '13px',
              }}
            >
              <p>
                <strong>Location:</strong> {selectedAd.location}
              </p>
              <p>
                <strong>Contact:</strong> {selectedAd.poster_name}
              </p>
              <p>
                <strong>Phone:</strong> {selectedAd.phone}
              </p>
            </div>
            <a
              href={`tel:${selectedAd.phone}`}
              className="qs-btn qs-btn-green"
              style={{ width: '100%', padding: '12px' }}
            >
              📞 Call Now ({selectedAd.phone})
            </a>
          </div>
        </div>
      )}

      {/* Bottom App Navigation Bar */}
      <nav className="qs-bottom-nav">
        <div className="qs-bottom-inner">
          <button
            className={`qs-bnav-btn ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => navigateTo('home')}
          >
            <span>🏠</span>
            <span>{isAr ? 'الرئيسية' : 'Home'}</span>
          </button>

          <button
            className={`qs-bnav-btn ${activeTab === 'client_account' ? 'active' : ''}`}
            onClick={() => navigateTo('client_account')}
          >
            <span>👤</span>
            <span>{isAr ? 'حسابي' : 'My Ads'}</span>
          </button>

          <button
            className="qs-plus-fab"
            title="Add Ad"
            onClick={() => navigateTo('post')}
          >
            +
          </button>

          <button
            className={`qs-bnav-btn ${activeTab === 'admin' ? 'active' : ''}`}
            onClick={() => navigateTo('admin')}
          >
            <span>🛡️</span>
            <span>
              {isAr ? 'الإدارة' : 'Admin'}
              {pendingAds.length > 0 ? ` (${pendingAds.length})` : ''}
            </span>
          </button>

          <button
            className="qs-bnav-btn"
            onClick={() => setMenuOpen(true)}
          >
            <span>☰</span>
            <span>{isAr ? 'المزيد' : 'Menu'}</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
