import { useState, useEffect, useRef } from "react";

const GALLERY_ITEMS = [
  {
    id: 1,
    category: "action",
    title: "WRC Safari Rally — Stage Start",
    desc: "Cars launching from the SS1 stage at Naivasha with dust clouds rising",
    img: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=800&q=80",
    accent: "#f97316",
    tags: ["Action", "WRC", "2024"],
  },
  {
    id: 2,
    category: "scenery",
    title: "Lake Naivasha at Dawn",
    desc: "Misty morning over the lake before the rally stages begin",
    img: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=800&q=80",
    accent: "#0ea5e9",
    tags: ["Scenery", "Dawn", "Naivasha"],
  },
  {
    id: 3,
    category: "action",
    title: "Gravel Blast — Corner Entry",
    desc: "Rally car pushing through the dusty Kenyan gravel stage at full speed",
    img: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&q=80",
    accent: "#f59e0b",
    tags: ["Action", "Gravel", "Rally"],
  },
  {
    id: 4,
    category: "scenery",
    title: "Rift Valley Horizon",
    desc: "The spectacular Great Rift Valley landscape surrounding the rally circuit",
    img: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?w=800&q=80",
    accent: "#22c55e",
    tags: ["Scenery", "Rift Valley", "Kenya"],
  },
  {
    id: 5,
    category: "wildlife",
    title: "Zebras at the Stage",
    desc: "Wild zebras grazing near a closed rally stage — only in Kenya!",
    img: "https://images.unsplash.com/photo-1551009175-8a68da93d5f9?w=800&q=80",
    accent: "#78716c",
    tags: ["Wildlife", "Kenya", "Safari"],
  },
  {
    id: 6,
    category: "action",
    title: "Dust Storm — Full Attack",
    desc: "Driver pushing to the limit on the iconic Kenyan dirt roads",
    img: "https://images.unsplash.com/photo-1611166070944-76c4bef38e52?w=800&q=80",
    accent: "#dc2626",
    tags: ["Action", "Dust", "WRC"],
  },
  {
    id: 7,
    category: "wildlife",
    title: "Giraffes Near Naivasha",
    desc: "Towering giraffes spotted en route to the rally — wildlife at its finest",
    img: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?w=800&q=80",
    accent: "#d97706",
    tags: ["Wildlife", "Giraffe", "Safari"],
  },
  {
    id: 8,
    category: "scenery",
    title: "Hell's Gate National Park",
    desc: "Dramatic gorge scenery near the rally stages — an unmissable add-on",
    img: "https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=800&q=80",
    accent: "#ef4444",
    tags: ["Scenery", "Hell's Gate", "Nature"],
  },
  {
    id: 9,
    category: "group",
    title: "Rally Fans at Spectator Point",
    desc: "Thousands of fans lining the stages to catch the action up close",
    img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80",
    accent: "#8b5cf6",
    tags: ["Group", "Fans", "Experience"],
  },
  {
    id: 10,
    category: "action",
    title: "Night Stage — Headlights",
    desc: "Super special stage at night with cars blazing through the darkness",
    img: "https://images.unsplash.com/photo-1600262605950-9cbc5791ca89?w=800&q=80",
    accent: "#6366f1",
    tags: ["Action", "Night", "SSS"],
  },
  {
    id: 11,
    category: "wildlife",
    title: "Elephant Herd by the Lake",
    desc: "A family of elephants spotted along the shores of Lake Naivasha",
    img: "https://images.unsplash.com/photo-1564760055775-d63b17a55c44?w=800&q=80",
    accent: "#6b7280",
    tags: ["Wildlife", "Elephants", "Lake"],
  },
  {
    id: 12,
    category: "transport",
    title: "Spike Van — Ready to Roll",
    desc: "Our premium transport vehicle loaded and ready for departure to the stages",
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&q=80",
    accent: "#14b8a6",
    tags: ["Transport", "Pickup", "Service"],
  },
  {
    id: 13,
    category: "scenery",
    title: "Acacia Sunrise",
    desc: "Classic East African sunrise over the acacia-dotted plains near Naivasha",
    img: "https://images.unsplash.com/photo-1504618223053-559bdef9ad5c?w=800&q=80",
    accent: "#f97316",
    tags: ["Scenery", "Sunrise", "Africa"],
  },
  {
    id: 14,
    category: "group",
    title: "Podium Celebrations",
    desc: "Fans crowding the podium for the awards ceremony — electric atmosphere",
    img: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&q=80",
    accent: "#eab308",
    tags: ["Group", "Podium", "WRC"],
  },
  {
    id: 15,
    category: "action",
    title: "High-Speed Jump",
    desc: "Airborne through a crest on the most demanding stage of the day",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    accent: "#ec4899",
    tags: ["Action", "Jump", "WRC"],
  },
];

