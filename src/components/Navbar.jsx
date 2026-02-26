import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const WHATSAPP_NUMBER = "254715975579";
const WHATSAPP_MSG =
  "Hello! I would like to book a Spike Expeditions Rally tour.";

const navLinks = [
  { label: "Home", path: "/", icon: "🏠", emoji: "🏠" },
  { label: "About", path: "/about", icon: "ℹ️", emoji: "ℹ️" },
  { label: "Gallery", path: "/gallery", icon: "📸", emoji: "📸" },
  { label: "Booking", path: "/booking", icon: "🗓️", emoji: "🗓️" },
  { label: "Contact", path: "/contact", icon: "📞", emoji: "📞" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [sideOpen, setSideOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 900);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close sidebar on route change
  useEffect(() => {
    setSideOpen(false);
  }, [pathname]);

  // Lock body scroll when sidebar open
  useEffect(() => {
    document.body.style.overflow = sideOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [sideOpen]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Oswald:wght@500;600;700&family=Nunito:wght@400;600;700&display=swap');

        @keyframes nbSpin    { to { transform: rotate(360deg); } }
        @keyframes nbShimmer { 0%{background-position:200% center;} 100%{background-position:-200% center;} }
        @keyframes sideSlide { from{opacity:0;transform:translateX(-16px);} to{opacity:1;transform:translateX(0);} }

        .nb-spin { animation: nbSpin 10s linear infinite; }

        .nb-wordmark {
          font-family: 'Bebas Neue', sans-serif;
          font-size: 21px; letter-spacing: 0.18em; display: block; line-height: 1;
          background: linear-gradient(90deg,#f97316 0%,#fbbf24 45%,#f97316 85%);
          background-size: 200% auto;
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: nbShimmer 3s linear infinite;
        }

        /* Desktop nav links */
        .nb-link {
          font-family: 'Oswald', sans-serif; font-weight: 600;
          font-size: 13px; letter-spacing: 0.12em; text-transform: uppercase;
          padding: 7px 12px; border-radius: 10px;
          color: #44403c; text-decoration: none;
          transition: all 0.2s ease; white-space: nowrap; position: relative;
        }
        .nb-link::after {
          content: ''; position: absolute; bottom: 3px; left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: 16px; height: 2.5px; background: #f97316;
          border-radius: 99px;
          transition: transform 0.25s cubic-bezier(0.34,1.56,0.64,1);
        }
        .nb-link:hover, .nb-link.nb-active { color:#f97316; background:rgba(249,115,22,0.08); }
        .nb-link:hover::after, .nb-link.nb-active::after { transform:translateX(-50%) scaleX(1); }

        /* Desktop CTA buttons */
        .nb-wa {
          font-family:'Oswald',sans-serif; font-weight:600;
          font-size:12px; letter-spacing:0.1em; text-transform:uppercase;
          color:#15803d; border:2px solid #bbf7d0; border-radius:11px;
          padding:7px 13px; text-decoration:none; background:transparent;
          display:inline-flex; align-items:center; gap:6px;
          transition:all 0.2s ease; white-space:nowrap;
        }
        .nb-wa:hover { background:#f0fdf4; border-color:#4ade80; transform:translateY(-1px); }

        .nb-book {
          font-family:'Oswald',sans-serif; font-weight:700;
          font-size:12px; letter-spacing:0.1em; text-transform:uppercase;
          color:#fff; background:#f97316; border-radius:11px;
          padding:9px 18px; text-decoration:none; overflow:hidden;
          display:inline-flex; align-items:center; gap:6px;
          box-shadow:0 4px 14px rgba(249,115,22,0.35);
          transition:all 0.2s ease; white-space:nowrap; position:relative;
        }
        .nb-book:hover { background:#ea580c; transform:translateY(-1px); box-shadow:0 6px 20px rgba(249,115,22,0.45); }
        .nb-book::before {
          content:''; position:absolute; top:0; left:-100%;
          width:100%; height:100%; background:rgba(255,255,255,0.18);
          transform:skewX(-20deg); transition:left 0.35s ease;
        }
        .nb-book:hover::before { left:120%; }

        /* ── SIDEBAR LINK ── */
        .sb-link {
          display: flex; align-items: center; gap: 14px;
          padding: 14px 18px; border-radius: 16px;
          text-decoration: none; transition: all 0.2s ease;
          font-family: 'Oswald', sans-serif; font-weight: 600;
          font-size: 16px; letter-spacing: 0.1em; text-transform: uppercase;
          color: #44403c; position: relative; overflow: hidden;
          animation: sideSlide 0.35s ease forwards; opacity: 0;
        }
        .sb-link.sb-active {
          background: linear-gradient(135deg,#f97316,#fb923c);
          color: #fff;
          box-shadow: 0 6px 20px rgba(249,115,22,0.35);
        }
        .sb-link:not(.sb-active):hover {
          background: #fff7ed; color: #f97316;
          transform: translateX(4px);
        }
        .sb-link .sb-icon {
          width: 42px; height: 42px; border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          font-size: 20px; flex-shrink: 0; transition: all 0.2s ease;
        }
        .sb-link.sb-active .sb-icon { background: rgba(255,255,255,0.25); }
        .sb-link:not(.sb-active) .sb-icon { background: #f5f0eb; }
        .sb-link:not(.sb-active):hover .sb-icon { background: #fde8d4; }
        .sb-link .sb-arrow { margin-left: auto; opacity: 0; transition: opacity 0.2s ease; }
        .sb-link.sb-active .sb-arrow { opacity: 0.8; }
        .sb-link:not(.sb-active):hover .sb-arrow { opacity: 0.5; }
      `}</style>

      {/* ══════════════════════════════════════════
           TOP NAVBAR (always visible)
      ══════════════════════════════════════════ */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          background: scrolled
            ? "rgba(255,255,255,0.98)"
            : "rgba(255,255,255,0.92)",
          backdropFilter: "blur(20px)",
          boxShadow: scrolled
            ? "0 4px 28px rgba(249,115,22,0.10)"
            : "0 1px 0 rgba(0,0,0,0.06)",
          transition: "all 0.4s ease",
        }}>
        {/* Accent bar */}
        <div
          style={{
            height: 3,
            background: "linear-gradient(90deg,#f97316,#fb923c,#22c55e)",
          }}
        />

        <div
          style={{
            maxWidth: 1280,
            margin: "0 auto",
            padding: scrolled ? "8px 24px" : "10px 24px",
            display: "flex",
            alignItems: "center",
            gap: 4,
            transition: "padding 0.4s ease",
          }}>
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              textDecoration: "none",
              flexShrink: 0,
            }}>
            <div
              style={{
                position: "relative",
                width: 42,
                height: 42,
                flexShrink: 0,
              }}>
              <svg
                className="nb-spin"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
                viewBox="0 0 44 44"
                fill="none">
                <circle
                  cx="22"
                  cy="22"
                  r="20"
                  stroke="#fed7aa"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 6,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg,#fb923c,#ea580c)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(249,115,22,0.35)",
                }}>
                <span
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    color: "#fff",
                    fontSize: 13,
                    letterSpacing: "0.08em",
                  }}>
                  SE
                </span>
              </div>
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#22c55e",
                  border: "2px solid #fff",
                }}
              />
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                lineHeight: 1,
              }}>
              <span className="nb-wordmark">SPIKE</span>
              <span
                style={{
                  fontFamily: "'Oswald',sans-serif",
                  fontSize: 9.5,
                  letterSpacing: "0.38em",
                  color: "#a8a29e",
                  textTransform: "uppercase",
                  marginTop: 2,
                }}>
                Expeditions
              </span>
            </div>
          </Link>

          {/* Desktop links — hidden on mobile */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 2,
                flex: 1,
                justifyContent: "center",
              }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`nb-link${pathname === link.path ? " nb-active" : ""}`}>
                  {link.label}
                </Link>
              ))}
            </div>
          )}

          {/* Desktop CTAs */}
          {!isMobile && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                flexShrink: 0,
              }}>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="nb-wa">
                <WhatsAppSVG size={14} color="#22c55e" /> WhatsApp
              </a>
              <Link to="/booking" className="nb-book">
                <CalSVG size={14} color="#fff" /> Book Now
              </Link>
            </div>
          )}

          {/* Hamburger — mobile only */}
          {isMobile && (
            <button
              onClick={() => setSideOpen(true)}
              aria-label="Open menu"
              style={{
                marginLeft: "auto",
                flexShrink: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 5,
                width: 42,
                height: 42,
                borderRadius: 13,
                cursor: "pointer",
                border: "2px solid #fde8d4",
                background: "#fff7ed",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#f97316";
                e.currentTarget.style.background = "#fde8d4";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "#fde8d4";
                e.currentTarget.style.background = "#fff7ed";
              }}>
              <span
                style={{
                  display: "block",
                  width: 18,
                  height: 2,
                  borderRadius: 99,
                  background: "#78350f",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 14,
                  height: 2,
                  borderRadius: 99,
                  background: "#f97316",
                }}
              />
              <span
                style={{
                  display: "block",
                  width: 18,
                  height: 2,
                  borderRadius: 99,
                  background: "#78350f",
                }}
              />
            </button>
          )}
        </div>
      </nav>

      {/* ══════════════════════════════════════════
           MOBILE SIDEBAR
      ══════════════════════════════════════════ */}

      {/* Dark overlay */}
      <div
        onClick={() => setSideOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 60,
          background: "rgba(15,5,0,0.55)",
          backdropFilter: "blur(6px)",
          transition: "opacity 0.35s ease",
          opacity: sideOpen ? 1 : 0,
          pointerEvents: sideOpen ? "auto" : "none",
        }}
      />

      {/* Sidebar panel */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 70,
          width: 300,
          display: "flex",
          flexDirection: "column",
          background: "#ffffff",
          boxShadow: "8px 0 48px rgba(0,0,0,0.18)",
          transition: "transform 0.38s cubic-bezier(0.32,0.72,0,1)",
          transform: sideOpen ? "translateX(0)" : "translateX(-100%)",
          overflowY: "auto",
        }}>
        {/* ── SIDEBAR HEADER ── */}
        <div
          style={{
            position: "relative",
            padding: "24px 20px 20px",
            flexShrink: 0,
          }}>
          {/* Top gradient strip */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background:
                "linear-gradient(90deg,#f97316,#fb923c,#22c55e,#16a34a)",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}>
            {/* Logo mark */}
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ position: "relative", width: 48, height: 48 }}>
                <svg
                  className="nb-spin"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  viewBox="0 0 44 44"
                  fill="none">
                  <circle
                    cx="22"
                    cy="22"
                    r="20"
                    stroke="#fed7aa"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    inset: 6,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg,#fb923c,#ea580c)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 14px rgba(249,115,22,0.4)",
                  }}>
                  <span
                    style={{
                      fontFamily: "'Bebas Neue',sans-serif",
                      color: "#fff",
                      fontSize: 14,
                      letterSpacing: "0.08em",
                    }}>
                    SE
                  </span>
                </div>
                <span
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    background: "#22c55e",
                    border: "2.5px solid #fff",
                  }}
                />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "'Bebas Neue',sans-serif",
                    fontSize: 22,
                    letterSpacing: "0.16em",
                    color: "#1c1917",
                    lineHeight: 1,
                  }}>
                  SPIKE
                </div>
                <div
                  style={{
                    fontFamily: "'Oswald',sans-serif",
                    fontSize: 10,
                    letterSpacing: "0.35em",
                    color: "#f97316",
                    textTransform: "uppercase",
                    marginTop: 2,
                  }}>
                  Expeditions
                </div>
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={() => setSideOpen(false)}
              style={{
                width: 36,
                height: 36,
                borderRadius: 11,
                background: "#f5f0eb",
                border: "1.5px solid #e7e0d6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "all 0.2s ease",
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#fde8d4";
                e.currentTarget.style.borderColor = "#f97316";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#f5f0eb";
                e.currentTarget.style.borderColor = "#e7e0d6";
              }}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#78716c"
                strokeWidth="2.5"
                strokeLinecap="round">
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Tagline */}
          <p
            style={{
              fontFamily: "'Nunito',sans-serif",
              fontSize: 12,
              color: "#a8a29e",
              marginTop: 10,
              lineHeight: 1.5,
            }}>
            Kenya's premier WRC Safari Rally experience agency
          </p>
        </div>

        {/* ── NAV SECTION LABEL ── */}
        <div style={{ padding: "0 20px 8px" }}>
          <div
            style={{
              height: 1,
              background: "linear-gradient(90deg,#f5f0eb,transparent)",
              marginBottom: 14,
            }}
          />
          <span
            style={{
              fontFamily: "'Oswald',sans-serif",
              fontSize: 10,
              letterSpacing: "0.3em",
              color: "#c4bbb2",
              textTransform: "uppercase",
            }}>
            Navigation
          </span>
        </div>

        {/* ── NAV LINKS ── */}
        <nav style={{ padding: "4px 12px 0", flex: 1 }}>
          {navLinks.map((link, i) => {
            const active = pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`sb-link${active ? " sb-active" : ""}`}
                style={{ animationDelay: `${i * 70}ms` }}>
                <div className="sb-icon">{link.icon}</div>
                <span>{link.label}</span>
                <svg
                  className="sb-arrow"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            );
          })}
        </nav>

        {/* ── RALLY INFO CARD ── */}
        <div style={{ padding: "20px 20px 0" }}>
          <div
            style={{
              height: 1,
              background: "linear-gradient(90deg,#f5f0eb,transparent)",
              marginBottom: 16,
            }}
          />
          <div
            style={{
              background: "linear-gradient(135deg,#fff7ed,#fffbeb)",
              borderRadius: 18,
              padding: "16px",
              border: "1.5px solid #fed7aa",
              position: "relative",
              overflow: "hidden",
            }}>
            {/* decorative dots */}
            <div
              style={{
                position: "absolute",
                top: 0,
                right: 0,
                bottom: 0,
                left: 0,
                opacity: 0.06,
                backgroundImage:
                  "radial-gradient(circle,#f97316 1px,transparent 1px)",
                backgroundSize: "16px 16px",
                borderRadius: 18,
              }}
            />
            <div style={{ position: "relative" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                }}>
                <span style={{ fontSize: 22 }}>🏁</span>
                <div>
                  <div
                    style={{
                      fontFamily: "'Oswald',sans-serif",
                      fontWeight: 700,
                      fontSize: 12,
                      letterSpacing: "0.1em",
                      color: "#c2410c",
                      textTransform: "uppercase",
                    }}>
                    WRC Safari Rally
                  </div>
                  <div
                    style={{
                      fontFamily: "'Nunito',sans-serif",
                      fontSize: 10,
                      color: "#d97706",
                    }}>
                    Naivasha, Kenya
                  </div>
                </div>
              </div>
              <p
                style={{
                  fontFamily: "'Nunito',sans-serif",
                  fontSize: 12,
                  color: "#78716c",
                  lineHeight: 1.65,
                  margin: 0,
                }}>
                Pickup from{" "}
                <strong style={{ color: "#f97316" }}>Kericho</strong>,{" "}
                <strong style={{ color: "#f97316" }}>Kaplong</strong>,{" "}
                <strong style={{ color: "#f97316" }}>Litein</strong> &{" "}
                <strong style={{ color: "#f97316" }}>Bomet</strong>
              </p>
            </div>
          </div>
        </div>

        {/* ── BOTTOM CTAs ── */}
        <div
          style={{
            padding: "16px 20px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            flexShrink: 0,
          }}>
          <Link
            to="/booking"
            onClick={() => setSideOpen(false)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              background: "linear-gradient(135deg,#f97316,#fb923c)",
              color: "#fff",
              borderRadius: 16,
              padding: "15px",
              textDecoration: "none",
              fontFamily: "'Oswald',sans-serif",
              fontWeight: 700,
              fontSize: 14,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              boxShadow: "0 6px 20px rgba(249,115,22,0.40)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-1px)";
              e.currentTarget.style.boxShadow =
                "0 8px 28px rgba(249,115,22,0.5)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 6px 20px rgba(249,115,22,0.40)";
            }}>
            <CalSVG size={17} color="#fff" />
            Book Your Spot
          </Link>

          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 9,
              background: "#f0fdf4",
              color: "#15803d",
              border: "2px solid #bbf7d0",
              borderRadius: 16,
              padding: "13px",
              textDecoration: "none",
              fontFamily: "'Oswald',sans-serif",
              fontWeight: 600,
              fontSize: 14,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#dcfce7";
              e.currentTarget.style.borderColor = "#4ade80";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f0fdf4";
              e.currentTarget.style.borderColor = "#bbf7d0";
            }}>
            <WhatsAppSVG size={17} color="#22c55e" />
            Chat on WhatsApp
          </a>

          {/* Contact strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              paddingTop: 4,
            }}>
            <span
              style={{
                fontFamily: "'Nunito',sans-serif",
                fontSize: 11,
                color: "#a8a29e",
              }}>
              📞 +254 715 975 579
            </span>
            <span style={{ color: "#d4ccc4", fontSize: 12 }}>·</span>
            <span
              style={{
                fontFamily: "'Nunito',sans-serif",
                fontSize: 11,
                color: "#a8a29e",
              }}>
              @spiketours
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}

function WhatsAppSVG({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} fill={color} viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CalSVG({ size = 16, color = "currentColor" }) {
  return (
    <svg
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={2.5}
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
