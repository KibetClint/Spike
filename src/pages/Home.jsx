import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "254715975579";
const WHATSAPP_MSG =
  "Hello! I would like to book a Spike Expeditions Rally tour.";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export default function Home() {
  const [featureRef, featureInView] = useInView();
  const [whyRef, whyInView] = useInView();
  const [pickupRef, pickupInView] = useInView();

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Barlow+Condensed:ital,wght@0,400;0,600;0,700;0,800;0,900;1,700;1,900&family=Caveat:wght@600&display=swap');

        :root {
          --orange: #F45C00;
          --orange-light: #FF8C42;
          --orange-pale: #FFF0E6;
          --green: #1A7A3C;
          --green-light: #2AAA57;
          --green-pale: #E8F5ED;
          --cream: #FFFBF5;
          --ink: #1A1008;
          --mid: #5C4030;
          --gray: #8B7355;
        }

        .display { font-family: 'Barlow Condensed', sans-serif; }
        .script { font-family: 'Caveat', cursive; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(32px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; } to { opacity: 1; }
        }
        @keyframes slideRight {
          from { transform: translateX(-60px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-12px); }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); } to { transform: rotate(360deg); }
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.85); opacity: 0.6; }
          70% { transform: scale(1.1); opacity: 0; }
          100% { transform: scale(0.85); opacity: 0; }
        }

        .anim-fade-up { animation: fadeUp 0.7s ease forwards; }
        .anim-fade-in { animation: fadeIn 0.7s ease forwards; }
        .anim-slide-right { animation: slideRight 0.8s ease forwards; }
        .anim-float { animation: float 4s ease-in-out infinite; }
        .anim-spin-slow { animation: spin-slow 20s linear infinite; }
        .anim-marquee { animation: marquee 25s linear infinite; }

        .delay-1 { animation-delay: 0.1s; }
        .delay-2 { animation-delay: 0.2s; }
        .delay-3 { animation-delay: 0.3s; }
        .delay-4 { animation-delay: 0.4s; }
        .delay-5 { animation-delay: 0.5s; }
        .delay-6 { animation-delay: 0.6s; }

        .text-stroke {
          -webkit-text-stroke: 2px var(--orange);
          color: transparent;
        }

        .card-hover {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card-hover:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 60px rgba(244, 92, 0, 0.15);
        }

        .btn-primary {
          background: var(--orange);
          color: white;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 14px 32px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          border: 2px solid var(--orange);
          text-decoration: none;
        }
        .btn-primary:hover {
          background: #D94E00;
          border-color: #D94E00;
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(244, 92, 0, 0.35);
        }
        .btn-secondary {
          background: transparent;
          color: var(--orange);
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 12px 32px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          border: 2px solid var(--orange);
          text-decoration: none;
        }
        .btn-secondary:hover {
          background: var(--orange-pale);
          transform: translateY(-2px);
        }
        .btn-green {
          background: var(--green);
          color: white;
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 14px 32px;
          border-radius: 8px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
          border: 2px solid var(--green);
          text-decoration: none;
        }
        .btn-green:hover {
          background: #155C2E;
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(26, 122, 60, 0.3);
        }

        .section-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: var(--orange);
          display: inline-flex;
          align-items: center;
          gap: 10px;
        }
        .section-label::before {
          content: '';
          width: 32px;
          height: 2px;
          background: var(--orange);
          display: inline-block;
        }
      `}</style>

      {/* ── HERO ── */}
      <section
        style={{
          background: "var(--cream)",
          minHeight: "100vh",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
        }}>
        {/* Background texture dots */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.04,
            backgroundImage:
              "radial-gradient(circle, #F45C00 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        {/* Top accent bar */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "4px",
            background:
              "linear-gradient(to right, var(--orange), var(--orange-light), var(--green))",
          }}
        />

        {/* Big decorative number */}
        <div
          className="display"
          style={{
            position: "absolute",
            right: "-2%",
            top: "50%",
            transform: "translateY(-50%)",
            fontSize: "clamp(200px, 30vw, 420px)",
            fontWeight: 900,
            color: "transparent",
            WebkitTextStroke: "1px rgba(244,92,0,0.07)",
            lineHeight: 1,
            userSelect: "none",
            letterSpacing: "-0.04em",
          }}>
          WRC
        </div>

        {/* Floating badge */}
        <div
          className="anim-float"
          style={{
            position: "absolute",
            top: "18%",
            right: "8%",
            background: "var(--orange)",
            color: "white",
            borderRadius: "50%",
            width: 120,
            height: 120,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            fontFamily: "Barlow Condensed, sans-serif",
            fontWeight: 800,
            boxShadow: "0 20px 60px rgba(244,92,0,0.4)",
            zIndex: 10,
          }}>
          <div
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              opacity: 0.85,
            }}>
            Limited
          </div>
          <div style={{ fontSize: "1.6rem", lineHeight: 1 }}>Seats</div>
          <div
            style={{
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              opacity: 0.85,
            }}>
            Available
          </div>
        </div>

        {/* Spinning safari badge */}
        <div
          style={{
            position: "absolute",
            bottom: "12%",
            left: "5%",
            zIndex: 10,
          }}>
          <div
            className="anim-spin-slow"
            style={{
              width: 100,
              height: 100,
              position: "relative",
            }}>
            <svg
              viewBox="0 0 100 100"
              style={{ width: "100%", height: "100%" }}>
              <path
                id="circlePath"
                fill="none"
                d="M 50,50 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
              />
              <text
                style={{
                  fontSize: "10.5px",
                  fill: "var(--orange)",
                  fontFamily: "Barlow Condensed, sans-serif",
                  fontWeight: 700,
                  letterSpacing: "2px",
                }}>
                <textPath href="#circlePath">
                  SAFARI RALLY · NAIVASHA · KENYA ·{" "}
                </textPath>
              </text>
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
              }}>
              🏁
            </div>
          </div>
        </div>

        {/* Left accent stripe */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: "15%",
            bottom: "15%",
            width: "5px",
            borderRadius: "0 4px 4px 0",
            background:
              "linear-gradient(to bottom, var(--orange), var(--green))",
          }}
        />

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "100px 40px 80px",
            position: "relative",
            zIndex: 5,
            width: "100%",
          }}>
          <div className="anim-fade-in" style={{ marginBottom: "20px" }}>
            <span className="section-label">
              Safari Rally Experience · Naivasha
            </span>
          </div>

          <h1
            className="display anim-fade-up"
            style={{
              fontSize: "clamp(64px, 11vw, 160px)",
              fontWeight: 900,
              lineHeight: 0.9,
              color: "var(--ink)",
              letterSpacing: "-0.02em",
              marginBottom: "8px",
            }}>
            RALLY
            <br />
            <span style={{ color: "var(--orange)" }}>EDITION</span>
          </h1>

          <p
            className="script anim-fade-up delay-2"
            style={{
              fontSize: "2rem",
              color: "var(--mid)",
              marginBottom: "24px",
            }}>
            by Spike Expeditions
          </p>

          <p
            className="anim-fade-up delay-3"
            style={{
              fontSize: "1.1rem",
              color: "var(--gray)",
              maxWidth: 520,
              lineHeight: 1.75,
              marginBottom: "40px",
            }}>
            Discover breathtaking WRC Safari Rally experiences, curated
            adventures, and magical landscapes in Naivasha — the heart of East
            Africa's rally country.
          </p>

          <div
            className="anim-fade-up delay-4"
            style={{
              display: "flex",
              gap: "16px",
              flexWrap: "wrap",
              marginBottom: "60px",
            }}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary">
              <WhatsAppIcon style={{ width: 20, height: 20 }} />
              Book via WhatsApp
            </a>
            <Link to="/booking" className="btn-secondary">
              <CalendarIcon style={{ width: 20, height: 20 }} />
              Book via Website
            </Link>
          </div>

          {/* Stats */}
          <div
            className="anim-fade-up delay-5"
            style={{ display: "flex", gap: "48px", flexWrap: "wrap" }}>
            {[
              { n: "100+", label: "Happy Clients" },
              { n: "WRC", label: "Safari Rally" },
              { n: "4", label: "Pickup Points" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="display"
                  style={{
                    fontSize: "2.8rem",
                    fontWeight: 900,
                    color: "var(--orange)",
                    lineHeight: 1,
                  }}>
                  {s.n}
                </div>
                <div
                  style={{
                    fontSize: "0.72rem",
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "var(--gray)",
                    marginTop: "4px",
                  }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom wave divider */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0 }}>
          <svg
            viewBox="0 0 1440 60"
            style={{ display: "block", width: "100%" }}
            preserveAspectRatio="none">
            <path
              d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
              fill="#FFF7EE"
            />
          </svg>
        </div>
      </section>

      {/* ── MARQUEE STRIP ── */}
      <div
        style={{
          background: "var(--orange)",
          overflow: "hidden",
          padding: "14px 0",
        }}>
        <div
          className="anim-marquee"
          style={{
            display: "flex",
            gap: 0,
            width: "max-content",
            whiteSpace: "nowrap",
          }}>
          {Array(8)
            .fill([
              "🏎️ WRC Safari Rally",
              "🌍 Naivasha Kenya",
              "🏁 All-Inclusive Packages",
              "🦁 Wildlife & Rally",
              "📸 Free Photography",
              "🚌 Pickup & Drop",
            ])
            .flat()
            .map((item, i) => (
              <span
                key={i}
                className="display"
                style={{
                  fontSize: "1rem",
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "white",
                  padding: "0 32px",
                  opacity: 0.92,
                }}>
                {item}{" "}
                <span style={{ opacity: 0.4, marginLeft: "32px" }}>·</span>
              </span>
            ))}
        </div>
      </div>

      {/* ── WHAT YOU GET ── */}
      <section
        ref={featureRef}
        style={{ background: "#FFF7EE", padding: "96px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span
              className="section-label"
              style={{
                justifyContent: "center",
                marginBottom: "16px",
                display: "flex",
              }}>
              What You'll Experience
            </span>
            <h2
              className="display"
              style={{
                fontSize: "clamp(40px, 6vw, 80px)",
                fontWeight: 900,
                color: "var(--ink)",
                letterSpacing: "-0.01em",
              }}>
              WHAT YOU <span style={{ color: "var(--orange)" }}>GET</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "24px",
            }}>
            {[
              {
                icon: "🚌",
                title: "Pick Up & Drop",
                desc: "Comfortable, air-conditioned transport from your nearest pickup point directly to the rally venue and back.",
                accent: "var(--orange)",
                bg: "#FFF0E6",
              },
              {
                icon: "📸",
                title: "Free Photography",
                desc: "Our on-site photographer captures your best rally moments. High-resolution photos delivered digitally.",
                accent: "var(--green)",
                bg: "#E8F5ED",
              },
              {
                icon: "🍫",
                title: "Snacks & Treats",
                desc: "Curated snack packs to keep you energised throughout the thrilling race stages.",
                accent: "#E6A800",
                bg: "#FFFBE6",
              },
              {
                icon: "🎉",
                title: "Entertainment",
                desc: "Water, entertainment packages, and a curated experience from start to finish — nothing left to chance.",
                accent: "#0077CC",
                bg: "#E6F2FF",
              },
            ].map((item, i) => (
              <div
                key={item.title}
                className={`card-hover ${featureInView ? "anim-fade-up" : ""}`}
                style={{
                  animationDelay: `${i * 100}ms`,
                  opacity: featureInView ? undefined : 0,
                  background: "white",
                  borderRadius: "20px",
                  padding: "36px 28px",
                  border: "2px solid transparent",
                  borderTop: `4px solid ${item.accent}`,
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                }}>
                <div
                  style={{
                    width: 64,
                    height: 64,
                    borderRadius: "16px",
                    background: item.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "2rem",
                    marginBottom: "20px",
                  }}>
                  {item.icon}
                </div>
                <h3
                  className="display"
                  style={{
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    color: "var(--ink)",
                    marginBottom: "10px",
                  }}>
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--gray)",
                    lineHeight: 1.7,
                  }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE STRIP ── */}
      <section
        style={{
          background: "var(--ink)",
          padding: "80px 0",
          position: "relative",
          overflow: "hidden",
        }}>
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.05,
            backgroundImage:
              "repeating-linear-gradient(45deg, white 0px, white 1px, transparent 1px, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            padding: "0 40px",
            position: "relative",
            zIndex: 5,
          }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1px",
              background: "rgba(255,255,255,0.1)",
              borderRadius: "20px",
              overflow: "hidden",
            }}>
            {[
              { emoji: "🏎️", label: "WRC Rally Cars", sub: "Up-close action" },
              {
                emoji: "🦁",
                label: "Wildlife Nearby",
                sub: "Naivasha wildlife",
              },
              {
                emoji: "🌄",
                label: "Scenic Views",
                sub: "Breathtaking landscapes",
              },
              {
                emoji: "🎪",
                label: "Rally Atmosphere",
                sub: "Electric excitement",
              },
              {
                emoji: "🏆",
                label: "VIP Positions",
                sub: "Best viewing spots",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="card-hover"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  padding: "40px 24px",
                  textAlign: "center",
                  cursor: "default",
                }}>
                <div style={{ fontSize: "3rem", marginBottom: "16px" }}>
                  {item.emoji}
                </div>
                <div
                  className="display"
                  style={{
                    fontSize: "1.1rem",
                    fontWeight: 700,
                    color: "white",
                    letterSpacing: "0.04em",
                  }}>
                  {item.label}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "rgba(255,255,255,0.4)",
                    marginTop: "6px",
                    letterSpacing: "0.05em",
                  }}>
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY SPIKE ── */}
      <section
        ref={whyRef}
        style={{ background: "var(--cream)", padding: "96px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "80px",
              alignItems: "center",
            }}>
            {/* Left content */}
            <div>
              <span
                className="section-label"
                style={{ marginBottom: "16px", display: "flex" }}>
                Our Promise
              </span>
              <h2
                className={`display ${whyInView ? "anim-fade-up" : ""}`}
                style={{
                  fontSize: "clamp(36px, 5vw, 72px)",
                  fontWeight: 900,
                  color: "var(--ink)",
                  letterSpacing: "-0.01em",
                  marginBottom: "24px",
                  opacity: whyInView ? undefined : 0,
                }}>
                WHY CHOOSE
                <br />
                <span style={{ color: "var(--orange)" }}>SPIKE?</span>
              </h2>
              <p
                className={whyInView ? "anim-fade-up delay-1" : ""}
                style={{
                  fontSize: "1.05rem",
                  color: "var(--gray)",
                  lineHeight: 1.8,
                  marginBottom: "36px",
                  opacity: whyInView ? undefined : 0,
                }}>
                We're not just a transport service — we're your complete rally
                companion. From the moment you step into our vehicle to the
                final checkered flag, every detail is curated for an
                unforgettable experience.
              </p>

              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  marginBottom: "40px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}>
                {[
                  "Experienced local guides who know every stage",
                  "Safe, licensed vehicles with professional drivers",
                  "All-inclusive packages — no hidden fees",
                  "Dedicated WhatsApp support before and during the trip",
                  "VIP viewing positions at key rally stages",
                ].map((item, i) => (
                  <li
                    key={i}
                    className={whyInView ? "anim-fade-up" : ""}
                    style={{
                      animationDelay: `${(i + 2) * 100}ms`,
                      opacity: whyInView ? undefined : 0,
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}>
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: "var(--green-pale)",
                        border: "2px solid var(--green)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        marginTop: "2px",
                      }}>
                      <CheckIcon
                        style={{ width: 12, height: 12, color: "var(--green)" }}
                      />
                    </span>
                    <span style={{ color: "var(--mid)", lineHeight: 1.6 }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-green">
                  <WhatsAppIcon style={{ width: 20, height: 20 }} />
                  Chat on WhatsApp
                </a>
                <Link to="/about" className="btn-secondary">
                  Learn More →
                </Link>
              </div>
            </div>

            {/* Right: visual card stack */}
            <div
              style={{
                position: "relative",
                display: "flex",
                justifyContent: "center",
              }}>
              {/* Background card */}
              <div
                style={{
                  position: "absolute",
                  inset: "16px",
                  background: "var(--orange-pale)",
                  borderRadius: "28px",
                  transform: "rotate(3deg)",
                  border: "2px solid rgba(244,92,0,0.15)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: "8px",
                  background: "var(--green-pale)",
                  borderRadius: "28px",
                  transform: "rotate(-2deg)",
                  border: "2px solid rgba(26,122,60,0.15)",
                }}
              />

              {/* Main card */}
              <div
                style={{
                  position: "relative",
                  background: "white",
                  borderRadius: "24px",
                  padding: "40px",
                  boxShadow: "0 32px 80px rgba(0,0,0,0.12)",
                  border: "2px solid rgba(244,92,0,0.1)",
                  width: "100%",
                  maxWidth: 400,
                }}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "20px",
                    marginBottom: "28px",
                  }}>
                  {[
                    {
                      emoji: "🏎️",
                      label: "WRC Cars",
                      bg: "var(--orange-pale)",
                      border: "var(--orange)",
                    },
                    {
                      emoji: "🦁",
                      label: "Wildlife",
                      bg: "var(--green-pale)",
                      border: "var(--green)",
                    },
                    {
                      emoji: "🌄",
                      label: "Naivasha",
                      bg: "#FFFBE6",
                      border: "#E6A800",
                    },
                    {
                      emoji: "🎪",
                      label: "Atmosphere",
                      bg: "#E6F2FF",
                      border: "#0077CC",
                    },
                  ].map((c, i) => (
                    <div
                      key={i}
                      className="card-hover"
                      style={{
                        aspectRatio: "1",
                        borderRadius: "16px",
                        background: c.bg,
                        border: `2px solid ${c.border}20`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                      }}>
                      <span style={{ fontSize: "2.5rem" }}>{c.emoji}</span>
                      <span
                        className="display"
                        style={{
                          fontSize: "0.78rem",
                          fontWeight: 700,
                          color: "var(--mid)",
                          letterSpacing: "0.08em",
                          textTransform: "uppercase",
                        }}>
                        {c.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Testimonial mini */}
                <div
                  style={{
                    background: "var(--orange-pale)",
                    borderRadius: "14px",
                    padding: "20px",
                    borderLeft: "4px solid var(--orange)",
                  }}>
                  <p
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--mid)",
                      lineHeight: 1.6,
                      marginBottom: "10px",
                    }}>
                    "Absolutely incredible experience! The team handled
                    everything perfectly."
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}>
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "var(--orange)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "white",
                        fontWeight: 700,
                        fontSize: "0.9rem",
                      }}>
                      JK
                    </div>
                    <div>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "0.82rem",
                          color: "var(--ink)",
                        }}>
                        James K.
                      </div>
                      <div
                        style={{ fontSize: "0.72rem", color: "var(--gray)" }}>
                        Rally Enthusiast · Kericho
                      </div>
                    </div>
                    <div
                      style={{
                        marginLeft: "auto",
                        color: "#F59E0B",
                        fontSize: "0.85rem",
                      }}>
                      ★★★★★
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── PICKUP POINTS ── */}
      <section
        ref={pickupRef}
        style={{ background: "#FFF7EE", padding: "96px 0" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span
              className="section-label"
              style={{
                justifyContent: "center",
                marginBottom: "16px",
                display: "flex",
              }}>
              We Come To You
            </span>
            <h2
              className="display"
              style={{
                fontSize: "clamp(36px, 5vw, 72px)",
                fontWeight: 900,
                color: "var(--ink)",
                marginBottom: "16px",
              }}>
              PICKUP <span style={{ color: "var(--orange)" }}>POINTS</span>
            </h2>
            <p
              style={{
                color: "var(--gray)",
                maxWidth: 480,
                margin: "0 auto",
                lineHeight: 1.7,
              }}>
              We pick you up from your nearest location and handle everything
              from there.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              maxWidth: 900,
              margin: "0 auto",
            }}>
            {["Kericho", "Kaplong", "Litein", "Bomet"].map((town, i) => (
              <div
                key={town}
                className={`card-hover ${pickupInView ? "anim-fade-up" : ""}`}
                style={{
                  animationDelay: `${i * 120}ms`,
                  opacity: pickupInView ? undefined : 0,
                  background: "white",
                  borderRadius: "20px",
                  padding: "36px 24px",
                  textAlign: "center",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.06)",
                  border: "2px solid rgba(244,92,0,0.08)",
                  position: "relative",
                  overflow: "hidden",
                  cursor: "default",
                }}>
                {/* Corner accent */}
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 60,
                    height: 60,
                    background: "var(--orange-pale)",
                    borderBottomLeftRadius: "60px",
                  }}
                />
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: "50%",
                    margin: "0 auto 20px",
                    background: "var(--orange-pale)",
                    border: "2px solid var(--orange)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    position: "relative",
                    zIndex: 1,
                  }}>
                  <span style={{ fontSize: "1.6rem" }}>📍</span>
                </div>
                <div
                  className="display"
                  style={{
                    fontSize: "1.6rem",
                    fontWeight: 800,
                    color: "var(--ink)",
                    letterSpacing: "0.04em",
                  }}>
                  {town}
                </div>
                <div
                  style={{
                    fontSize: "0.78rem",
                    color: "var(--gray)",
                    marginTop: "6px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}>
                  Kenya
                </div>
              </div>
            ))}
          </div>

          {/* Route indicator */}
          <div style={{ textAlign: "center", marginTop: "52px" }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "white",
                borderRadius: "50px",
                padding: "12px 28px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                border: "2px solid rgba(244,92,0,0.12)",
              }}>
              <span style={{ fontSize: "1.2rem" }}>📍</span>
              <span
                style={{
                  fontSize: "0.85rem",
                  color: "var(--mid)",
                  fontWeight: 500,
                }}>
                Your Pickup
              </span>
              <span
                style={{
                  color: "var(--orange)",
                  fontWeight: 700,
                  fontSize: "1rem",
                }}>
                → → →
              </span>
              <span style={{ fontSize: "1.2rem" }}>🏁</span>
              <span
                style={{
                  fontSize: "0.85rem",
                  color: "var(--mid)",
                  fontWeight: 500,
                }}>
                Rally Venue, Naivasha
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section
        style={{
          background: "var(--orange)",
          padding: "96px 0",
          position: "relative",
          overflow: "hidden",
        }}>
        {/* Diagonal stripes */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            backgroundImage:
              "repeating-linear-gradient(45deg, white 0px, white 2px, transparent 2px, transparent 28px)",
          }}
        />

        {/* Glow orb */}
        <div
          style={{
            position: "absolute",
            top: "-40%",
            right: "-10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "rgba(255,255,255,0.1)",
            filter: "blur(80px)",
          }}
        />

        <div
          style={{
            maxWidth: 800,
            margin: "0 auto",
            padding: "0 40px",
            textAlign: "center",
            position: "relative",
            zIndex: 5,
          }}>
          <h2
            className="display"
            style={{
              fontSize: "clamp(52px, 9vw, 120px)",
              fontWeight: 900,
              color: "white",
              letterSpacing: "-0.02em",
              lineHeight: 0.92,
              marginBottom: "24px",
            }}>
            READY
            <br />
            TO RACE?
          </h2>
          <p
            style={{
              fontSize: "1.2rem",
              color: "rgba(255,255,255,0.85)",
              marginBottom: "44px",
              lineHeight: 1.7,
            }}>
            Secure your spot at Kenya's most thrilling rally experience.
            <br />
            <strong style={{ color: "white" }}>Limited seats available!</strong>
          </p>

          <div
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
              marginBottom: "36px",
            }}>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                background: "white",
                color: "var(--orange)",
                fontFamily: "Barlow Condensed, sans-serif",
                fontWeight: 800,
                fontSize: "1.05rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "16px 36px",
                borderRadius: "10px",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                transition: "all 0.2s ease",
                textDecoration: "none",
                boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              }}>
              <WhatsAppIcon
                style={{ width: 22, height: 22, color: "#25D366" }}
              />
              Book via WhatsApp
            </a>
            <Link
              to="/booking"
              style={{
                background: "rgba(0,0,0,0.25)",
                color: "white",
                fontFamily: "Barlow Condensed, sans-serif",
                fontWeight: 800,
                fontSize: "1.05rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                padding: "16px 36px",
                borderRadius: "10px",
                border: "2px solid rgba(255,255,255,0.4)",
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                transition: "all 0.2s ease",
                textDecoration: "none",
              }}>
              <CalendarIcon style={{ width: 22, height: 22 }} />
              Book via Website
            </Link>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "20px",
              color: "rgba(255,255,255,0.7)",
              fontSize: "0.9rem",
            }}>
            <span>📞 +254 715 975 579</span>
            <span style={{ opacity: 0.4 }}>·</span>
            <span>@spiketours</span>
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckIcon({ style }) {
  return (
    <svg style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={3}
        d="M5 13l4 4L19 7"
      />
    </svg>
  );
}
function WhatsAppIcon({ style }) {
  return (
    <svg style={style} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
function CalendarIcon({ style }) {
  return (
    <svg style={style} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}
