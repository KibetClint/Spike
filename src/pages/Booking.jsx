import { useState } from "react";

const WHATSAPP_NUMBER = "254715975579";

const PACKAGES = [
  {
    name: "Standard Rally",
    tag: "Great Start",
    price: "KES 2,500",
    emoji: "🏎️",
    accent: "#f97316",
    accentBg: "#fff7ed",
    highlight: false,
    features: [
      "Return transport (pick up & drop)",
      "Snacks & water included",
      "Rally stage access",
      "WhatsApp trip support",
    ],
  },
  {
    name: "Rally Pro",
    tag: "Most Popular",
    price: "KES 3,500",
    emoji: "🔥",
    accent: "#16a34a",
    accentBg: "#f0fdf4",
    highlight: true,
    features: [
      "Everything in Standard",
      "Free photography session",
      "Premium viewing position",
      "Entertainment package",
      "Rally merchandise gift",
    ],
  },
  {
    name: "VIP Edition",
    tag: "Ultimate Experience",
    price: "KES 5,000",
    emoji: "👑",
    accent: "#8b5cf6",
    accentBg: "#f5f3ff",
    highlight: false,
    features: [
      "Everything in Rally Pro",
      "Premium lunch pack",
      "VIP stage access pass",
      "Dedicated guide",
      "Printed photo album",
      "Priority pickup slot",
    ],
  },
];

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickup: "",
    package: "",
    guests: "1",
    date: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleWhatsApp = () => {
    const msg = `Hello Spike Expeditions! I'd like to book a rally trip.\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email || "N/A"}\n*Pickup Point:* ${form.pickup}\n*Package:* ${form.package}\n*Guests:* ${form.guests}\n*Date:* ${form.date || "Flexible"}\n*Notes:* ${form.notes || "None"}\n\nPlease confirm availability. Thank you!`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20 min-h-screen" style={{ background: "#f8f5f0" }}>
      <style>{`
        .bk-bebas  { font-family:'Bebas Neue',sans-serif; letter-spacing:0.06em; }
        .bk-script { font-family:'Dancing Script',cursive; }
        .bk-body   { font-family:'Nunito',sans-serif; }

        .orange-rule { height:4px; border-radius:99px; background:linear-gradient(90deg,#f97316,#fb923c,#22c55e); }

        /* Package card */
        .pkg-card { background:#fff; border-radius:24px; border:2px solid #e5e0d8; padding:32px 28px; transition:all 0.3s ease; position:relative; cursor:pointer; display:flex; flex-direction:column; box-shadow:0 2px 12px rgba(0,0,0,0.05); }
        .pkg-card:hover { transform:translateY(-6px); box-shadow:0 20px 60px rgba(0,0,0,0.12); }
        .pkg-card.selected { transform:translateY(-6px); }

        /* Check icon */
        .check-circle { width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin-top:1px; }

        /* Form card */
        .form-card { background:#fff; border-radius:20px; border:1.5px solid #e5e0d8; padding:32px; box-shadow:0 2px 12px rgba(0,0,0,0.05); }

        /* Input */
        .bk-input { width:100%; background:#f8f5f0; border:1.5px solid #e5e0d8; border-radius:10px; padding:10px 14px; font-family:'Nunito',sans-serif; font-size:14px; color:#1c1917; outline:none; transition:border-color 0.2s ease; box-sizing:border-box; }
        .bk-input:focus { border-color:#f97316; background:#fff; }
        .bk-input::placeholder { color:#a8a29e; }
        select.bk-input { background-color:#f8f5f0; cursor:pointer; }

        /* Buttons */
        .btn-wa   { display:inline-flex; align-items:center; justify-content:center; gap:8px; background:#25D366; color:#fff; border:none; border-radius:12px; padding:14px 20px; font-family:'Bebas Neue',sans-serif; font-size:15px; letter-spacing:0.08em; cursor:pointer; transition:all 0.2s ease; width:100%; }
        .btn-wa:hover { background:#1ebe5d; transform:translateY(-1px); box-shadow:0 8px 24px rgba(37,211,102,0.35); }
        .btn-web  { display:inline-flex; align-items:center; justify-content:center; gap:8px; background:#f97316; color:#fff; border:none; border-radius:12px; padding:14px 20px; font-family:'Bebas Neue',sans-serif; font-size:15px; letter-spacing:0.08em; cursor:pointer; transition:all 0.2s ease; width:100%; }
        .btn-web:hover { background:#ea580c; transform:translateY(-1px); box-shadow:0 8px 24px rgba(249,115,22,0.35); }

        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.45s ease forwards; opacity:0; }
      `}</style>

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#fff7ed 0%,#f0fdf4 50%,#fffbeb 100%)",
          borderBottom: "1px solid #e5e0d8",
        }}>
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle,#f97316 1px,transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="bk-bebas absolute right-0 top-1/2 -translate-y-1/2 select-none pointer-events-none leading-none opacity-[0.05]"
          style={{ fontSize: "clamp(80px,14vw,180px)", color: "#f97316" }}>
          BOOKING
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div
            className="orange-rule"
            style={{ width: 64, margin: "0 auto 24px" }}
          />
          <p
            className="bk-script"
            style={{
              fontSize: 28,
              color: "#f97316",
              display: "block",
              marginBottom: 4,
            }}>
            Secure Your Spot
          </p>
          <h1
            className="bk-bebas leading-none"
            style={{ fontSize: "clamp(56px,9vw,120px)", color: "#1c1917" }}>
            BOOK YOUR&nbsp;<span style={{ color: "#f97316" }}>TRIP</span>
          </h1>
          <p
            className="bk-body"
            style={{
              fontSize: 16,
              color: "#78716c",
              marginTop: 16,
              maxWidth: 520,
              margin: "16px auto 0",
              lineHeight: 1.7,
            }}>
            Choose your package, fill in your details, and secure your rally
            experience — two ways to book!
          </p>
        </div>
        <svg
          viewBox="0 0 1440 40"
          className="w-full block"
          preserveAspectRatio="none"
          style={{ marginBottom: "-1px" }}>
          <path d="M0,20C360,40 1080,0 1440,20L1440,40L0,40Z" fill="#f8f5f0" />
        </svg>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-28">
        {/* ── PACKAGES — 3 COLUMN GRID ── */}
        <div style={{ marginTop: 48, marginBottom: 56 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <p className="bk-script" style={{ fontSize: 22, color: "#f97316" }}>
              Pick Your Adventure
            </p>
            <h2
              className="bk-bebas"
              style={{
                fontSize: "clamp(32px,5vw,56px)",
                color: "#1c1917",
                lineHeight: 1,
              }}>
              CHOOSE YOUR PACKAGE
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: 20,
            }}>
            {PACKAGES.map((pkg, i) => (
              <div
                key={pkg.name}
                className={`pkg-card fade-up ${form.package === pkg.name ? "selected" : ""}`}
                style={{
                  animationDelay: `${i * 100}ms`,
                  borderColor:
                    form.package === pkg.name
                      ? pkg.accent
                      : pkg.highlight
                        ? pkg.accent
                        : "#e5e0d8",
                  boxShadow:
                    form.package === pkg.name
                      ? `0 20px 60px ${pkg.accent}30`
                      : pkg.highlight
                        ? `0 8px 32px ${pkg.accent}18`
                        : undefined,
                }}
                onClick={() => setForm((f) => ({ ...f, package: pkg.name }))}>
                {/* Popular badge */}
                {pkg.highlight && (
                  <div
                    style={{
                      position: "absolute",
                      top: -14,
                      left: "50%",
                      transform: "translateX(-50%)",
                      background: pkg.accent,
                      color: "#fff",
                      fontFamily: "'Bebas Neue',sans-serif",
                      fontSize: 12,
                      letterSpacing: "0.1em",
                      padding: "4px 16px",
                      borderRadius: 99,
                      whiteSpace: "nowrap",
                      boxShadow: `0 4px 12px ${pkg.accent}50`,
                    }}>
                    ★ {pkg.tag}
                  </div>
                )}

                {/* Emoji in coloured circle */}
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 20,
                    background: pkg.accentBg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 34,
                    marginBottom: 16,
                    border: `2px solid ${pkg.accent}25`,
                  }}>
                  {pkg.emoji}
                </div>

                {/* Tag (non-highlight) */}
                {!pkg.highlight && (
                  <div
                    className="bk-bebas"
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.12em",
                      color: pkg.accent,
                      marginBottom: 4,
                    }}>
                    {pkg.tag.toUpperCase()}
                  </div>
                )}

                <h3
                  className="bk-bebas"
                  style={{
                    fontSize: 26,
                    color: "#1c1917",
                    lineHeight: 1,
                    marginBottom: 4,
                  }}>
                  {pkg.name}
                </h3>
                <div
                  className="bk-bebas"
                  style={{
                    fontSize: 32,
                    color: pkg.accent,
                    marginBottom: 20,
                    letterSpacing: "0.02em",
                  }}>
                  {pkg.price}
                </div>

                {/* Divider */}
                <div
                  style={{
                    height: 2,
                    borderRadius: 99,
                    background: pkg.accentBg,
                    marginBottom: 20,
                  }}
                />

                {/* Features */}
                <ul
                  style={{ listStyle: "none", padding: 0, margin: 0, flex: 1 }}>
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 10,
                        marginBottom: 10,
                      }}>
                      <div
                        className="check-circle"
                        style={{ background: pkg.accentBg }}>
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 12 12"
                          fill="none">
                          <path
                            d="M2 6l3 3 5-5"
                            stroke={pkg.accent}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </div>
                      <span
                        className="bk-body"
                        style={{
                          fontSize: 13,
                          color: "#57534e",
                          lineHeight: 1.5,
                        }}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Select indicator */}
                <div
                  style={{
                    marginTop: 20,
                    padding: "10px 16px",
                    borderRadius: 10,
                    textAlign: "center",
                    background:
                      form.package === pkg.name ? pkg.accent : pkg.accentBg,
                    color: form.package === pkg.name ? "#fff" : pkg.accent,
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 14,
                    letterSpacing: "0.1em",
                    transition: "all 0.2s ease",
                  }}>
                  {form.package === pkg.name ? "✓ SELECTED" : "SELECT PACKAGE"}
                </div>
              </div>
            ))}
          </div>
          {/* Mobile: stack note */}
          <p
            className="bk-body"
            style={{
              textAlign: "center",
              fontSize: 13,
              color: "#a8a29e",
              marginTop: 16,
            }}>
            Tap a card above to select your package, then fill in your details
            below.
          </p>
        </div>

        <div
          className="orange-rule"
          style={{ maxWidth: 96, margin: "0 auto 56px" }}
        />

        {/* ── BOOKING FORMS — 2 COLUMN ── */}
        <div
          style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* WhatsApp Booking */}
          <div className="form-card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginBottom: 24,
              }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "#e8fdf0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                <WhatsAppSVG size={26} color="#25D366" />
              </div>
              <div>
                <h3
                  className="bk-bebas"
                  style={{ fontSize: 22, color: "#1c1917", lineHeight: 1 }}>
                  Book via WhatsApp
                </h3>
                <p
                  className="bk-body"
                  style={{ fontSize: 13, color: "#a8a29e", marginTop: 2 }}>
                  Quick & direct — we respond instantly
                </p>
              </div>
            </div>

            <div
              style={{
                background: "#f0fdf4",
                border: "1px solid #bbf7d0",
                borderRadius: 12,
                padding: "12px 16px",
                marginBottom: 20,
              }}>
              <p className="bk-body" style={{ fontSize: 13, color: "#166534" }}>
                📱 Fill in the details below and we'll auto-generate your
                WhatsApp message. Just hit send!
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 12,
              }}>
              <BKInput
                label="Your Name *"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                required
              />
              <BKInput
                label="Phone Number *"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="07XX XXX XXX"
                required
              />
            </div>
            <div style={{ marginBottom: 12 }}>
              <BKSelect
                label="Pickup Point"
                name="pickup"
                value={form.pickup}
                onChange={handleChange}
                options={["Kericho", "Kaplong", "Litein", "Bomet"]}
              />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 12,
                marginBottom: 12,
              }}>
              <BKInput
                label="Guests"
                name="guests"
                type="number"
                value={form.guests}
                onChange={handleChange}
                min="1"
                max="20"
              />
              <BKInput
                label="Preferred Date"
                name="date"
                type="date"
                value={form.date}
                onChange={handleChange}
              />
            </div>
            <div style={{ marginBottom: 20 }}>
              <BKTextarea
                label="Notes (optional)"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Any special requests?"
              />
            </div>
            <button className="btn-wa" onClick={handleWhatsApp}>
              <WhatsAppSVG size={18} color="#fff" /> Send WhatsApp Booking
            </button>
          </div>

          {/* Website Booking */}
          <div className="form-card">
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginBottom: 24,
              }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "#fff7ed",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}>
                <CalSVG size={26} color="#f97316" />
              </div>
              <div>
                <h3
                  className="bk-bebas"
                  style={{ fontSize: 22, color: "#1c1917", lineHeight: 1 }}>
                  Book via Website
                </h3>
                <p
                  className="bk-body"
                  style={{ fontSize: 13, color: "#a8a29e", marginTop: 2 }}>
                  Submit a request — we'll call you back
                </p>
              </div>
            </div>

            {submitted ? (
              <div style={{ textAlign: "center", padding: "48px 0" }}>
                <div
                  style={{
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "#fff7ed",
                    border: "2px solid #f97316",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: 36,
                  }}>
                  🎉
                </div>
                <h3
                  className="bk-bebas"
                  style={{ fontSize: 28, color: "#1c1917", marginBottom: 8 }}>
                  Booking Request Sent!
                </h3>
                <p
                  className="bk-body"
                  style={{
                    color: "#78716c",
                    fontSize: 14,
                    marginBottom: 24,
                    lineHeight: 1.6,
                  }}>
                  We've received your request and will contact you within 24
                  hours to confirm your booking.
                </p>
                <button
                  className="btn-web"
                  style={{ maxWidth: 200, margin: "0 auto" }}
                  onClick={() => setSubmitted(false)}>
                  Make Another Booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                    marginBottom: 12,
                  }}>
                  <BKInput
                    label="Full Name *"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    required
                  />
                  <BKInput
                    label="Phone Number *"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="07XX XXX XXX"
                    required
                  />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <BKInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@email.com"
                  />
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                    marginBottom: 12,
                  }}>
                  <BKSelect
                    label="Pickup Point *"
                    name="pickup"
                    value={form.pickup}
                    onChange={handleChange}
                    options={["Kericho", "Kaplong", "Litein", "Bomet"]}
                    required
                  />
                  <BKInput
                    label="Guests *"
                    name="guests"
                    type="number"
                    value={form.guests}
                    onChange={handleChange}
                    min="1"
                    max="20"
                    required
                  />
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 12,
                    marginBottom: 12,
                  }}>
                  <BKSelect
                    label="Package *"
                    name="package"
                    value={form.package}
                    onChange={handleChange}
                    options={["Standard Rally", "Rally Pro", "VIP Edition"]}
                    required
                  />
                  <BKInput
                    label="Preferred Date"
                    name="date"
                    type="date"
                    value={form.date}
                    onChange={handleChange}
                  />
                </div>
                <div style={{ marginBottom: 20 }}>
                  <BKTextarea
                    label="Notes (optional)"
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Any special requests?"
                  />
                </div>
                <button type="submit" className="btn-web">
                  📅 Submit Booking Request
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Phone fallback */}
        <div style={{ textAlign: "center", marginTop: 24 }}>
          <p className="bk-body" style={{ fontSize: 14, color: "#a8a29e" }}>
            Prefer to call? Reach us at&nbsp;
            <a
              href="tel:+254715975579"
              style={{
                color: "#f97316",
                fontWeight: 700,
                textDecoration: "none",
              }}>
              +254 715 975 579
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ── Shared form sub-components ── */
function BKInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  min,
  max,
}) {
  return (
    <div>
      <label
        className="bk-bebas"
        style={{
          display: "block",
          fontSize: 10,
          letterSpacing: "0.12em",
          color: "#78716c",
          marginBottom: 5,
        }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        max={max}
        className="bk-input"
      />
    </div>
  );
}
function BKSelect({ label, name, value, onChange, options, required }) {
  return (
    <div>
      <label
        className="bk-bebas"
        style={{
          display: "block",
          fontSize: 10,
          letterSpacing: "0.12em",
          color: "#78716c",
          marginBottom: 5,
        }}>
        {label}
      </label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="bk-input">
        <option value="">Select...</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
function BKTextarea({ label, name, value, onChange, placeholder }) {
  return (
    <div>
      <label
        className="bk-bebas"
        style={{
          display: "block",
          fontSize: 10,
          letterSpacing: "0.12em",
          color: "#78716c",
          marginBottom: 5,
        }}>
        {label}
      </label>
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={3}
        className="bk-input"
        style={{ resize: "none" }}
      />
    </div>
  );
}

function WhatsAppSVG({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} fill={color} viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function CalSVG({ size = 24, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}
