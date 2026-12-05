import React, { useEffect, useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;

const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);
const ADMIN_EMAIL = "aggoni332@gmail.com";

export default function App() {
  const [view, setView] = useState("home"); // "home" | "submit" | "admin"
  const [approvedAds, setApprovedAds] = useState([]);
  const [pendingAds, setPendingAds] = useState([]);
  const [session, setSession] = useState(null);
  const [email, setEmail] = useState(ADMIN_EMAIL);
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    title: "",
    category: "Services",
    location: "Doha",
    phone: "",
    poster_name: "",
    description: "",
  });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session || null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession || null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  async function loadApprovedAds() {
    const { data, error } = await supabase
      .from("ads")
      .select("*")
      .eq("status", "approved")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setApprovedAds(data);
    }
  }

  async function loadPendingAds() {
    const { data, error } = await supabase
      .from("ads")
      .select("*")
      .eq("status", "pending")
      .order("created_at", { ascending: false });

    if (!error && data) {
      setPendingAds(data);
    }
  }

  useEffect(() => {
    loadApprovedAds();
  }, []);

  const isAdmin = session?.user?.email?.toLowerCase() === ADMIN_EMAIL;

  useEffect(() => {
    if (isAdmin) {
      loadPendingAds();
    } else {
      setPendingAds([]);
    }
  }, [isAdmin]);

  async function handleSubmitAd(e) {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    const { error } = await supabase.from("ads").insert([
      {
        title: form.title.trim(),
        category: form.category.trim(),
        location: form.location.trim(),
        phone: form.phone.trim(),
        poster_name: form.poster_name.trim(),
        description: form.description.trim(),
        status: "pending",
      },
    ]);

    setLoading(false);

    if (error) {
      setMessage("অ্যাড জমা দেওয়া যায়নি: " + error.message);
    } else {
      setForm({
        title: "",
        category: "Services",
        location: "Doha",
        phone: "",
        poster_name: "",
        description: "",
      });
      setMessage("আপনার অ্যাড জমা হয়েছে। অ্যাডমিন অ্যাপ্রুভ করলে লাইভ লিস্টিংয়ে দেখা যাবে।");
    }
  }

  async function handleAdminLogin(e) {
    e.preventDefault();
    setMessage("");

    if (email.trim().toLowerCase() !== ADMIN_EMAIL) {
      setMessage("শুধুমাত্র নির্ধারিত অ্যাডমিন ইমেইল দিয়ে লগইন করা যাবে।");
      return;
    }

    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (error) {
      setMessage("লগইন ব্যর্থ হয়েছে: " + error.message);
    } else {
      setPassword("");
      setMessage("অ্যাডমিন লগইন সফল হয়েছে।");
      loadPendingAds();
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setPendingAds([]);
    setMessage("লগআউট সম্পন্ন হয়েছে।");
  }

  async function handleApprove(id) {
    const { error } = await supabase
      .from("ads")
      .update({ status: "approved" })
      .eq("id", id);

    if (!error) {
      setMessage("অ্যাডটি অ্যাপ্রুভ করা হয়েছে।");
      loadPendingAds();
      loadApprovedAds();
    } else {
      setMessage("অ্যাপ্রুভ করতে সমস্যা হয়েছে: " + error.message);
    }
  }

  async function handleDelete(id) {
    const { error } = await supabase.from("ads").delete().eq("id", id);

    if (!error) {
      setMessage("অ্যাডটি ডিলিট করা হয়েছে।");
      loadPendingAds();
      loadApprovedAds();
    } else {
      setMessage("ডিলিট করতে সমস্যা হয়েছে: " + error.message);
    }
  }

  return (
    <div style={{ maxWidth: 920, margin: "0 auto", padding: 20, fontFamily: "sans-serif" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          borderBottom: "1px solid #e5e7eb",
          paddingBottom: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <h2 style={{ margin: 0 }}>Qatar Service</h2>
          <small style={{ color: "#6b7280" }}>All Qatar Services &amp; Classifieds in One Place</small>
        </div>

        <nav style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button onClick={() => setView("home")}>Home</button>
          <button onClick={() => setView("submit")}>Add Advertise</button>
          <button onClick={() => setView("admin")}>Admin Approval</button>
        </nav>
      </header>

      {message && (
        <div
          style={{
            padding: 12,
            marginBottom: 16,
            background: "#eff6ff",
            border: "1px solid #bfdbfe",
            borderRadius: 8,
          }}
        >
          {message}
        </div>
      )}

      {view === "home" && (
        <section>
          <h3>Approved Live Listings ({approvedAds.length})</h3>
          {approvedAds.length === 0 ? (
            <p>এখনো কোনো অ্যাপ্রুভড অ্যাড নেই।</p>
          ) : (
            approvedAds.map((ad) => (
              <div
                key={ad.id}
                style={{
                  border: "1px solid #e5e7eb",
                  padding: 14,
                  marginBottom: 12,
                  borderRadius: 8,
                }}
              >
                <h4 style={{ margin: "0 0 6px 0" }}>{ad.title}</h4>
                <p style={{ margin: "0 0 6px 0", color: "#4b5563" }}>
                  {ad.category} • {ad.location}
                </p>
                <p style={{ margin: "0 0 8px 0" }}>{ad.description}</p>
                <small>
                  Phone: {ad.phone}
                  {ad.poster_name ? ` | Posted by: ${ad.poster_name}` : ""}
                </small>
              </div>
            ))
          )}
        </section>
      )}

      {view === "submit" && (
        <section style={{ maxWidth: 520 }}>
          <h3>Submit New Advertisement</h3>
          <form onSubmit={handleSubmitAd} style={{ display: "grid", gap: 10 }}>
            <input
              type="text"
              placeholder="Service / Ad Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Category (e.g., Tiles, AC, Cleaning)"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Location in Qatar (e.g., Doha, Al Wakrah)"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Phone / WhatsApp Number"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Your Name (Optional)"
              value={form.poster_name}
              onChange={(e) => setForm({ ...form, poster_name: e.target.value })}
            />
            <textarea
              rows={4}
              placeholder="Write details about your service..."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? "Submitting..." : "Submit Ad"}
            </button>
          </form>
        </section>
      )}

      {view === "admin" && (
        <section>
          <h3>Admin Approval Panel</h3>

          {!isAdmin ? (
            <form onSubmit={handleAdminLogin} style={{ display: "grid", gap: 10, maxWidth: 420 }}>
              <input
                type="email"
                placeholder="Admin Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Admin Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit" disabled={loading}>
                {loading ? "Logging in..." : "Login as Admin"}
              </button>
            </form>
          ) : (
            <div>
              <div style={{ marginBottom: 16 }}>
                <span>
                  Logged in as: <strong>{session.user.email}</strong>
                </span>{" "}
                <button onClick={handleLogout}>Logout</button>
              </div>

              <h4>Pending Approval ({pendingAds.length})</h4>
              {pendingAds.length === 0 ? (
                <p>কোনো পেন্ডিং অ্যাড নেই।</p>
              ) : (
                pendingAds.map((ad) => (
                  <div
                    key={ad.id}
                    style={{
                      border: "1px solid #f59e0b",
                      padding: 14,
                      marginBottom: 12,
                      borderRadius: 8,
                    }}
                  >
                    <h4 style={{ margin: "0 0 6px 0" }}>{ad.title}</h4>
                    <p style={{ margin: "0 0 6px 0" }}>
                      {ad.category} • {ad.location} • {ad.phone}
                    </p>
                    <p style={{ margin: "0 0 10px 0" }}>{ad.description}</p>
                    <button onClick={() => handleApprove(ad.id)}>Approve</button>{" "}
                    <button onClick={() => handleDelete(ad.id)}>Delete</button>
                  </div>
                ))
              )}

              <h4 style={{ marginTop: 24 }}>Approved Listings ({approvedAds.length})</h4>
              {approvedAds.map((ad) => (
                <div
                  key={ad.id}
                  style={{
                    border: "1px solid #e5e7eb",
                    padding: 12,
                    marginBottom: 10,
                    borderRadius: 8,
                  }}
                >
                  <strong>{ad.title}</strong> — {ad.location} ({ad.phone})
                  <div style={{ marginTop: 8 }}>
                    <button onClick={() => handleDelete(ad.id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
