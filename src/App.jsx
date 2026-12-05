import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const ADMIN_EMAIL = 'aggoni332@gmail.com';

const CATEGORIES = [
  { id: 'all', en: 'All Services', ar: 'جميع الخدمات', icon: '🌐' },
  { id: 'construction', en: 'Construction & Tiles', ar: 'بلاط ومقاولات', icon: '🏗️' },
  { id: 'maintenance', en: 'AC & Maintenance', ar: 'تكييف وصيانة', icon: '🔧' },
  { id: 'cleaning', en: 'Cleaning & Moving', ar: 'تنظيف ونقل عفش', icon: '🧹' },
  { id: 'transport', en: 'Transport & Delivery', ar: 'نقل وتوصيل', icon: '🚚' },
  { id: 'electronics', en: 'IT & Electronics', ar: 'إلكترونيات وبرمجة', icon: '💻' },
  { id: 'other', en: 'Other Classifieds', ar: 'إعلانات أخرى', icon: '📌' },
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

export default function App() {
  const [lang, setLang] = useState('en');
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('All Qatar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAd, setSelectedAd] = useState(null);

  // Client profile state (stored locally for quick "My Submitted Ads" tracking)
  const [clientProfile, setClientProfile] = useState({
    name: 'Gias Uddin',
    phone: '',
    email: '',
  });
  const [submittedIds, setSubmittedIds] = useState([]);

  // Ad submission form state
  const [formData, setFormData] = useState({
    title: '',
    category: 'construction',
    location: 'Doha',
    phone: '',
    poster_name: 'Gias Uddin',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Admin auth state
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const isAr = lang === 'ar';

  useEffect(() => {
    try {
      const savedProfile = localStorage.getItem('qs_client_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setClientProfile((prev) => ({ ...prev, ...parsed }));
        if (parsed.name) {
          setFormData((prev) => ({ ...prev, poster_name: parsed.name }));
        }
        if (parsed.phone) {
          setFormData((prev) => ({ ...prev, phone: parsed.phone }));
        }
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
    }
    setLoading(false);
  }

  function saveClientProfile(updated) {
    setClientProfile(updated);
    try {
      localStorage.setItem('qs_client_profile', JSON.stringify(updated));
    } catch (_) {}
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

  async function handlePostSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    const posterName = formData.poster_name.trim() || clientProfile.name || 'Client';
    const posterPhone = formData.phone.trim();

    saveClientProfile({
      ...clientProfile,
      name: posterName,
      phone: posterPhone || clientProfile.phone,
    });

    const { data, error } = await supabase
      .from('ads')
      .insert([
        {
          title: formData.title.trim(),
          category: formData.category,
          location: formData.location,
          phone: posterPhone,
          poster_name: posterName,
          description: formData.description.trim(),
          status: 'pending',
        },
      ])
      .select();

    setSubmitting(false);

    if (error) {
      setSubmitMessage('Error: ' + error.message);
    } else {
      if (data && data[0]?.id) {
        recordSubmittedAdId(data[0].id);
      }
      setSubmitMessage(
        isAr
          ? 'تم إرسال إعلانك بنجاح! الحالة الحالية: قيد المراجعة (Pending) حتى موافقة الإدارة.'
          : 'Your ad has been submitted! Status is Pending until approved by the admin.'
      );
      setFormData({
        title: '',
        category: 'construction',
        location: 'Doha',
        phone: posterPhone,
        poster_name: posterName,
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

  async function handleApproveAd(id) {
    const { error } = await supabase
      .from('ads')
      .update({ status: 'approved' })
      .eq('id', id);

    if (!error) {
      fetchAds();
    } else {
      alert('Failed to approve: ' + error.message);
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

  const approvedAds = ads.filter((ad) => ad.status === 'approved');
  const pendingAds = ads.filter((ad) => ad.status === 'pending');

  const mySubmittedAds = ads.filter((ad) => {
    const matchesId = submittedIds.includes(ad.id);
    const matchesName =
      clientProfile.name &&
      ad.poster_name &&
      ad.poster_name.trim().toLowerCase() === clientProfile.name.trim().toLowerCase();
    const matchesPhone =
      clientProfile.phone &&
      ad.phone &&
      ad.phone.trim() === clientProfile.phone.trim();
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

  const isAdmin =
    session?.user?.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase();

  return (
    <div
      className={`qs-app ${darkMode ? 'qs-dark' : ''}`}
      dir={isAr ? 'rtl' : 'ltr'}
    >
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
        .qs-app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background: #f5f6f8;
          color: #1f2937;
          transition: background 0.2s, color 0.2s;
        }
        .qs-app.qs-dark {
          background: #111827;
          color: #f9fafb;
        }

        /* Top Ticker Bar */
        .qs-topbar {
          background: #580c23;
          color: #fff;
          font-size: 12px;
          padding: 6px 16px;
          border-bottom: 1px solid rgba(255,255,255,0.12);
        }
        .qs-topbar-inner {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }
        .qs-qatar-pill {
          background: #8a1538;
          color: #fbbf24;
          font-weight: 700;
          padding: 2px 8px;
          border-radius: 4px;
          letter-spacing: 0.5px;
        }

        /* Main Header */
        .qs-header {
          background: linear-gradient(135deg, #6b112c 0%, #8a1538 100%);
          color: #fff;
          position: sticky;
          top: 0;
          z-index: 50;
          box-shadow: 0 3px 12px rgba(0,0,0,0.18);
        }
        .qs-nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 12px 16px;
          display: flex;
          flex-wrap: wrap;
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
        .qs-logo-badge {
          background: #fff;
          color: #8a1538;
          font-weight: 900;
          padding: 7px 11px;
          border-radius: 9px;
          font-size: 18px;
          letter-spacing: -0.5px;
        }
        .qs-brand-text h1 { font-size: 20px; font-weight: 700; line-height: 1.1; }
        .qs-brand-text span {
          font-size: 11px;
          color: #fbbf24;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .qs-nav-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }
        .qs-btn {
          border: none;
          border-radius: 8px;
          padding: 8px 13px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .qs-btn-ghost {
          background: rgba(255,255,255,0.14);
          color: #fff;
        }
        .qs-btn-ghost:hover, .qs-btn-ghost.active {
          background: rgba(255,255,255,0.28);
        }
        .qs-btn-client {
          background: #e0f2fe;
          color: #0369a1;
        }
        .qs-btn-client.active {
          background: #bae6fd;
          outline: 2px solid #fff;
        }
        .qs-btn-gold {
          background: #f59e0b;
          color: #111827;
        }
        .qs-btn-gold:hover { background: #d97706; color: #fff; }
        .qs-btn-primary {
          background: #8a1538;
          color: #fff;
        }
        .qs-btn-primary:hover { background: #6b112c; }

        /* Hero Search */
        .qs-hero {
          background: #8a1538;
          color: #fff;
          padding: 18px 16px 28px;
          border-bottom: 4px solid #f59e0b;
        }
        .qs-hero-inner {
          max-width: 1200px;
          margin: 0 auto;
        }
        .qs-search-box {
          background: #fff;
          padding: 10px;
          border-radius: 12px;
          display: grid;
          grid-template-columns: 2fr 1fr auto;
          gap: 10px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.18);
        }
        @media (max-width: 768px) {
          .qs-search-box { grid-template-columns: 1fr; }
        }
        .qs-input, .qs-select, .qs-textarea {
          width: 100%;
          padding: 10px 12px;
          border: 1px solid #d1d5db;
          border-radius: 8px;
          font-size: 14px;
          color: #111827;
          background: #fff;
        }
        .qs-input:focus, .qs-select:focus, .qs-textarea:focus {
          outline: none;
          border-color: #8a1538;
        }

        /* Main Container */
        .qs-main {
          max-width: 1200px;
          width: 100%;
          margin: 0 auto;
          padding: 20px 16px 48px;
          flex: 1;
        }
        .qs-categories {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          padding-bottom: 12px;
          margin-bottom: 20px;
        }
        .qs-cat-pill {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 999px;
          padding: 8px 16px;
          font-size: 13px;
          font-weight: 600;
          color: #374151;
          cursor: pointer;
          white-space: nowrap;
          display: flex;
          align-items: center;
          gap: 6px;
          transition: all 0.2s;
        }
        .qs-dark .qs-cat-pill {
          background: #1f2937;
          border-color: #374151;
          color: #e5e7eb;
        }
        .qs-cat-pill:hover { border-color: #8a1538; color: #8a1538; }
        .qs-cat-pill.active {
          background: #8a1538;
          color: #fff;
          border-color: #8a1538;
        }

        .qs-section-bar {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 16px;
        }
        .qs-section-bar h2 { font-size: 19px; font-weight: 700; }
        .qs-count-badge {
          background: #fce7f3;
          color: #8a1538;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
        }

        /* Cards Grid */
        .qs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 18px;
        }
        .qs-card {
          background: #fff;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid #e5e7eb;
          box-shadow: 0 2px 6px rgba(0,0,0,0.04);
          display: flex;
          flex-direction: column;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .qs-dark .qs-card {
          background: #1f2937;
          border-color: #374151;
        }
        .qs-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(0,0,0,0.1);
        }
        .qs-card-banner {
          height: 112px;
          background: linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid #f3e8ff;
        }
        .qs-dark .qs-card-banner {
          background: linear-gradient(135deg, #2d1220 0%, #3f152b 100%);
          border-bottom-color: #4b1833;
        }
        .qs-card-icon {
          font-size: 40px;
          background: #fff;
          width: 62px;
          height: 62px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(138, 21, 56, 0.12);
        }
        .qs-dark .qs-card-icon { background: #111827; }
        .qs-card-tag {
          background: #8a1538;
          color: #fff;
          font-size: 11px;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 6px;
        }
        .qs-card-body {
          padding: 16px;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .qs-card-title { font-size: 16px; font-weight: 700; line-height: 1.35; }
        .qs-card-desc {
          font-size: 13px;
          color: #4b5563;
          line-height: 1.5;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }
        .qs-dark .qs-card-desc { color: #d1d5db; }
        .qs-card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
          padding-top: 8px;
          border-top: 1px dashed #e5e7eb;
        }
        .qs-dark .qs-card-meta {
          color: #9ca3af;
          border-top-color: #374151;
        }
        .qs-card-footer {
          padding: 12px 16px;
          background: #f9fafb;
          border-top: 1px solid #e5e7eb;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .qs-dark .qs-card-footer {
          background: #111827;
          border-top-color: #374151;
        }
        .qs-call-btn {
          background: #16a34a;
          color: #fff;
          text-decoration: none;
          text-align: center;
          padding: 8px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
        }
        .qs-call-btn:hover { background: #15803d; }
        .qs-details-btn {
          background: #fff;
          color: #8a1538;
          border: 1px solid #8a1538;
          padding: 8px;
          border-radius: 8px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }
        .qs-dark .qs-details-btn {
          background: #1f2937;
          color: #f9a8d4;
          border-color: #f472b6;
        }

        /* Panels & Profiles */
        .qs-panel {
          background: #fff;
          max-width: 720px;
          margin: 0 auto;
          padding: 24px;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 14px rgba(0,0,0,0.05);
        }
        .qs-dark .qs-panel {
          background: #1f2937;
          border-color: #374151;
        }
        .qs-profile-card {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 14px;
          padding: 20px;
          margin-bottom: 18px;
        }
        .qs-dark .qs-profile-card {
          background: #1f2937;
          border-color: #374151;
        }
        .qs-submitted-item {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .qs-dark .qs-submitted-item {
          background: #1f2937;
          border-color: #374151;
        }
        .qs-form-group { margin-bottom: 14px; }
        .qs-form-group label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 6px;
        }
        .qs-alert {
          padding: 12px;
          border-radius: 8px;
          margin-bottom: 16px;
          font-size: 14px;
          background: #ecfdf5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }
        .qs-alert-err {
          background: #fef2f2;
          color: #991b1b;
          border-color: #fecaca;
        }
        .qs-admin-row {
          background: #fff;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          padding: 16px;
          margin-bottom: 12px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .qs-dark .qs-admin-row {
          background: #1f2937;
          border-color: #374151;
        }
        .qs-badge-pending {
          background: #fef3c7;
          color: #92400e;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }
        .qs-badge-approved {
          background: #d1fae5;
          color: #065f46;
          padding: 4px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
        }

        /* Modal */
        .qs-modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.55);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          z-index: 100;
        }
        .qs-modal {
          background: #fff;
          color: #1f2937;
          max-width: 520px;
          width: 100%;
          border-radius: 14px;
          padding: 24px;
          box-shadow: 0 20px 35px rgba(0,0,0,0.25);
        }
        .qs-footer {
          background: #111827;
          color: #9ca3af;
          text-align: center;
          padding: 18px;
          font-size: 13px;
        }
      `}</style>

      {/* Top Info Bar */}
      <div className="qs-topbar">
        <div className="qs-topbar-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="qs-qatar-pill">QATAR</span>
            <span>
              {isAr
                ? 'بوابة خدمات قطر — خدمات، عقارات، سيارات، وظائف والمزيد'
                : 'Qatar Service Portal — Services, Real Estate, Vehicles, Jobs & More'}
            </span>
          </div>
          <button
            className="qs-btn"
            style={{
              background: '#fff',
              color: '#111827',
              padding: '3px 10px',
              fontSize: '11px',
            }}
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? 'LIGHT' : 'DARK'}
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="qs-header">
        <div className="qs-nav-container">
          <div className="qs-brand" onClick={() => setActiveTab('home')}>
            <div className="qs-logo-badge">QS</div>
            <div className="qs-brand-text">
              <h1>Qatar Service</h1>
              <span>QATAR MARKETPLACE</span>
            </div>
          </div>

          <div className="qs-nav-actions">
            <button
              className={`qs-btn qs-btn-ghost ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              {isAr ? 'الرئيسية' : 'Home'}
            </button>

            <button
              className={`qs-btn qs-btn-client ${activeTab === 'client' ? 'active' : ''}`}
              onClick={() => setActiveTab('client')}
            >
              👤 {clientProfile.name || (isAr ? 'حساب العميل' : 'Client Profile')}
            </button>

            <button
              className={`qs-btn qs-btn-ghost ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              🛡️ {isAr ? 'الإدارة' : 'Admin Profile'}
              {pendingAds.length > 0 && ` (${pendingAds.length})`}
            </button>

            <button
              className="qs-btn qs-btn-ghost"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
            >
              🌐 {isAr ? 'English' : 'العربية'}
            </button>

            <button
              className="qs-btn qs-btn-gold"
              onClick={() => setActiveTab('post')}
            >
              + {isAr ? 'أضف إعلانك' : 'Add Advertise'}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Search on Home */}
      {activeTab === 'home' && (
        <section className="qs-hero">
          <div className="qs-hero-inner">
            <div className="qs-search-box">
              <input
                type="text"
                className="qs-input"
                placeholder={
                  isAr
                    ? 'ابحث عن خدمة، مقاول، صيانة، نقل...'
                    : 'Search for tiles, AC repair, cleaning, transport...'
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
              <button className="qs-btn qs-btn-gold" onClick={fetchAds}>
                🔍 {isAr ? 'بحث' : 'Search'}
              </button>
            </div>
          </div>
        </section>
      )}

      <main className="qs-main">
        {/* HOME TAB */}
        {activeTab === 'home' && (
          <>
            <div className="qs-categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  className={`qs-cat-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>{cat.icon}</span>
                  <span>{isAr ? cat.ar : cat.en}</span>
                </button>
              ))}
            </div>

            <div className="qs-section-bar">
              <h2>
                {isAr ? 'الإعلانات المعتمدة' : 'Approved Live Listings'}
              </h2>
              <span className="qs-count-badge">
                {filteredAds.length} {isAr ? 'إعلان' : 'Ads'}
              </span>
            </div>

            {loading ? (
              <p>{isAr ? 'جاري التحميل...' : 'Loading listings...'}</p>
            ) : filteredAds.length === 0 ? (
              <div className="qs-panel" style={{ textAlign: 'center' }}>
                <p style={{ marginBottom: '12px', color: '#6b7280' }}>
                  {isAr
                    ? 'لا توجد إعلانات معتمدة حالياً.'
                    : 'No approved ads match your current filter.'}
                </p>
                <button
                  className="qs-btn qs-btn-primary"
                  onClick={() => setActiveTab('post')}
                >
                  + {isAr ? 'أضف أول إعلان' : 'Post an Ad Now'}
                </button>
              </div>
            ) : (
              <div className="qs-grid">
                {filteredAds.map((ad) => {
                  const catInfo = getCategoryInfo(ad.category);
                  return (
                    <article key={ad.id} className="qs-card">
                      <div className="qs-card-banner">
                        <div className="qs-card-icon">{catInfo.icon}</div>
                        <span className="qs-card-tag">
                          {isAr ? catInfo.ar : catInfo.en}
                        </span>
                      </div>

                      <div className="qs-card-body">
                        <h3 className="qs-card-title">{ad.title}</h3>
                        <p className="qs-card-desc">{ad.description}</p>
                        <div className="qs-card-meta">
                          <span>📍 {ad.location || 'Doha'}</span>
                          <span>👤 {ad.poster_name || 'Verified'}</span>
                        </div>
                      </div>

                      <div className="qs-card-footer">
                        <a href={`tel:${ad.phone}`} className="qs-call-btn">
                          📞 {ad.phone}
                        </a>
                        <button
                          className="qs-details-btn"
                          onClick={() => setSelectedAd(ad)}
                        >
                          {isAr ? 'التفاصيل' : 'View Details'}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}

        {/* CLIENT PROFILE TAB */}
        {activeTab === 'client' && (
          <div>
            <div className="qs-section-bar">
              <div>
                <h2>
                  {isAr ? 'إعلاناتي المرسلة' : 'My Submitted Ads'}
                </h2>
                <p style={{ fontSize: '13px', color: '#6b7280' }}>
                  {clientProfile.name || 'Client'}
                  {clientProfile.phone ? ` (${clientProfile.phone})` : ''}
                </p>
              </div>
              <button
                className="qs-btn qs-btn-primary"
                onClick={() => setActiveTab('home')}
              >
                {isAr ? 'الرئيسية' : 'Home'}
              </button>
            </div>

            <div className="qs-profile-card">
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '12px',
                  alignItems: 'end',
                }}
              >
                <div className="qs-form-group" style={{ marginBottom: 0 }}>
                  <label>{isAr ? 'اسم العميل' : 'Client Name'}</label>
                  <input
                    className="qs-input"
                    value={clientProfile.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      saveClientProfile({ ...clientProfile, name: val });
                      setFormData((prev) => ({ ...prev, poster_name: val }));
                    }}
                  />
                </div>
                <div className="qs-form-group" style={{ marginBottom: 0 }}>
                  <label>{isAr ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input
                    className="qs-input"
                    placeholder="+974 XXXXXXXX"
                    value={clientProfile.phone}
                    onChange={(e) => {
                      const val = e.target.value;
                      saveClientProfile({ ...clientProfile, phone: val });
                      setFormData((prev) => ({ ...prev, phone: val }));
                    }}
                  />
                </div>
                <button
                  className="qs-btn qs-btn-gold"
                  style={{ justifyContent: 'center', padding: '10px' }}
                  onClick={() => setActiveTab('post')}
                >
                  + {isAr ? 'إضافة إعلان جديد' : 'Add New Ad'}
                </button>
              </div>
            </div>

            {mySubmittedAds.length === 0 ? (
              <div className="qs-panel" style={{ textAlign: 'center' }}>
                <p style={{ color: '#6b7280', marginBottom: '12px' }}>
                  {isAr
                    ? 'لم تقم بإرسال أي إعلانات بعد.'
                    : 'No submitted ads found for this profile yet.'}
                </p>
                <button
                  className="qs-btn qs-btn-primary"
                  onClick={() => setActiveTab('post')}
                >
                  + {isAr ? 'أضف إعلانك الآن' : 'Post Your First Ad'}
                </button>
              </div>
            ) : (
              mySubmittedAds.map((ad) => {
                const catInfo = getCategoryInfo(ad.category);
                return (
                  <div key={ad.id} className="qs-submitted-item">
                    <div>
                      <strong style={{ fontSize: '16px', display: 'block', marginBottom: '4px' }}>
                        {ad.title}
                      </strong>
                      <span style={{ fontSize: '13px', color: '#6b7280' }}>
                        {isAr ? catInfo.ar : catInfo.en} • {ad.location} • {ad.phone}
                      </span>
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

        {/* POST NEW AD TAB */}
        {activeTab === 'post' && (
          <div className="qs-panel">
            <h2 style={{ marginBottom: '16px', color: '#8a1538' }}>
              {isAr ? 'إضافة إعلان جديد' : 'Post a New Service Ad'}
            </h2>

            {submitMessage && (
              <div
                className={`qs-alert ${submitMessage.startsWith('Error') ? 'qs-alert-err' : ''}`}
              >
                {submitMessage}
              </div>
            )}

            <form onSubmit={handlePostSubmit}>
              <div className="qs-form-group">
                <label>{isAr ? 'عنوان الإعلان *' : 'Ad Title *'}</label>
                <input
                  required
                  className="qs-input"
                  placeholder="e.g., Tiles & Interlock Installation"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div className="qs-form-group">
                <label>{isAr ? 'القسم *' : 'Category *'}</label>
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

              <div className="qs-form-group">
                <label>{isAr ? 'المنطقة في قطر *' : 'Location in Qatar *'}</label>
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

              <div className="qs-form-group">
                <label>
                  {isAr ? 'رقم الجوال / واتساب *' : 'Phone / WhatsApp Number *'}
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

              <div className="qs-form-group">
                <label>{isAr ? 'اسم المعلن *' : 'Your Name / Company *'}</label>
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

              <div className="qs-form-group">
                <label>{isAr ? 'تفاصيل الخدمة *' : 'Service Description *'}</label>
                <textarea
                  required
                  rows="4"
                  className="qs-textarea"
                  placeholder="Describe your service, experience, and areas covered..."
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="qs-btn qs-btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '12px' }}
              >
                {submitting
                  ? 'Submitting...'
                  : isAr
                    ? 'إرسال الإعلان للمراجعة'
                    : 'Submit Ad for Approval'}
              </button>
            </form>
          </div>
        )}

        {/* ADMIN PROFILE TAB */}
        {activeTab === 'admin' && (
          <div>
            {!session || !isAdmin ? (
              <div className="qs-panel" style={{ maxWidth: '420px' }}>
                <h2 style={{ marginBottom: '8px', color: '#8a1538' }}>
                  Single Admin Approval Panel
                </h2>
                <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '14px' }}>
                  Sign in with {ADMIN_EMAIL} to review pending ads.
                </p>
                {authError && (
                  <div className="qs-alert qs-alert-err">{authError}</div>
                )}
                <form onSubmit={handleAdminLogin}>
                  <div className="qs-form-group">
                    <label>Admin Email</label>
                    <input
                      type="email"
                      required
                      className="qs-input"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>
                  <div className="qs-form-group">
                    <label>Password</label>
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
                    className="qs-btn qs-btn-primary"
                    style={{ width: '100%', justifyContent: 'center' }}
                  >
                    {authLoading ? 'Signing in...' : 'Login as Admin'}
                  </button>
                </form>
              </div>
            ) : (
              <div>
                <div className="qs-profile-card">
                  <div
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                    }}
                  >
                    <div>
                      <h2 style={{ color: '#8a1538', marginBottom: '4px' }}>
                        Single Admin Approval Panel
                      </h2>
                      <p style={{ fontSize: '13px', color: '#6b7280' }}>
                        Admin: <strong>{session.user.email}</strong> • Pending:{' '}
                        <strong>{pendingAds.length}</strong> • Approved:{' '}
                        <strong>{approvedAds.length}</strong>
                      </p>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        className="qs-btn qs-btn-ghost"
                        style={{ background: '#374151', color: '#fff' }}
                        onClick={fetchAds}
                      >
                        ↻ Refresh
                      </button>
                      <button
                        className="qs-btn qs-btn-primary"
                        onClick={handleLogout}
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>

                {ads.length === 0 ? (
                  <div className="qs-panel" style={{ textAlign: 'center' }}>
                    <p style={{ color: '#6b7280' }}>
                      No ads in database right now.
                    </p>
                  </div>
                ) : (
                  ads.map((ad) => (
                    <div key={ad.id} className="qs-admin-row">
                      <div style={{ flex: 1, minWidth: '240px' }}>
                        <div
                          style={{
                            display: 'flex',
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
                          <strong>{ad.title}</strong>
                        </div>
                        <p style={{ fontSize: '13px', color: '#4b5563', marginBottom: '4px' }}>
                          {ad.description}
                        </p>
                        <small style={{ color: '#6b7280' }}>
                          📍 {ad.location} | 📞 {ad.phone} | 👤 {ad.poster_name}
                        </small>
                      </div>

                      <div style={{ display: 'flex', gap: '8px' }}>
                        {ad.status !== 'approved' && (
                          <button
                            className="qs-btn"
                            style={{ background: '#16a34a', color: '#fff' }}
                            onClick={() => handleApproveAd(ad.id)}
                          >
                            ✓ Approve
                          </button>
                        )}
                        <button
                          className="qs-btn"
                          style={{ background: '#dc2626', color: '#fff' }}
                          onClick={() => handleDeleteAd(ad.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))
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
                marginBottom: '12px',
              }}
            >
              <span className="qs-card-tag">
                {getCategoryInfo(selectedAd.category).en}
              </span>
              <button
                style={{
                  border: 'none',
                  background: 'none',
                  fontSize: '18px',
                  cursor: 'pointer',
                }}
                onClick={() => setSelectedAd(null)}
              >
                ✕
              </button>
            </div>
            <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>
              {selectedAd.title}
            </h2>
            <p
              style={{
                color: '#374151',
                lineHeight: '1.6',
                marginBottom: '16px',
              }}
            >
              {selectedAd.description}
            </p>
            <div
              style={{
                background: '#f9fafb',
                padding: '12px',
                borderRadius: '8px',
                marginBottom: '16px',
                fontSize: '14px',
              }}
            >
              <p>
                <strong>Location:</strong> {selectedAd.location}
              </p>
              <p>
                <strong>Contact Person:</strong> {selectedAd.poster_name}
              </p>
              <p>
                <strong>Phone:</strong> {selectedAd.phone}
              </p>
            </div>
            <a
              href={`tel:${selectedAd.phone}`}
              className="qs-call-btn"
              style={{ display: 'block', padding: '12px' }}
            >
              📞 Call Now ({selectedAd.phone})
            </a>
          </div>
        </div>
      )}

      <footer className="qs-footer">
        © {new Date().getFullYear()} Qatar Service — Doha, Qatar. All Rights Reserved.
      </footer>
    </div>
  );
}
