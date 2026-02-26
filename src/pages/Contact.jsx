import { useState } from "react";

const WHATSAPP_NUMBER = "254715975579";
const WHATSAPP_MSG =
  "Hello Spike Expeditions! I have a question about your rally tours.";

const FAQS = [
  {
    q: "When is the WRC Safari Rally in Naivasha?",
    a: "The WRC Safari Rally Kenya typically takes place in June/July each year. Check the WRC calendar for the exact dates of the upcoming season. We run trips for every edition!",
  },
  {
    q: "How early should I book?",
    a: "We recommend booking at least 2–4 weeks in advance to guarantee your spot. Our trips fill up fast, especially the VIP packages!",
  },
  {
    q: "What is included in the price?",
    a: "All packages include return transport from your pickup point, snacks, and water. Higher packages add photography, premium positions, entertainment, and more.",
  },
  {
    q: "Can I bring my family or kids?",
    a: "Absolutely! The Safari Rally is a family-friendly experience. We accommodate children and families. Just let us know when booking.",
  },
  {
    q: "What are the pickup times?",
    a: "We typically depart very early in the morning (around 4–5am) to reach Naivasha in time for the first stages. Exact times are confirmed closer to the event.",
  },
  {
    q: "Is payment required upfront?",
    a: "A deposit is required to confirm your booking. We accept M-Pesa, bank transfer, and other mobile payment options. Full payment before departure.",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-20 min-h-screen" style={{ background: "#f8f5f0" }}>
      <style>{`
        .c-bebas  { font-family:'Bebas Neue',sans-serif; letter-spacing:0.06em; }
        .c-script { font-family:'Dancing Script',cursive; }
        .c-body   { font-family:'Nunito',sans-serif; }

        .ccard { background:#fff; border-radius:20px; border:1.5px solid #e5e0d8; transition:all 0.25s ease; box-shadow:0 2px 12px rgba(0,0,0,0.05); }
        .ccard:hover { transform:translateY(-4px); box-shadow:0 16px 48px rgba(0,0,0,0.10); }

        .cinput { width:100%; background:#f8f5f0; border:1.5px solid #e5e0d8; border-radius:10px; padding:10px 14px; font-family:'Nunito',sans-serif; font-size:14px; color:#1c1917; outline:none; transition:border-color 0.2s ease; box-sizing:border-box; }
        .cinput:focus { border-color:#f97316; background:#fff; }
        .cinput::placeholder { color:#a8a29e; }

        .c-btn-orange { background:#f97316; color:#fff; border:none; border-radius:10px; padding:12px 24px; font-family:'Bebas Neue',sans-serif; font-size:16px; letter-spacing:0.1em; cursor:pointer; transition:all 0.2s ease; width:100%; }
        .c-btn-orange:hover { background:#ea580c; transform:translateY(-1px); box-shadow:0 8px 24px rgba(249,115,22,0.35); }

        .faq-item { background:#fff; border:1.5px solid #e5e0d8; border-radius:14px; overflow:hidden; margin-bottom:10px; }
        .faq-q { width:100%; display:flex; justify-content:space-between; align-items:center; padding:16px 20px; text-align:left; background:transparent; border:none; cursor:pointer; transition:background 0.2s; }
        .faq-q:hover { background:#fff7ed; }
        .faq-icon { width:28px; height:28px; border-radius:50%; background:#fff3e8; border:1.5px solid #f97316; display:flex; align-items:center; justify-content:center; color:#f97316; font-size:18px; font-weight:700; flex-shrink:0; transition:transform 0.3s ease, background 0.2s ease; }
        .faq-icon.open { transform:rotate(45deg); background:#f97316; color:#fff; }
        .faq-body { overflow:hidden; transition:max-height 0.35s ease; }

        .pickup-chip { background:#fff; border:1.5px solid #e5e0d8; border-radius:16px; padding:22px 16px; text-align:center; transition:all 0.2s ease; cursor:default; }
        .pickup-chip:hover { transform:translateY(-3px); box-shadow:0 8px 24px rgba(0,0,0,0.08); }

        .orange-rule { height:4px; border-radius:99px; background:linear-gradient(90deg,#f97316,#fb923c,#22c55e); }

        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.45s ease forwards; opacity:0; }
      `}</style>

      {/* ── HERO ── */}
      <section
        className="relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#fff7ed 0%,#ecfdf5 50%,#fffbeb 100%)",
          borderBottom: "1px solid #e5e0d8",
        }}>
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle,#f97316 1px,transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />
        <div
          className="c-bebas absolute right-[-1%] top-1/2 -translate-y-1/2 select-none pointer-events-none leading-none opacity-[0.05]"
          style={{ fontSize: "clamp(90px,16vw,200px)", color: "#f97316" }}>
          CONTACT
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
          <div className="orange-rule w-16 mx-auto mb-6" />
          <p className="c-script text-3xl mb-1" style={{ color: "#f97316" }}>
            Let's Talk
          </p>
          <h1
            className="c-bebas leading-none"
            style={{ fontSize: "clamp(56px,9vw,120px)", color: "#1c1917" }}>
            GET IN&nbsp;<span style={{ color: "#f97316" }}>TOUCH</span>
          </h1>
          <p
            className="c-body text-lg mt-4 max-w-xl mx-auto"
            style={{ color: "#78716c", lineHeight: 1.7 }}>
            Have questions? Want to book? We're here to help — reach us via any
            channel below.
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
        {/* ── CONTACT METHOD CARDS — 3 COLUMN GRID ── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12 mb-14">
          {[
            {
              icon: <WhatsAppSVG size={32} color="#25D366" />,
              badge: "#25D366",
              badgeBg: "#e8fdf0",
              label: "WhatsApp Us",
              value: "+254 715 975 579",
              desc: "Fastest response — we reply instantly.",
              href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`,
              external: true,
            },
            {
              icon: <PhoneSVG size={32} color="#f97316" />,
              badge: "#f97316",
              badgeBg: "#fff7ed",
              label: "Call Us",
              value: "+254 715 975 579",
              desc: "Mon–Sat, 8 am–8 pm EAT.",
              href: "tel:+254715975579",
              external: false,
            },
            {
              icon: <GlobeSVG size={32} color="#16a34a" />,
              badge: "#16a34a",
              badgeBg: "#f0fdf4",
              label: "Follow Us",
              value: "@spiketours",
              desc: "Updates on rally dates and special offers.",
              href: "#",
              external: false,
            },
          ].map((c, i) => (
            <a
              key={i}
              href={c.href}
              target={c.external ? "_blank" : undefined}
              rel={c.external ? "noopener noreferrer" : undefined}
              className="ccard p-7 block fade-up"
              style={{ animationDelay: `${i * 100}ms`, textDecoration: "none" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = c.badge;
                e.currentTarget.style.transform = "translateY(-4px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#e5e0d8";
                e.currentTarget.style.transform = "translateY(0)";
              }}>
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: c.badgeBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 20,
                }}>
                {c.icon}
              </div>
              <div
                className="c-bebas"
                style={{
                  fontSize: 11,
                  letterSpacing: "0.12em",
                  color: "#a8a29e",
                  marginBottom: 4,
                }}>
                {c.label}
              </div>
              <div
                className="c-bebas"
                style={{
                  fontSize: 20,
                  color: "#1c1917",
                  letterSpacing: "0.04em",
                  marginBottom: 8,
                }}>
                {c.value}
              </div>
              <div
                className="c-body"
                style={{ fontSize: 14, color: "#78716c", lineHeight: 1.6 }}>
                {c.desc}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  marginTop: 16,
                  color: c.badge,
                }}>
                <span
                  className="c-bebas"
                  style={{ fontSize: 11, letterSpacing: "0.1em" }}>
                  Reach Out
                </span>
                <span style={{ fontSize: 14 }}>→</span>
              </div>
            </a>
          ))}
        </div>

        <div className="orange-rule w-24 mx-auto mb-14" />

        {/* ── FORM + FAQ ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Form */}
          <div
            className="ccard p-8"
            style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}>
              <div
                style={{
                  width: 5,
                  height: 32,
                  borderRadius: 99,
                  background: "#f97316",
                  flexShrink: 0,
                }}
              />
              <div>
                <h2
                  className="c-bebas"
                  style={{ fontSize: 26, color: "#1c1917", lineHeight: 1 }}>
                  Send Us a Message
                </h2>
                <p
                  className="c-body"
                  style={{ fontSize: 13, color: "#a8a29e", marginTop: 2 }}>
                  We'll reply within 24 hours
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
                  ✉️
                </div>
                <h3
                  className="c-bebas"
                  style={{ fontSize: 32, color: "#1c1917", marginBottom: 8 }}>
                  Message Sent!
                </h3>
                <p
                  className="c-body"
                  style={{ color: "#78716c", marginBottom: 24 }}>
                  Thank you! We'll be in touch soon.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="c-btn-orange"
                  style={{ maxWidth: 200, margin: "0 auto", display: "block" }}>
                  Send Another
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
                  <FInput
                    label="Full Name *"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    required
                  />
                  <FInput
                    label="Phone Number *"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="07XX XXX XXX"
                    required
                  />
                </div>
                <div style={{ marginBottom: 12 }}>
                  <FInput
                    label="Email Address"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@email.com"
                  />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <label
                    className="c-bebas"
                    style={{
                      display: "block",
                      fontSize: 11,
                      letterSpacing: "0.1em",
                      color: "#78716c",
                      marginBottom: 6,
                    }}>
                    MESSAGE *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Your message or enquiry..."
                    className="cinput"
                    style={{ resize: "none" }}
                  />
                </div>
                <button
                  type="submit"
                  className="c-btn-orange"
                  style={{ marginBottom: 16 }}>
                  Send Message →
                </button>
                <div style={{ textAlign: "center" }}>
                  <p
                    className="c-body"
                    style={{ fontSize: 13, color: "#a8a29e" }}>
                    Or message us instantly on
                  </p>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      color: "#25D366",
                      fontFamily: "Nunito,sans-serif",
                      fontSize: 13,
                      fontWeight: 700,
                      textDecoration: "none",
                      marginTop: 4,
                    }}>
                    <WhatsAppSVG size={16} color="#25D366" /> WhatsApp — +254
                    715 975 579
                  </a>
                </div>
              </form>
            )}
          </div>

          {/* FAQ */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 24,
              }}>
              <div
                style={{
                  width: 5,
                  height: 32,
                  borderRadius: 99,
                  background: "#22c55e",
                  flexShrink: 0,
                }}
              />
              <div>
                <h2
                  className="c-bebas"
                  style={{ fontSize: 26, color: "#1c1917", lineHeight: 1 }}>
                  Frequently Asked Questions
                </h2>
                <p
                  className="c-body"
                  style={{ fontSize: 13, color: "#a8a29e", marginTop: 2 }}>
                  Quick answers to common queries
                </p>
              </div>
            </div>
            {FAQS.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>

        {/* ── PICKUP LOCATIONS — 4 COLUMN GRID ── */}
        <div
          className="ccard mt-16 p-8 sm:p-10"
          style={{ boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <p className="c-script" style={{ fontSize: 26, color: "#f97316" }}>
              We Come To You
            </p>
            <h2
              className="c-bebas"
              style={{ fontSize: 40, color: "#1c1917", lineHeight: 1.1 }}>
              PICKUP LOCATIONS
            </h2>
            <p
              className="c-body"
              style={{ fontSize: 14, color: "#78716c", marginTop: 6 }}>
              Four convenient stops across the Rift Valley region
            </p>
            <div
              className="orange-rule"
              style={{ width: 64, margin: "16px auto 0" }}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: 16,
            }}>
            {[
              {
                name: "Kericho",
                icon: "🍵",
                desc: "Tea City · Main Stop",
                accent: "#f97316",
              },
              {
                name: "Kaplong",
                icon: "🌄",
                desc: "Scenic Highlands",
                accent: "#16a34a",
              },
              {
                name: "Litein",
                icon: "🌿",
                desc: "Garden Town",
                accent: "#0ea5e9",
              },
              {
                name: "Bomet",
                icon: "🏞️",
                desc: "County Capital",
                accent: "#8b5cf6",
              },
            ].map((loc) => (
              <div
                key={loc.name}
                className="pickup-chip"
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = loc.accent;
                  e.currentTarget.style.boxShadow = `0 8px 24px ${loc.accent}22`;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#e5e0d8";
                  e.currentTarget.style.boxShadow = "none";
                }}>
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 16,
                    background: loc.accent + "18",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 12px",
                    fontSize: 28,
                  }}>
                  {loc.icon}
                </div>
                <div
                  className="c-bebas"
                  style={{
                    fontSize: 22,
                    color: "#1c1917",
                    letterSpacing: "0.05em",
                  }}>
                  {loc.name}
                </div>
                <div
                  className="c-body"
                  style={{ fontSize: 12, color: "#a8a29e", marginTop: 4 }}>
                  {loc.desc}
                </div>
                <div
                  style={{
                    width: 28,
                    height: 3,
                    borderRadius: 99,
                    background: loc.accent,
                    margin: "10px auto 0",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Note */}
          <div
            style={{
              marginTop: 24,
              borderRadius: 14,
              padding: "16px 20px",
              textAlign: "center",
              background: "#fff7ed",
              border: "1.5px dashed #f97316",
            }}>
            <p className="c-body" style={{ fontSize: 14, color: "#78716c" }}>
              📍 Not near a pickup point?&nbsp;
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#f97316",
                  fontWeight: 700,
                  textDecoration: "none",
                }}>
                Contact us on WhatsApp
              </a>
              &nbsp;— we may arrange a custom pickup just for you.
            </p>
          </div>
        </div>

        {/* ── BOTTOM CTA ── */}
        <div
          style={{
            marginTop: 40,
            borderRadius: 24,
            padding: "48px 32px",
            textAlign: "center",
            background: "linear-gradient(135deg,#1c0800,#0a1a00)",
            position: "relative",
            overflow: "hidden",
          }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 0.07,
              backgroundImage:
                "radial-gradient(circle,#f97316 1px,transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <div style={{ position: "relative" }}>
            <h2
              className="c-bebas"
              style={{
                fontSize: "clamp(32px,5vw,60px)",
                color: "#fff",
                lineHeight: 1.1,
                marginBottom: 12,
              }}>
              READY TO JOIN THE RALLY?
            </h2>
            <p
              className="c-body"
              style={{
                color: "rgba(255,255,255,0.6)",
                fontSize: 16,
                marginBottom: 28,
                maxWidth: 480,
                margin: "0 auto 28px",
              }}>
              Don't miss out on the most thrilling rally experience in East
              Africa. Book your spot today!
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap",
              }}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hello! I would like to book a Spike Expeditions Rally tour.")}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#25D366",
                  color: "#fff",
                  padding: "14px 28px",
                  borderRadius: 12,
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 16,
                  letterSpacing: "0.1em",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#1ebe5d")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#25D366")
                }>
                <WhatsAppSVG size={18} color="#fff" /> Book via WhatsApp
              </a>
              <a
                href="/booking"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: "#f97316",
                  color: "#fff",
                  padding: "14px 28px",
                  borderRadius: 12,
                  fontFamily: "'Bebas Neue',sans-serif",
                  fontSize: 16,
                  letterSpacing: "0.1em",
                  textDecoration: "none",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#ea580c")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "#f97316")
                }>
                📅 Book via Website
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Sub-components ── */

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <button className="faq-q" onClick={() => setOpen(!open)}>
        <span
          className="c-body"
          style={{
            color: "#1c1917",
            fontSize: 14,
            fontWeight: 600,
            lineHeight: 1.5,
            paddingRight: 12,
          }}>
          {q}
        </span>
        <span className={`faq-icon ${open ? "open" : ""}`}>+</span>
      </button>
      <div className="faq-body" style={{ maxHeight: open ? "200px" : "0" }}>
        <p
          className="c-body"
          style={{
            padding: "0 20px 18px",
            fontSize: 14,
            color: "#78716c",
            lineHeight: 1.7,
          }}>
          {a}
        </p>
      </div>
    </div>
  );
}

function FInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}) {
  return (
    <div>
      <label
        className="c-bebas"
        style={{
          display: "block",
          fontSize: 11,
          letterSpacing: "0.1em",
          color: "#78716c",
          marginBottom: 6,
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
        className="cinput"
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

function PhoneSVG({ size = 24, color = "currentColor" }) {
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
      <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 7V5z" />
    </svg>
  );
}

function GlobeSVG({ size = 24, color = "currentColor" }) {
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
      <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}
