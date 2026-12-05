import React, { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

const ADMIN_EMAIL = 'aggoni332@gmail.com';

const CATEGORIES = [
  { id: 'all', en: 'All Services', ar: 'جميع الخدمات', icon: '🌐' },
  { id: 'construction', en: 'Tiles & Construction', ar: 'بلاط ومقاولات', icon: '🏗️' },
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
  const [lang, setLang] = useState('en'); // 'en' | 'ar'
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'post' | 'admin'
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('All Qatar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAd, setSelectedAd] = useState(null);

  // Post Ad Form
  const [formData, setFormData] = useState({
    title: '',
    category: 'construction',
    location: 'Doha',
    phone: '',
    poster_name: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  // Admin Auth
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const isAr = lang === 'ar';

  useEffect(() => {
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

  async function handlePostSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMessage('');

    const { error } = await supabase.from('ads').insert([
      {
        title: formData.title.trim(),
        category: formData.category,
        location: formData.location,
        phone: formData.phone.trim(),
        poster_name: formData.poster_name.trim(),
        description: formData.description.trim(),
        status: 'pending',
      },
    ]);

    setSubmitting(false);

    if (error) {
      setSubmitMessage('Error: ' + error.message);
    } else {
      setSubmitMessage(
        isAr
          ? 'تم إرسال إعلانك بنجاح! سيظهر بعد موافقة الإدارة.'
          : 'Your ad has been submitted! It will go live after admin approval.'
      );
      setFormData({
        title: '',
        category: 'construction',
        location: 'Doha',
        phone: '',
        poster_name: '',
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
    <div className="qs-app" dir={isAr ? 'rtl' : 'ltr'}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background: #f3f4f6; color: #1f2937; }
        .qs-app { min-height: 100vh; display: flex; flex-direction: column; }

        /* Top Navbar - Mazad Qatar Maroon & Gold Theme */
        .qs-header {
          background: linear-gradient(135deg, #6b112c 0%, #8a1538 100%);
          color: #fff;
          position: sticky;
          top: 0;
          z-index: 50;
          box-shadow: 0 2px 10px rgba(0,0,0,0.15);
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
          font-weight: 800;
          padding: 6px 10px;
          border-radius: 8px;
          font-size: 18px;
          letter-spacing: -0.5px;
        }
        .qs-brand-text h1 { font-size: 20px; font-weight: 700; line-height: 1.1; }
        .qs-brand-text span { font-size: 12px; color: #f3d1dc; }

        .qs-nav-actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
        }
        .qs-btn {
          border: none;
          border-radius: 8px;
          padding: 8px 14px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .qs-btn-ghost {
          background: rgba(255,255,255,0.12);
          color: #fff;
        }
        .qs-btn-ghost:hover, .qs-btn-ghost.active {
          background: rgba(255,255,255,0.28);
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

        /* Hero & Search Bar */
        .qs-hero {
          background: #8a1538;
          color: #fff;
          padding: 20px 16px 32px;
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

        /* Category Strip */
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
        .qs-cat-pill:hover { border-color: #8a1538; color: #8a1538; }
        .qs-cat-pill.active {
          background: #8a1538;
          color: #fff;
          border-color: #8a1538;
        }

        /* Section Header */
        .qs-section-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 16px;
        }
        .qs-section-bar h2 { font-size: 18px; font-weight: 700; color: #111827; }
        .qs-count-badge {
          background: #fce7f3;
          color: #8a1538;
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 700;
        }

        /* Mazad-Style Card Grid */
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
        .qs-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 22px rgba(0,0,0,0.1);
        }
        .qs-card-banner {
          height: 115px;
          background: linear-gradient(135deg, #fdf2f8 0%, #fce7f3 100%);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px;
          border-bottom: 1px solid #f3e8ff;
          position: relative;
        }
        .qs-card-icon {
          font-size: 42px;
          background: #fff;
          width: 64px;
          height: 64px;
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(138, 21, 56, 0.12);
        }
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
        .qs-card-title {
          font-size: 16px;
          font-weight: 700;
          color: #111827;
          line-height: 1.35;
        }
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
        .qs-card-meta {
          display: flex;
          justify-content: space-between;
          font-size: 12px;
          color: #6b7280;
          padding-top: 8px;
          border-top: 1px dashed #e5e7eb;
        }
        .qs-card-footer {
          padding: 12px 16px;
          background: #f9fafb;
          border-top: 1px solid #e5e7eb;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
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
        .qs-details-btn:hover { background: #fdf2f8; }

        /* Forms & Admin Cards */
        .qs-panel {
          background: #fff;
          max-width: 650px;
          margin: 0 auto;
          padding: 24px;
          border-radius: 14px;
          border: 1px solid #e5e7eb;
          box-shadow: 0 4px 14px rgba(0,0,0,0.05);
        }
        .qs-form-group { margin-bottom: 14px; }
        .qs-form-group label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          margin-bottom: 6px;
          color: #374151;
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
        .qs-badge-pending {
          background: #fef3c7;
          color: #92400e;
          padding: 3px 8px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 700;
        }
        .qs-badge-approved {
          background: #d1fae5;
          color: #065f46;
          padding: 3px 8px;
          border-radius: 6px;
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

      {/* Top Navigation */}
      <header className="qs-header">
        <div className="qs-nav-container">
          <div className="qs-brand" onClick={() => setActiveTab('home')}>
            <div className="qs-logo-badge">QS</div>
            <div className="qs-brand-text">
              <h1>Qatar Service</h1>
              <span>
                {isAr
                  ? 'منصة الخدمات والإعلانات في قطر'
                  : 'All Qatar Services & Classifieds in One Place'}
              </span>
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
              className="qs-btn qs-btn-gold"
              onClick={() => setActiveTab('post')}
            >
              + {isAr ? 'أضف إعلانك' : 'Add Advertise'}
            </button>

            <button
              className={`qs-btn qs-btn-ghost ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              {isAr ? 'لوحة الإدارة' : 'Admin Approval'}
              {pendingAds.length > 0 && ` (${pendingAds.length})`}
            </button>

            <button
              className="qs-btn qs-btn-ghost"
              onClick={() => setLang(isAr ? 'en' : 'ar')}
            >
              {isAr ? 'English' : 'العربية'}
            </button>
          </div>
        </div>
      </header>

      {/* Search & Location Filter Hero (Shown on Home) */}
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

      {/* Main Content */}
      <main className="qs-main">
        {activeTab === 'home' && (
          <>
            {/* Mazad-style Category Pills */}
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
                    ? 'لا توجد إعلانات في هذا القسم حالياً.'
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

        {/* Post Ad Form */}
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
                  placeholder="e.g., Professional Tiles & Interlock Installation"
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
                  placeholder="e.g., Al-Doha Technical Services"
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

        {/* Admin Panel */}
        {activeTab === 'admin' && (
          <div>
            {!session || !isAdmin ? (
              <div className="qs-panel" style={{ maxWidth: '420px' }}>
                <h2 style={{ marginBottom: '14px', color: '#8a1538' }}>
                  Admin Login
                </h2>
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
                <div className="qs-section-bar">
                  <h2>
                    Admin Dashboard ({session.user.email}) — Pending:{' '}
                    {pendingAds.length} | Approved: {approvedAds.length}
                  </h2>
                  <button className="qs-btn qs-btn-primary" onClick={handleLogout}>
                    Logout
                  </button>
                </div>

                {ads.length === 0 ? (
                  <p>No ads in database yet.</p>
                ) : (
                  ads.map((ad) => (
                    <div key={ad.id} className="qs-admin-row">
                      <div style={{ flex: 1, minWidth: '240px' }}>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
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
                        <p style={{ fontSize: '13px', color: '#4b5563' }}>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <span className="qs-card-tag">
                {getCategoryInfo(selectedAd.category).en}
              </span>
              <button
                style={{ border: 'none', background: 'none', fontSize: '18px', cursor: 'pointer' }}
                onClick={() => setSelectedAd(null)}
              >
                ✕
              </button>
            </div>
            <h2 style={{ fontSize: '20px', marginBottom: '10px' }}>
              {selectedAd.title}
            </h2>
            <p style={{ color: '#374151', lineHeight: '1.6', marginBottom: '16px' }}>
              {selectedAd.description}
            </p>
            <div style={{ background: '#f9fafb', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px' }}>
              <p><strong>Location:</strong> {selectedAd.location}</p>
              <p><strong>Contact Person:</strong> {selectedAd.poster_name}</p>
              <p><strong>Phone:</strong> {selectedAd.phone}</p>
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
