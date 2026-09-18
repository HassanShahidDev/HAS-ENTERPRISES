import { useRef } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"
import { NavLink } from "react-router-dom"
import useSEO from "../hooks/useSEO"
import aboutImg from "../assets/images/about.png"
import ownerImg from "../assets/images/owner.png"
import ceoImg from "../assets/images/ceo.png"

/* ── Magnetic button ────────────────────────────────────────────── */
function MagneticButton({ children, className, to, href, ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { damping: 15, stiffness: 150 })
  const springY = useSpring(y, { damping: 15, stiffness: 150 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.15)
    y.set((e.clientY - centerY) * 0.15)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0) }

  if (to) {
    return (
      <motion.div
        ref={ref}
        style={{ x: springX, y: springY, display: "inline-block" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <NavLink to={to} className={className} {...props}>
          {children}
        </NavLink>
      </motion.div>
    )
  }

  if (href) {
    return (
      <motion.a
        ref={ref}
        style={{ x: springX, y: springY, display: "inline-block" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        href={href}
        className={className}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      {...props}
    >
      {children}
    </motion.button>
  )
}

/* ── Declarative Framer Motion Reveal ────────────────────────────────── */
function Reveal({ children, from = "up", delay = 0, className = "" }) {
  const yOffset = from === "up" ? 25 : from === "down" ? -25 : 0
  const xOffset = from === "left" ? -30 : from === "right" ? 30 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, x: xOffset }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.5, delay: delay / 1000, ease: "easeOut" }}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* ── Inline icons ───────────────────────────────────────────────── */
const Icon = {
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  ),
  Workers: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.5 3.4-5.5 6.5-5.5s5.9 2 6.5 5.5" />
      <circle cx="17" cy="7" r="2.5" />
      <path d="M16 13.5c2.5.2 4.4 2 5 5.5" />
    </svg>
  ),
  Globe: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  ),
  Quality: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
    </svg>
  ),
  Factory: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21h18M5 21V10l4-3 4 3v11M13 21V8l3-2 3 2v13" />
      <path d="M9 14h0M16 12h0" />
    </svg>
  ),
  Calendar: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
}

/* ── Leader image with 3D perspective tilt ─────────────────── */
function LeaderImage({ src, alt, name, role, badgeSide = "left", accent = "Owner" }) {
  const cardRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springConfig = { damping: 20, stiffness: 300 }
  const springRotateX = useSpring(rotateX, springConfig)
  const springRotateY = useSpring(rotateY, springConfig)

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    rotateY.set((x - 0.5) * 12)
    rotateX.set((0.5 - y) * 12)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  const accentColor = accent === "CEO"
    ? "from-[#0f2a44]/50 to-[#d4af37]/40"
    : "from-[#d4af37]/50 to-[#0f2a44]/40"

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative group perspective-1000"
    >
      <div className={`absolute -inset-3 rounded-2xl bg-gradient-to-br ${accentColor}
                       opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500`} />

      <img
        src={src}
        alt={alt}
        className="relative w-full h-[360px] sm:h-[460px] object-cover rounded-2xl shadow-2xl
                   transition-transform duration-700 group-hover:scale-[1.02]"
        loading="lazy"
      />

      <div
        className="absolute top-4 right-4 px-3 py-1 rounded-full
                    bg-[#0f2a44]/90 backdrop-blur-md text-[#d4af37] text-[11px] sm:text-xs font-semibold
                    uppercase tracking-widest border border-[#d4af37]/30 shadow-lg"
        style={{ transform: "translateZ(30px)" }}
      >
        {accent}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        style={{ transform: "translateZ(40px)" }}
        className={`absolute -bottom-5 sm:-bottom-6 ${badgeSide === "left" ? "left-4 sm:left-6" : "right-4 sm:right-6"}
                    bg-white/95 backdrop-blur-md rounded-xl shadow-2xl px-4 sm:px-6 py-3 sm:py-4 border-l-4 border-[#d4af37]
                    max-w-[210px] sm:max-w-[250px] border border-gray-100`}
      >
        <p className="font-semibold text-[#0f2a44] leading-tight text-sm sm:text-base">{name}</p>
        <p className="text-xs sm:text-sm text-gray-500 font-medium">{role}</p>
      </motion.div>

      <div className="absolute top-3 left-3 w-5 h-5 border-l-2 border-t-2 border-[#d4af37] rounded-tl-md" />
      <div className="absolute bottom-3 right-3 w-5 h-5 border-r-2 border-b-2 border-[#d4af37] rounded-br-md" />
    </motion.div>
  )
}

/* ── Mini stat chip ─────────────────────────────────────────────── */
function MiniStat({ Icon: I, value, label }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -2 }}
      transition={{ type: "spring", stiffness: 400 }}
      className="flex items-center gap-2.5 sm:gap-3 px-3.5 sm:px-4.5 py-2.5 sm:py-3 rounded-xl bg-white/10 backdrop-blur-md
                  border border-white/20 shadow-md"
    >
      <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-[#d4af37]/20 flex items-center justify-center text-[#d4af37] border border-[#d4af37]/30 shrink-0">
        <I className="w-4 h-4 sm:w-5 sm:h-5" />
      </div>
      <div>
        <div className="text-white font-bold leading-tight text-xs sm:text-base">{value}</div>
        <div className="text-[10px] sm:text-xs text-white/80 font-medium">{label}</div>
      </div>
    </motion.div>
  )
}