const CATEGORIES = [
  { id: "all", label: "All", icon: "🖼️" },
  { id: "action", label: "Action", icon: "🏎️" },
  { id: "scenery", label: "Scenery", icon: "🌄" },
  { id: "wildlife", label: "Wildlife", icon: "🦁" },
  { id: "group", label: "Clients", icon: "👥" },
  { id: "transport", label: "Transport", icon: "🚌" },
];

export default function Gallery() {
  const [active, setActive] = useState("all");
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("grid");
  const [carouselIdx, setCarouselIdx] = useState(0);
  const thumbsRef = useRef(null);

  const filtered =
    active === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === active);

  /* Keyboard nav in lightbox */
  useEffect(() => {
    if (!selected) return;
    const handler = (e) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") lbNavigate(+1);
      if (e.key === "ArrowLeft") lbNavigate(-1);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [selected, filtered]);

  const lbNavigate = (dir) => {
    const idx = filtered.findIndex((g) => g.id === selected.id);
    setSelected(filtered[(idx + dir + filtered.length) % filtered.length]);
  };

  const openLightbox = (item) => setSelected(item);

  const goCarousel = (dir) => {
    const next = (carouselIdx + dir + filtered.length) % filtered.length;
    setCarouselIdx(next);
    if (thumbsRef.current) {
      const el = thumbsRef.current.children[next];
      el?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  };

  /* Reset carousel index when filter changes */
  useEffect(() => {
    setCarouselIdx(0);
  }, [active]);

  /* Masonry span assignments */
  const getSpan = (i) => {
    const tall = [0, 5, 9, 13];
    const wide = [2, 7, 11];
    return { tall: tall.includes(i % 15), wide: wide.includes(i % 15) };
  };

  return (
    <div className="pt-20 min-h-screen bg-[#0c0c0c]">
      <style>{`
        .g-bebas { font-family:'Bebas Neue',sans-serif; letter-spacing:0.06em; }
        .g-script { font-family:'Dancing Script',cursive; }
        .g-body   { font-family:'Nunito',sans-serif; }

        /* Masonry grid */
        .masonry {
          display:grid;
          grid-template-columns: repeat(4,1fr);
          grid-auto-rows: 200px;
          gap:10px;
        }
        @media(max-width:900px){
          .masonry { grid-template-columns:repeat(3,1fr); grid-auto-rows:160px; }
        }
        @media(max-width:600px){
          .masonry { grid-template-columns:repeat(2,1fr); grid-auto-rows:140px; }
          .span-tall { grid-row:span 1 !important; }
          .span-wide { grid-column:span 1 !important; }
        }
        .span-tall { grid-row:   span 2; }
        .span-wide { grid-column:span 2; }

        /* Card */
        .g-card { overflow:hidden; border-radius:16px; cursor:pointer; position:relative; }
        .g-card img { width:100%; height:100%; object-fit:cover; transition:transform 0.55s ease; display:block; }
        .g-card:hover img { transform:scale(1.08); }
        .g-card .overlay { opacity:0.55; transition:opacity 0.3s ease; }
        .g-card:hover .overlay { opacity:0.85; }
        .g-card .info { transform:translateY(6px); transition:transform 0.3s ease; }
        .g-card:hover .info { transform:translateY(0); }
        .g-card .zoom-icon { opacity:0; transform:scale(0.8); transition:all 0.25s ease; }
        .g-card:hover .zoom-icon { opacity:1; transform:scale(1); }

        /* Thumbnail */
        .thumb { flex-shrink:0; width:80px; height:60px; border-radius:10px; overflow:hidden; cursor:pointer; transition:all 0.2s ease; opacity:0.45; }
        .thumb img { width:100%; height:100%; object-fit:cover; }
        .thumb.active { opacity:1; transform:scale(1.05); }

        /* Thumb strip */
        .thumb-strip { display:flex; gap:8px; overflow-x:auto; padding:8px 16px; scrollbar-width:none; }
        .thumb-strip::-webkit-scrollbar { display:none; }

        /* Lightbox */
        .lb-bg   { animation: lbBg  0.2s ease forwards; }
        .lb-card { animation: lbCard 0.28s cubic-bezier(.34,1.4,.64,1) forwards; }
        @keyframes lbBg   { from{opacity:0;}  to{opacity:1;} }
        @keyframes lbCard { from{opacity:0;transform:scale(0.9);} to{opacity:1;transform:scale(1);} }

        /* Dot indicator */
        .dot { height:5px; border-radius:99px; transition:all 0.2s ease; }

        /* Filter btn */
        .flt-btn { transition:all 0.2s ease; font-family:'Bebas Neue',sans-serif; letter-spacing:0.08em; font-size:13px; }
        .flt-btn.on  { background:#f97316; border-color:#f97316; color:#fff; box-shadow:0 0 18px rgba(249,115,22,0.35); }
        .flt-btn:not(.on):hover { border-color:rgba(249,115,22,0.4); color:#f97316; }

        /* View toggle */
        .vtgl { transition:all 0.2s ease; font-family:'Bebas Neue',sans-serif; letter-spacing:0.08em; font-size:12px; }
        .vtgl.on { background:rgba(249,115,22,0.18); color:#f97316; border-color:rgba(249,115,22,0.45); }
        .vtgl:not(.on):hover { color:#9ca3af; }

        /* Animate in */
        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.45s ease forwards; }
      `}</style>

      {/* ── HERO ── */}
      <section
        className="relative py-20 overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#1c0800 0%,#0c0c0c 55%,#001608 100%)",
        }}>
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(249,115,22,.4) 1px,transparent 1px),linear-gradient(90deg,rgba(249,115,22,.4) 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          className="absolute left-1/2 top-0 -translate-x-1/2 w-[700px] h-[200px] rounded-full blur-[100px] opacity-15"
          style={{ background: "#f97316" }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="g-script text-3xl mb-1" style={{ color: "#fb923c" }}>
            Our Moments
          </p>
          <h1
            className="g-bebas text-white leading-none"
            style={{ fontSize: "clamp(60px,10vw,130px)" }}>
            RALLY <span style={{ color: "#f97316" }}>GALLERY</span>
          </h1>
          <p
            className="g-body text-lg mt-4 max-w-xl mx-auto"
            style={{ color: "#9ca3af", lineHeight: 1.7 }}>
            A visual journey through Kenya's most exhilarating rally experiences
            — captured by the Spike Expeditions team.
          </p>
        </div>
      </section>

      {/* ── STICKY CONTROLS ── */}
      <div
        className="sticky top-[64px] z-30 border-b"
        style={{
          background: "rgba(12,12,12,0.96)",
          backdropFilter: "blur(16px)",
          borderColor: "rgba(255,255,255,0.07)",
        }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Categories */}
          <div className="flex flex-wrap gap-2 justify-center">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={`flt-btn px-4 py-2 rounded-full border uppercase ${active === cat.id ? "on" : "border-white/10 text-gray-400"}`}>
                <span className="mr-1.5">{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
          {/* View toggles */}
          <div className="flex gap-2 flex-shrink-0">
            <button
              onClick={() => setView("grid")}
              className={`vtgl border px-3 py-2 rounded-lg uppercase flex items-center gap-1.5 ${view === "grid" ? "on" : "border-white/10 text-gray-600"}`}>
              <GridIcon />
              Grid
            </button>
            <button
              onClick={() => setView("carousel")}
              className={`vtgl border px-3 py-2 rounded-lg uppercase flex items-center gap-1.5 ${view === "carousel" ? "on" : "border-white/10 text-gray-600"}`}>
              <CarouselIcon />
              Carousel
            </button>
          </div>
        </div>
      </div>

      {/* Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <p className="g-body text-sm" style={{ color: "#6b7280" }}>
          <span style={{ color: "#f97316", fontWeight: 700 }}>
            {filtered.length}
          </span>{" "}
          photos
          {active !== "all" && (
            <span style={{ color: "#9ca3af" }}>
              {" "}
              · {CATEGORIES.find((c) => c.id === active)?.label}
            </span>
          )}
        </p>
        <p
          className="g-body text-xs hidden sm:block"
          style={{ color: "#374151" }}>
          {view === "grid"
            ? "Click any photo to expand · use ← → in lightbox"
            : "Drag thumbnail strip · click main image to expand"}
        </p>
      </div>

      {/* ══════════════════════════════════════════
           GRID VIEW
      ══════════════════════════════════════════ */}
      {view === "grid" && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-28">
          {filtered.length > 0 ? (
            <div className="masonry">
              {filtered.map((item, i) => {
                const { tall, wide } = getSpan(i);
                return (
                  <div
                    key={item.id}
                    className={`g-card fade-up ${tall ? "span-tall" : ""} ${wide ? "span-wide" : ""}`}
                    style={{
                      animationDelay: `${i * 45}ms`,
                      border: `1px solid rgba(255,255,255,0.04)`,
                    }}
                    onClick={() => openLightbox(item)}>
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = "none";
                        e.target.parentElement.style.background = `linear-gradient(135deg,${item.accent}30,#111)`;
                      }}
                    />
                    {/* Gradient overlay */}
                    <div className="overlay absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    {/* Category badge */}
                    <div className="absolute top-3 left-3">
                      <span
                        className="g-bebas text-[10px] px-2.5 py-0.5 rounded-full"
                        style={{
                          background: "rgba(0,0,0,0.65)",
                          backdropFilter: "blur(6px)",
                          color: item.accent,
                          border: `1px solid ${item.accent}50`,
                        }}>
                        {item.category}
                      </span>
                    </div>
                    {/* Accent dot */}
                    <div
                      className="absolute top-3 right-3 w-2 h-2 rounded-full"
                      style={{
                        background: item.accent,
                        boxShadow: `0 0 8px ${item.accent}`,
                      }}
                    />
                    {/* Zoom icon */}
                    <div className="zoom-icon absolute inset-0 flex items-center justify-center">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center"
                        style={{
                          background: "rgba(0,0,0,0.65)",
                          border: "1.5px solid rgba(255,255,255,0.4)",
                          backdropFilter: "blur(6px)",
                        }}>
                        <svg
                          className="w-5 h-5 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 3h6m0 0v6m0-6l-7 7M9 21H3m0 0v-6m0 6l7-7"
                          />
                        </svg>
                      </div>
                    </div>
                    {/* Info */}
                    <div className="info absolute bottom-0 inset-x-0 p-3">
                      <div className="flex flex-wrap gap-1 mb-1">
                        {item.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="g-bebas text-[9px] px-2 py-0.5 rounded-full"
                            style={{
                              background: item.accent + "22",
                              border: `1px solid ${item.accent}50`,
                              color: item.accent,
                            }}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="g-bebas text-white text-sm leading-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-24">
              <span className="text-6xl block mb-4">📷</span>
              <p className="g-bebas text-2xl tracking-widest text-gray-600">
                No photos in this category yet
              </p>
            </div>
          )}
        </div>
      )}

      {/* ══════════════════════════════════════════
           CAROUSEL VIEW
      ══════════════════════════════════════════ */}
      {view === "carousel" && filtered.length > 0 && (
        <div className="pb-28 pt-4">
          {/* Main Feature Image */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 mb-5 relative">
            <div
              className="relative rounded-3xl overflow-hidden cursor-pointer group"
              style={{
                aspectRatio: "16/9",
                border: `1px solid ${filtered[carouselIdx]?.accent}30`,
              }}
              onClick={() => openLightbox(filtered[carouselIdx])}>
              <img
                key={filtered[carouselIdx]?.id}
                src={filtered[carouselIdx]?.img}
                alt={filtered[carouselIdx]?.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              {/* Tags */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                {filtered[carouselIdx]?.tags.map((tag) => (
                  <span
                    key={tag}
                    className="g-bebas text-[10px] px-2.5 py-0.5 rounded-full"
                    style={{
                      background: filtered[carouselIdx].accent + "28",
                      border: `1px solid ${filtered[carouselIdx].accent}55`,
                      color: filtered[carouselIdx].accent,
                    }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Counter */}
              <div
                className="absolute top-4 right-4 g-bebas text-white text-sm px-3 py-1 rounded-full"
                style={{
                  background: "rgba(0,0,0,0.65)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(255,255,255,0.15)",
                }}>
                {carouselIdx + 1} / {filtered.length}
              </div>

              {/* Caption */}
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8">
                <h2
                  className="g-bebas text-white mb-1"
                  style={{ fontSize: "clamp(22px,4vw,44px)" }}>
                  {filtered[carouselIdx]?.title}
                </h2>
                <p className="g-body text-gray-300 text-sm max-w-md">
                  {filtered[carouselIdx]?.desc}
                </p>
              </div>

              {/* Expand hint */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <div
                  className="g-bebas text-white text-sm px-4 py-2 rounded-full"
                  style={{
                    background: "rgba(0,0,0,0.7)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    backdropFilter: "blur(8px)",
                    letterSpacing: "0.08em",
                  }}>
                  EXPAND
                </div>
              </div>
            </div>

            {/* Arrow buttons */}
            {["left", "right"].map((side) => (
              <button
                key={side}
                onClick={() => goCarousel(side === "left" ? -1 : +1)}
                className={`absolute ${side === "left" ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6"} top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center text-xl font-bold text-white transition-all duration-200 z-10`}
                style={{
                  background: "rgba(0,0,0,0.7)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontFamily: "sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f97316";
                  e.currentTarget.style.borderColor = "#f97316";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.7)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }}>
                {side === "left" ? "‹" : "›"}
              </button>
            ))}
          </div>

          {/* Dot strip */}
          <div className="flex justify-center gap-1.5 mb-4">
            {filtered.map((item, i) => (
              <button
                key={i}
                onClick={() => setCarouselIdx(i)}
                className="dot rounded-full transition-all duration-200"
                style={{
                  width: i === carouselIdx ? 22 : 6,
                  background:
                    i === carouselIdx
                      ? filtered[carouselIdx].accent
                      : "#374151",
                }}
              />
            ))}
          </div>

          {/* Thumbnail strip */}
          <div className="max-w-4xl mx-auto">
            <div ref={thumbsRef} className="thumb-strip">
              {filtered.map((item, i) => (
                <div
                  key={item.id}
                  onClick={() => setCarouselIdx(i)}
                  className={`thumb ${i === carouselIdx ? "active" : ""}`}
                  style={{
                    border:
                      i === carouselIdx
                        ? `2px solid ${item.accent}`
                        : "2px solid transparent",
                    boxShadow:
                      i === carouselIdx ? `0 0 14px ${item.accent}55` : "none",
                  }}>
                  <img src={item.img} alt={item.title} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ══════════════════════════════════════════
           LIGHTBOX
      ══════════════════════════════════════════ */}
      {selected && (
        <div
          className="lb-bg fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: "rgba(0,0,0,0.93)",
            backdropFilter: "blur(20px)",
          }}
          onClick={() => setSelected(null)}>
          <div
            className="lb-card relative w-full max-w-3xl rounded-3xl overflow-hidden"
            style={{
              border: `1px solid ${selected.accent}40`,
              boxShadow: `0 40px 120px rgba(0,0,0,0.9),0 0 60px ${selected.accent}20`,
            }}
            onClick={(e) => e.stopPropagation()}>
            {/* Main image */}
            <div
              className="relative"
              style={{ aspectRatio: "16/9", background: "#111" }}>
              <img
                src={selected.img}
                alt={selected.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                {selected.tags.map((tag) => (
                  <span
                    key={tag}
                    className="g-bebas text-[10px] px-2.5 py-0.5 rounded-full"
                    style={{
                      background: selected.accent + "28",
                      border: `1px solid ${selected.accent}55`,
                      color: selected.accent,
                    }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Info */}
            <div
              className="px-6 py-5"
              style={{
                background: "#0f0f0f",
                borderTop: `3px solid ${selected.accent}`,
              }}>
              <h2 className="g-bebas text-white text-2xl mb-1">
                {selected.title}
              </h2>
              <p className="g-body text-sm" style={{ color: "#9ca3af" }}>
                {selected.desc}
              </p>
              <p className="g-body text-xs mt-3" style={{ color: "#374151" }}>
                ← → arrow keys to navigate · Esc to close
              </p>
            </div>

            {/* Controls */}
            {[
              {
                label: "✕",
                pos: "absolute top-3 right-3",
                onClick: () => setSelected(null),
              },
              {
                label: "‹",
                pos: "absolute left-3 top-[38%]",
                onClick: () => lbNavigate(-1),
              },
              {
                label: "›",
                pos: "absolute right-3 top-[38%]",
                onClick: () => lbNavigate(+1),
              },
            ].map((btn) => (
              <button
                key={btn.label}
                onClick={(e) => {
                  e.stopPropagation();
                  btn.onClick();
                }}
                className={`${btn.pos} w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-all duration-200`}
                style={{
                  background: "rgba(0,0,0,0.7)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  fontSize: btn.label === "✕" ? "14px" : "22px",
                  fontFamily: "sans-serif",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#f97316";
                  e.currentTarget.style.borderColor = "#f97316";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(0,0,0,0.7)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                }}>
                {btn.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GridIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
      <rect x="0" y="0" width="6" height="6" rx="1" />
      <rect x="8" y="0" width="6" height="6" rx="1" />
      <rect x="0" y="8" width="6" height="6" rx="1" />
      <rect x="8" y="8" width="6" height="6" rx="1" />
    </svg>
  );
}

function CarouselIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="currentColor">
      <rect x="3" y="0" width="10" height="9" rx="1.5" />
      <rect x="0" y="1" width="2" height="7" rx="1" opacity="0.5" />
      <rect x="14" y="1" width="2" height="7" rx="1" opacity="0.5" />
      <rect x="5.5" y="11" width="2" height="1.5" rx="0.75" />
      <rect x="9" y="11" width="2" height="1.5" rx="0.75" opacity="0.4" />
    </svg>
  );
}
