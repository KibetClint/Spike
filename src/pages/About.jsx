import { Link } from "react-router-dom";

const WHATSAPP_NUMBER = "254715975579";
const WHATSAPP_MSG =
  "Hello! I would like to book a Spike Expeditions Rally tour.";

export default function About() {
  return (
    <div className="pt-20 font-sans bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800;900&family=Caveat:wght@600&family=DM+Sans:wght@400;500&display=swap');
        .font-display { font-family: 'Barlow Condensed', sans-serif; }
        .font-script  { font-family: 'Caveat', cursive; }
        .font-body    { font-family: 'DM Sans', sans-serif; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(24px);} to{opacity:1;transform:translateY(0);} }
        .anim-fade-up { animation: fadeUp 0.6s ease forwards; }
        .section-label::before {
          content:''; display:inline-block; width:26px; height:2px;
          background:#f97316; margin-right:10px; vertical-align:middle;
        }
        .pill-btn { position:relative; overflow:hidden; }
        .pill-btn::before {
          content:''; position:absolute; top:0; left:-100%; width:100%; height:100%;
          background:rgba(255,255,255,0.15); transform:skewX(-20deg); transition:left 0.4s ease;
        }
        .pill-btn:hover::before { left:120%; }
      `}</style>

      {/* ══ HERO ══ */}
      <section className="relative py-28 bg-amber-50 overflow-hidden">
        {/* Top bar */}
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-orange-500 via-amber-400 to-green-600" />

        {/* Dot texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle,#f97316 1px,transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Ghost text */}
        <div
          className="font-display absolute right-[-2%] top-1/2 -translate-y-1/2 select-none pointer-events-none font-black leading-none"
          style={{
            fontSize: "clamp(120px,20vw,280px)",
            WebkitTextStroke: "1px rgba(249,115,22,0.08)",
            color: "transparent",
            letterSpacing: "-0.03em",
          }}>
          ABOUT
        </div>

        <div className="relative max-w-7xl mx-auto px-6 sm:px-10 text-center">
          <p className="font-script text-3xl text-orange-400 mb-2">Our Story</p>
          <h1
            className="font-display font-black text-stone-900 leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(52px,9vw,120px)" }}>
            ABOUT <span className="text-orange-500">US</span>
          </h1>
          <p className="font-body text-stone-500 text-lg max-w-xl mx-auto leading-relaxed">
            Kenya's premier WRC Safari Rally experience agency — born from
            passion, built on trust.
          </p>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 inset-x-0">
          <svg
            viewBox="0 0 1440 48"
            className="w-full block"
            preserveAspectRatio="none">
            <path d="M0,24C480,48 960,0 1440,24L1440,48L0,48Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ══ WHO WE ARE ══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <span className="section-label font-display text-xs tracking-[0.22em] uppercase text-orange-500 font-bold inline-block mb-4">
                Who We Are
              </span>
              <h2
                className="font-display font-black leading-none tracking-tight text-stone-900 mb-8"
                style={{ fontSize: "clamp(36px,5vw,72px)" }}>
                SPIKE <span className="text-orange-500">EXPEDITIONS</span>
              </h2>
              <div className="font-body text-stone-500 leading-relaxed space-y-4 text-[1.05rem]">
                <p>
                  Spike Expeditions is Kenya's premier rally experience agency,
                  founded with a single mission: to make the thrilling world of
                  safari rally racing accessible to everyone. We bridge the gap
                  between passionate motorsport fans and one of East Africa's
                  most spectacular sporting events.
                </p>
                <p>
                  Based in the scenic Rift Valley region, we serve clients from
                  Kericho, Kaplong, Litein, Bomet, and surrounding areas. Our
                  deep roots in the local community mean we understand what our
                  clients need — and we deliver with pride and professionalism.
                </p>
                <p>
                  The WRC Safari Rally in Naivasha is one of the world's most
                  iconic rallying events. We ensure you experience it in
                  comfort, style, and safety — leaving nothing to chance.
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-5">
              {[
                {
                  emoji: "🏁",
                  title: "Founded",
                  value: "2020",
                  desc: "Years of excellence in rally tourism",
                  border: "border-orange-200",
                  accent: "text-orange-500",
                },
                {
                  emoji: "👥",
                  title: "Happy Clients",
                  value: "100+",
                  desc: "Satisfied rally enthusiasts served",
                  border: "border-green-200",
                  accent: "text-green-600",
                },
                {
                  emoji: "🗺️",
                  title: "Pickup Points",
                  value: "4",
                  desc: "Convenient locations across the region",
                  border: "border-amber-200",
                  accent: "text-amber-500",
                },
                {
                  emoji: "⭐",
                  title: "Rating",
                  value: "5.0",
                  desc: "Perfect client satisfaction score",
                  border: "border-sky-200",
                  accent: "text-sky-500",
                },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`bg-white rounded-2xl p-6 text-center border-2 ${stat.border} shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}>
                  <span className="text-4xl block mb-3">{stat.emoji}</span>
                  <div
                    className={`font-display font-black text-4xl ${stat.accent} leading-none`}>
                    {stat.value}
                  </div>
                  <div className="font-display font-bold text-stone-800 text-base mt-1 tracking-wide">
                    {stat.title}
                  </div>
                  <div className="font-body text-stone-400 text-xs mt-1 leading-relaxed">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="bg-stone-900 overflow-hidden py-4">
        <style>{`@keyframes marquee{from{transform:translateX(0);}to{transform:translateX(-50%);}} .anim-marquee{animation:marquee 28s linear infinite;}`}</style>
        <div className="anim-marquee flex whitespace-nowrap w-max">
          {Array(10)
            .fill([
              "🏎️ WRC Safari Rally",
              "🌍 Naivasha, Kenya",
              "🏁 Est. 2020",
              "🦁 Wildlife & Rally",
              "📸 Free Photography",
              "🚌 4 Pickup Points",
            ])
            .flat()
            .map((item, i) => (
              <span
                key={i}
                className="font-display font-bold text-sm tracking-widest uppercase text-white/60 px-8">
                {item} <span className="opacity-30 ml-8">·</span>
              </span>
            ))}
        </div>
      </div>

      {/* ══ WHAT WE DO ══ */}
      <section className="py-24 bg-orange-50">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="section-label font-display text-xs tracking-[0.22em] uppercase text-orange-500 font-bold inline-block mb-4">
              Our Services
            </span>
            <h2
              className="font-display font-black text-stone-900 leading-none tracking-tight"
              style={{ fontSize: "clamp(36px,6vw,80px)" }}>
              WHAT WE <span className="text-orange-500">DO</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "🚌",
                title: "Rally Transport",
                topColor: "border-t-orange-500",
                iconBg: "bg-orange-50",
                desc: "Premium, fully equipped transport from Kericho, Kaplong, Litein & Bomet to Naivasha. Licensed drivers, experienced routes.",
              },
              {
                icon: "🎟️",
                title: "Curated Rally Packages",
                topColor: "border-t-green-500",
                iconBg: "bg-green-50",
                desc: "All-inclusive packages covering transport, snacks, water, entertainment, and free photography. We handle logistics so you enjoy the experience.",
              },
              {
                icon: "📸",
                title: "Photography & Memories",
                topColor: "border-t-amber-500",
                iconBg: "bg-amber-50",
                desc: "Professional on-location photography capturing your rally experience. High-resolution images shared digitally — your memories, perfectly preserved.",
              },
              {
                icon: "🦁",
                title: "Safari Add-ons",
                topColor: "border-t-sky-500",
                iconBg: "bg-sky-50",
                desc: "Arrange add-on safari experiences at Hell's Gate National Park, Lake Naivasha boat rides, and more. Nature meets motorsport.",
              },
              {
                icon: "🤝",
                title: "Group & Corporate Bookings",
                topColor: "border-t-purple-500",
                iconBg: "bg-purple-50",
                desc: "Groups of all sizes, dedicated coordination, branding opportunities, and tailored packages for corporate teams and clubs.",
              },
              {
                icon: "📱",
                title: "Dedicated Support",
                topColor: "border-t-pink-500",
                iconBg: "bg-pink-50",
                desc: "Our WhatsApp support line is always available. Real humans, real answers, real care — before, during, and after your experience.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`bg-white rounded-2xl p-7 border-t-4 ${item.topColor} shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300`}>
                <div
                  className={`w-14 h-14 ${item.iconBg} rounded-2xl flex items-center justify-center text-3xl mb-5`}>
                  {item.icon}
                </div>
                <h3 className="font-display font-bold text-xl text-stone-800 mb-2 tracking-wide">
                  {item.title}
                </h3>
                <p className="font-body text-stone-500 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ OUR VALUES ══ */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-16">
            <span className="section-label font-display text-xs tracking-[0.22em] uppercase text-orange-500 font-bold inline-block mb-4">
              What Drives Us
            </span>
            <h2
              className="font-display font-black text-stone-900 leading-none tracking-tight"
              style={{ fontSize: "clamp(36px,6vw,80px)" }}>
              OUR <span className="text-orange-500">VALUES</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                emoji: "🛡️",
                title: "Safety First",
                desc: "Every vehicle is inspected. Every driver is vetted. Your safety is non-negotiable.",
                bg: "bg-orange-50",
                border: "border-orange-200",
                accent: "text-orange-500",
              },
              {
                emoji: "💎",
                title: "Quality",
                desc: "From the snacks we pack to the photos we take — we obsess over every detail.",
                bg: "bg-amber-50",
                border: "border-amber-200",
                accent: "text-amber-500",
              },
              {
                emoji: "🌍",
                title: "Community",
                desc: "Proud Kenyans celebrating our culture, sport, and natural beauty.",
                bg: "bg-green-50",
                border: "border-green-200",
                accent: "text-green-600",
              },
              {
                emoji: "🔥",
                title: "Passion",
                desc: "We love rally racing. That passion makes every trip extraordinary.",
                bg: "bg-red-50",
                border: "border-red-200",
                accent: "text-red-500",
              },
            ].map((v, i) => (
              <div
                key={i}
                className={`${v.bg} border-2 ${v.border} rounded-2xl p-8 text-center hover:-translate-y-2 hover:shadow-lg transition-all duration-300 group`}>
                <div className="text-5xl mb-4">{v.emoji}</div>
                <h3
                  className={`font-display font-black text-2xl ${v.accent} mb-2 tracking-wide`}>
                  {v.title}
                </h3>
                <p className="font-body text-stone-500 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TEAM / TRUST STRIP ══ */}
      <section className="py-16 bg-amber-50 border-y-2 border-orange-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "100+", label: "Happy Clients", icon: "😊" },
              { n: "5★", label: "Average Rating", icon: "⭐" },
              { n: "4", label: "Pickup Locations", icon: "📍" },
              { n: "WRC", label: "Official Rally", icon: "🏁" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl mb-2">{s.icon}</div>
                <div className="font-display font-black text-4xl text-orange-500 leading-none">
                  {s.n}
                </div>
                <div className="font-display font-bold text-xs tracking-[0.18em] uppercase text-stone-400 mt-1">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section className="py-24 bg-orange-500 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg,white 0,white 2px,transparent 2px,transparent 26px)",
          }}
        />
        <div className="absolute -top-1/2 -right-1/4 w-[500px] h-[500px] rounded-full bg-white/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-10 text-center">
          <p className="font-script text-3xl text-white/70 mb-2">
            Ready to experience it?
          </p>
          <h2
            className="font-display font-black text-white leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(44px,7vw,96px)" }}>
            JOIN THE
            <br />
            RALLY FAMILY
          </h2>
          <p className="font-body text-white/80 text-lg leading-relaxed mb-10 max-w-xl mx-auto">
            Whether you're a lifelong motorsport fan or experiencing your first
            rally, Spike Expeditions guarantees an unforgettable journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MSG)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pill-btn inline-flex items-center gap-2 bg-white text-orange-600 hover:bg-orange-50 font-display font-black tracking-widest uppercase text-base px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105 shadow-xl">
              <WhatsAppIcon className="w-5 h-5 text-green-500" />
              Book via WhatsApp
            </a>
            <Link
              to="/booking"
              className="pill-btn inline-flex items-center gap-2 bg-black/20 border-2 border-white/40 hover:border-white text-white font-display font-black tracking-widest uppercase text-base px-10 py-4 rounded-xl transition-all duration-200 hover:scale-105">
              <CalendarIcon className="w-5 h-5" />
              Book via Website
            </Link>
          </div>
          <div className="flex items-center justify-center gap-5 text-white/60 text-sm font-body">
            <span>📞 +254 715 975 579</span>
            <span className="opacity-40">·</span>
            <span>@spiketours</span>
          </div>
        </div>
      </section>
    </div>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function CalendarIcon({ className }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  );
}