/* ── Principles card with 3D tilt ───────────────────────────────── */
function PrincipleCard({ Icon: I, title, desc, index }) {
  const cardRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { damping: 20, stiffness: 300 })
  const springY = useSpring(rotateY, { damping: 20, stiffness: 300 })

  const handleMouseMove = (e) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    rotateY.set((x - 0.5) * 12)
    rotateX.set((0.5 - y) * 12)
  }

  const handleMouseLeave = () => { rotateX.set(0); rotateY.set(0) }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
      className="group relative p-6 sm:p-7 rounded-2xl bg-white border border-gray-100
                  shadow-[0_4px_20px_rgba(15,42,68,0.06)]
                  transition-all duration-500 hover:shadow-2xl hover:border-[#d4af37]/40 cursor-default"
    >
      <div className="flex items-start gap-3.5 sm:gap-4" style={{ transform: "translateZ(20px)" }}>
        <motion.div
          whileHover={{ scale: 1.1, rotate: 3 }}
          transition={{ type: "spring", stiffness: 400 }}
          className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#0f2a44] to-[#163a5d]
                      flex items-center justify-center text-[#d4af37] shadow-md border border-[#d4af37]/30"
        >
          <I className="w-5 h-5 sm:w-6 sm:h-6" />
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h3 className="font-bold text-[#0f2a44] text-base sm:text-lg">{title}</h3>
            <span className="text-xs font-bold text-gray-300 group-hover:text-[#d4af37] transition-colors">
              0{index}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-5 sm:leading-6">{desc}</p>
        </div>
      </div>
    </motion.div>
  )
}

/* ── Main Page Component ───────────────────────────────────────── */
export default function About() {
  useSEO(
    "About Us | HAS-ENTERPRISES Textile Exporter",
    "HAS-ENTERPRISES is a leading Pakistani textile manufacturer established in 2012."
  )

  const principles = [
    { Icon: Icon.Quality, title: "Quality First", desc: "Every garment passes strict inspections at each stage — from raw material to final packing.", index: 1 },
    { Icon: Icon.Workers, title: "People-Powered", desc: "200+ trained professionals whose craft and care make every order possible.", index: 2 },
    { Icon: Icon.Globe, title: "Global Standards", desc: "Production aligned with international export requirements and ethical practices.", index: 3 },
    { Icon: Icon.Factory, title: "Modern Facility", desc: "Dedicated sections for cutting, stitching, embroidery, washing and finishing run in parallel.", index: 4 },
  ]

  return (
    <>
      {/* ── HERO INTRO ─────────────────────────────────────────────── */}
      <section className="relative min-h-[55vh] md:min-h-[70vh] flex items-end overflow-hidden pb-10 md:pb-16">
        <img
          src={aboutImg}
          alt="HAS-ENTERPRISES Factory"
          className="hero-img-animate absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#0f2a44]/95 via-[#0f2a44]/70 to-[#0f2a44]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.18),transparent_60%)]" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 text-white w-full">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full
                            bg-white/10 backdrop-blur-md border border-[#d4af37]/40 mb-4 sm:mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
              <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#d4af37] font-semibold">
                Since 2012 · Made in Pakistan
              </span>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.08] max-w-4xl">
              The story behind{" "}
              <span className="bg-gradient-to-r from-[#d4af37] via-amber-300 to-[#d4af37] bg-clip-text text-transparent">
                HAS-ENTERPRISES
              </span>
            </h1>
          </Reveal>

          <Reveal delay={220}>
            <p className="mt-3 sm:mt-6 text-sm sm:text-lg text-gray-200 max-w-2xl leading-relaxed font-light">
              A trusted name in garment manufacturing — combining skilled
              craftsmanship with modern production techniques for clients
              across international markets.
            </p>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-6 sm:mt-10 flex flex-wrap gap-2.5 sm:gap-3">
              <MiniStat Icon={Icon.Calendar} value="Since 2012" label="Established" />
              <MiniStat Icon={Icon.Workers} value="200+" label="Skilled workers" />
              <MiniStat Icon={Icon.Globe} value="Global" label="Export reach" />
              <MiniStat Icon={Icon.Quality} value="100%" label="Quality inspected" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── INTRO COPY ─────────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6">
          <Reveal>
            <p className="text-center text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
              Who We Are
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-3 text-[#0f2a44]">
              Crafting quality garments for the world
            </h2>
            <div className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mb-6 sm:mb-10 rounded-full" />
          </Reveal>

          <Reveal delay={120}>
            <div className="grid md:grid-cols-2 gap-6 sm:gap-12 text-gray-600 leading-7 sm:leading-8 text-sm sm:text-base">
              <p>
                HAS Enterprises is a trusted name in the garment manufacturing
                industry. We specialize in producing high-quality clothing for
                international markets, combining skilled craftsmanship with
                modern production techniques.
              </p>
              <p>
                Our factory is equipped with advanced machinery and a dedicated
                workforce that ensures efficiency and consistency in every
                order. We focus on delivering garments that meet global quality
                standards while maintaining ethical production practices.
              </p>
              <p className="md:col-span-2 text-center text-[#0f2a44] font-medium italic border-t border-b border-[#d4af37]/30 py-4 sm:py-6 text-base sm:text-lg">
                "With years of experience in apparel manufacturing and export,
                HAS Enterprises has built strong relationships with international
                clients who rely on us for quality, reliability, and
                professionalism."
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FACTORY SECTION ────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-24 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 md:gap-14 items-center">
            <Reveal from="left">
              <div className="relative perspective-1000">
                <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-[#d4af37]/20 to-[#0f2a44]/10 blur-2xl" />
                <img
                  src={aboutImg}
                  alt="HAS-ENTERPRISES Factory"
                  className="hero-img-animate relative w-full h-[300px] sm:h-[440px] object-cover rounded-2xl shadow-2xl"
                  loading="lazy"
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, y: -4 }}
                  className="absolute -bottom-5 -right-3 sm:-right-4 px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-[#0f2a44] text-white shadow-2xl cursor-default border border-[#d4af37]/30"
                >
                  <div className="text-xl sm:text-2xl font-bold text-[#d4af37]">200+</div>
                  <div className="text-[10px] sm:text-xs text-white/80 font-medium">Skilled workers</div>
                </motion.div>
              </div>
            </Reveal>

            <Reveal from="right" delay={100}>
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
                Our Facility
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-[#0f2a44]">
                Factory &amp; Workforce
              </h2>
              <p className="text-gray-600 leading-6 sm:leading-8 mb-4 text-sm sm:text-base">
                With over <strong className="text-[#0f2a44]">200+ skilled workers</strong>,
                HAS Enterprises operates modern machinery capable of
                fulfilling bulk orders without compromising on quality or
                turnaround time.
              </p>
              <p className="text-gray-600 leading-6 sm:leading-8 mb-4 text-sm sm:text-base">
                Our facility is organized into dedicated sections for
                fabric inspection, cutting, stitching, embroidery, washing,
                and finishing — allowing us to manage large and complex
                orders in parallel without delays.
              </p>
              <p className="text-gray-600 leading-6 sm:leading-8 text-sm sm:text-base">
                Each stage is inspected before moving to the next, so defects
                are caught early rather than at the end of the line.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES BAND ────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Reveal className="text-center mb-8 md:mb-14">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
              What We Stand For
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f2a44]">
              Principles that guide every order
            </h2>
            <div className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mt-3 rounded-full" />
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 perspective-1000">
            {principles.map((p) => (
              <PrincipleCard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* ── LEADERSHIP ─────────────────────────────────────────────── */}
      <section className="py-16 sm:py-22 md:py-28 bg-gradient-to-b from-[#f8fafc] to-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <Reveal className="mb-10 md:mb-20">
            <p className="text-center text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
              Leadership
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-2 text-[#0f2a44]">
              The People Behind HAS-ENTERPRISES
            </h2>
            <p className="text-center text-gray-600 max-w-2xl mx-auto text-xs sm:text-base">
              Decades of textile expertise, hands-on involvement in every major
              decision, and a personal stake in every order we ship.
            </p>
          </Reveal>

          {/* OWNER */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center mb-16 md:mb-32">
            <Reveal from="left">
              <div className="relative">
                <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
                  Owner &amp; Founder
                </p>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-[#0f2a44]">
                  Malik Abdullah Sattar
                </h3>

                <div className="space-y-3 text-gray-600 leading-6 sm:leading-8 text-sm sm:text-base">
                  <p>
                    The key holder of HAS Enterprises, with decades of
                    hands-on experience in the textile industry. His deep
                    understanding of fabric quality, machinery, and workforce
                    management has shaped the way this factory operates today.
                  </p>
                  <p>
                    Under his leadership, the factory has grown into a trusted
                    name across Pakistan, supplying fabric to multiple markets
                    and building long-term relationships with clients.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["Decades of expertise", "Hands-on quality", "Long-term client focus"].map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                                bg-[#d4af37]/10 text-[#0f2a44] text-[11px] sm:text-xs font-semibold
                                border border-[#d4af37]/30 cursor-default"
                    >
                      <Icon.Check className="w-3.5 h-3.5 text-[#d4af37]" /> {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal from="right" delay={100} className="pb-6 md:pb-10">
              <LeaderImage
                src={ownerImg}
                alt="Owner Malik Abdullah Sattar"
                name="Malik Abdullah Sattar"
                role="Owner & Key Holder"
                badgeSide="right"
                accent="Owner"
              />
            </Reveal>
          </div>

          {/* CEO */}
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <Reveal from="left" delay={80} className="order-1 md:order-1 pb-6 md:pb-10">
              <LeaderImage
                src={ceoImg}
                alt="CEO Sammar sattar malik"
                name="Sammar sattar malik"
                role="CEO"
                badgeSide="left"
                accent="CEO"
              />
            </Reveal>

            <Reveal from="right" delay={160} className="order-2 md:order-2">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
                  Strategy &amp; Operations
                </p>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-[#0f2a44]">
                  Sammar sattar malik
                </h3>

                <div className="space-y-3 text-gray-600 leading-6 sm:leading-8 text-sm sm:text-base">
                  <p>
                    Oversees strategic planning, operations, and future
                    expansion. Works closely with production teams to make
                    sure every order moves through the factory on schedule.
                  </p>
                  <p>
                    His vision focuses on modernizing textile production while
                    maintaining quality and trust — leading initiatives to
                    upgrade machinery and expand export markets.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["Strategic planning", "Operations excellence", "Export expansion"].map((t) => (
                    <motion.span
                      key={t}
                      whileHover={{ scale: 1.05 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full
                                bg-[#0f2a44]/5 text-[#0f2a44] text-[11px] sm:text-xs font-semibold
                                border border-[#0f2a44]/15 cursor-default"
                    >
                      <Icon.Check className="w-3.5 h-3.5 text-[#d4af37]" /> {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── CTA STRIP ──────────────────────────────────────────────── */}
      <section className="relative py-14 sm:py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f2a44] via-[#0f2a44] to-[#163a5d]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,rgba(212,175,55,0.18),transparent_60%)]" />

        <div className="relative max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-2">
              Ready to work with us?
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-3">
              Let's build something{" "}
              <span className="bg-gradient-to-r from-[#d4af37] via-amber-300 to-[#d4af37] bg-clip-text text-transparent">
                exceptional
              </span>{" "}
              together
            </h2>
            <p className="text-white/70 max-w-2xl mx-auto mb-6 font-light text-xs sm:text-base">
              Whether you have a detailed spec sheet or just an idea — our team
              is ready to help you turn it into a finished product.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <MagneticButton
                to="/contact"
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
                           bg-gradient-to-r from-[#d4af37] to-amber-400 text-[#0f2a44] font-semibold text-sm sm:text-base
                           shadow-[0_8px_25px_rgba(212,175,55,0.4)]
                           hover:shadow-[0_15px_40px_rgba(212,175,55,0.6)]
                           transition-all duration-300"
              >
                Start a Conversation
                <Icon.Arrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton
                to="/products"
                className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
                           bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold text-sm sm:text-base
                           hover:bg-white/20 hover:border-white/50 transition-all duration-300"
              >
                View Our Products
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}