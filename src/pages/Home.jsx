import { useRef } from "react"
import { NavLink } from "react-router-dom"
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion"
import useSEO from "../hooks/useSEO"
import heroImg from "../assets/images/hero.png"

import logo1 from "../assets/logos/logo1.png"
import logo2 from "../assets/logos/logo2.png"
import logo3 from "../assets/logos/logo3.png"
import logo4 from "../assets/logos/logo4.png"

import Stats from "../components/Stats"
import Testimonials from "../components/Testimonials"

// ── Inline icons ─────────────────────────────────────────────────────
const Icon = {
  Machinery: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21h18M5 21V10l4-3 4 3v11M13 21V8l3-2 3 2v13M9 13h0M16 11h0" />
    </svg>
  ),
  Workforce: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.6-3.5 3.4-5.5 6.5-5.5s5.9 2 6.5 5.5" />
      <circle cx="17" cy="7" r="2.5" />
      <path d="M16 13.5c2.5.2 4.4 2 5 5.5" />
    </svg>
  ),
  Equipment: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
    </svg>
  ),
  Delivery: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M1 4h13v13H1zM14 8h4l3 3v6h-7" />
      <circle cx="6" cy="19" r="2" />
      <circle cx="17" cy="19" r="2" />
    </svg>
  ),
  Quality: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" />
    </svg>
  ),
  Satisfaction: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 14s1.5 2 4 2 4-2 4-2" />
      <circle cx="9" cy="10" r="0.7" fill="currentColor" />
      <circle cx="15" cy="10" r="0.7" fill="currentColor" />
    </svg>
  ),
  Check: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12l5 5L20 7" />
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
}

// ── Magnetic button component ────────────────────────────────────────
function MagneticButton({ children, className, to, href, ...props }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springConfig = { damping: 15, stiffness: 150 }
  const springX = useSpring(x, springConfig)
  const springY = useSpring(y, springConfig)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.15)
    y.set((e.clientY - centerY) * 0.15)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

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

// ── Floating logo with 3D tilt ──────────────────────────────────────
function LogoFloat({ src, alt, duration, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay * 0.2 }}
      viewport={{ once: true }}
      className="corner-logo w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 perspective-1000"
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <div
        className="logo-card w-full h-full rounded-full bg-white/95 backdrop-blur-md
                    shadow-[0_8px_25px_rgba(15,42,68,0.15)] ring-1 ring-[#d4af37]/40
                    p-2.5 sm:p-3 transition-all duration-300 ease-out hover:scale-110 hover:-rotate-3 hover:shadow-[0_15px_40px_rgba(212,175,55,0.4)]
                    transform-style-3d"
      >
        <img src={src} alt={alt} className="w-full h-full object-contain" loading="lazy" />
      </div>
    </motion.div>
  )
}

function FloatingLogosStrip() {
  const logoItems = [
    { src: logo1, alt: "ISO Certification Badge", duration: 6, delay: 0 },
    { src: logo2, alt: "Quality Assurance Badge", duration: 7, delay: 0.6 },
    { src: logo3, alt: "Export Excellence Award", duration: 6.5, delay: 1.2 },
    { src: logo4, alt: "Chamber Certification Logo", duration: 7.5, delay: 0.3 },
  ]
  return (
    <section className="py-10 md:py-20 bg-gradient-to-b from-white to-[#f8fafc] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-3 mb-2"
        >
          <span className="h-px w-6 sm:w-8 bg-[#d4af37]/60" />
          <span className="text-[11px] sm:text-xs uppercase tracking-[0.25em] text-[#0f2a44]/70 font-semibold">
            Certified &amp; Recognized
          </span>
          <span className="h-px w-6 sm:w-8 bg-[#d4af37]/60" />
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-xs sm:text-sm text-gray-500 mb-6 md:mb-10"
        >
          Trusted credentials that back every export order we ship
        </motion.p>
        <div className="flex justify-center items-center flex-wrap gap-5 sm:gap-8 md:gap-14">
          {logoItems.map((item) => (
            <LogoFloat
              key={item.alt}
              src={item.src}
              alt={item.alt}
              duration={item.duration}
              delay={item.delay}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Registration cards ───────────────────────────────────────────────
function RegistrationBox() {
  const cards = [
    {
      id: "chamber",
      tag: "Chamber of Commerce",
      title: "Proud Chamber Member",
      desc: "An active member of the Chamber of Commerce, recognized for ethical business practices, compliance, and trade excellence.",
      accent: "from-amber-50/80 via-white to-amber-50/30",
      border: "border-[#d4af37]/30 hover:border-[#d4af37]",
    },
    {
      id: "fbr",
      tag: "Federal Board of Revenue",
      title: "Officially FBR Registered",
      desc: "HAS Enterprises is officially registered with the Federal Board of Revenue (FBR), Pakistan — reflecting our commitment to complete transparency and legal compliance.",
      ntn: "4239429-5",
      accent: "from-[#0f2a44] via-[#0f2a44] to-[#163a5d]",
      border: "border-[#0f2a44] hover:border-[#d4af37]/50",
    },
  ]

  return (
    <div className="relative">
      <div className="relative max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-2">
            Compliance &amp; Trust
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#0f2a44]">
            Registered, Recognized, <span className="text-[#d4af37]">Reliable</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-8 perspective-1000">
          {cards.map((c, i) => {
            const dark = c.id === "fbr"
            return (
              <motion.div
                key={c.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                viewport={{ once: true }}
                whileHover={{ y: -6, rotateX: 2, rotateY: dark ? -2 : 2 }}
                className={`group relative rounded-2xl p-6 sm:p-8 md:p-10 overflow-hidden
                            border ${c.border}
                            bg-gradient-to-br ${c.accent}
                            shadow-[0_15px_35px_-15px_rgba(15,42,68,0.18)]
                            transition-all duration-500 hover:shadow-[0_25px_50px_-15px_rgba(212,175,55,0.25)]
                            transform-style-3d`}
              >
                <div
                  className={`absolute -top-12 -right-12 w-36 sm:w-44 h-36 sm:h-44 rounded-full blur-3xl opacity-30
                               ${dark ? "bg-[#d4af37]" : "bg-[#0f2a44]"}`}
                />

                <div
                  className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4
                               ${dark ? "bg-[#d4af37]/20 text-[#d4af37]" : "bg-[#0f2a44]/10 text-[#0f2a44]"}`}
                >
                  <Icon.Check className="w-3.5 h-3.5" />
                  {c.tag}
                </div>

                <h3 className={`text-xl sm:text-2xl md:text-3xl font-bold mb-2.5 ${dark ? "text-white" : "text-[#0f2a44]"}`}>
                  {c.title}
                </h3>

                {c.ntn && (
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="inline-flex items-baseline gap-2 mb-3 px-3.5 py-1.5 rounded-xl bg-white/10 ring-1 ring-white/20 backdrop-blur-md"
                  >
                    <span className="text-xs uppercase tracking-wider text-white/70">NTN</span>
                    <span className="text-base sm:text-lg font-bold text-[#d4af37] tracking-widest">{c.ntn}</span>
                  </motion.div>
                )}

                <p className={`text-sm sm:text-base leading-6 sm:leading-7 ${dark ? "text-white/80" : "text-gray-600"}`}>
                  {c.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── Feature card with 3D tilt ───────────────────────────────────────
function FeatureCard({ feature, index }) {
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
    rotateY.set((x - 0.5) * 14)
    rotateX.set((0.5 - y) * 14)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: springRotateX,
        rotateY: springRotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative p-6 sm:p-8 rounded-2xl bg-white
                  border border-gray-100 shadow-[0_4px_20px_rgba(15,42,68,0.06)]
                  transition-all duration-500
                  hover:shadow-[0_20px_45px_rgba(15,42,68,0.12)]
                  hover:border-[#d4af37]/50 overflow-hidden cursor-default"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#d4af37]/0 to-[#d4af37]/0
                     group-hover:from-[#d4af37]/8 group-hover:to-transparent
                     transition-all duration-500"
      />

      <div className="relative" style={{ transform: "translateZ(20px)" }}>
        <div className="flex items-start justify-between mb-4 sm:mb-6">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 4 }}
            transition={{ type: "spring", stiffness: 400 }}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-[#0f2a44] to-[#163a5d]
                        flex items-center justify-center text-[#d4af37]
                        shadow-[0_6px_16px_rgba(15,42,68,0.2)]
                        ring-1 ring-[#d4af37]/30"
          >
            <feature.Icon className="w-6 h-6 sm:w-7 sm:h-7" />
          </motion.div>
          <span
            className="text-4xl sm:text-5xl font-bold text-gray-100 leading-none
                           transition-colors duration-500 group-hover:text-[#d4af37]/40"
          >
            0{index + 1}
          </span>
        </div>

        <div className="h-0.5 w-10 bg-[#d4af37] mb-3 sm:mb-4 rounded-full transition-all duration-500 group-hover:w-16" />
        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 text-[#0f2a44]">{feature.title}</h3>
        <p className="text-gray-600 leading-6 sm:leading-7 text-sm">{feature.text}</p>
      </div>
    </motion.div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────────────
export default function Home() {
  useSEO(
    "HAS-TEXTILES | Premium Garments & Made-Ups Manufacturer",
    "Leading Pakistani textile manufacturer providing export-quality fabrics and garments since 2012."
  )

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll()
  const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.05])

  const features = [
    { title: "Modern Machinery", text: "State-of-the-art textile machines ensuring consistent quality and high-volume production.", Icon: Icon.Machinery },
    { title: "Skilled Workforce", text: "Over 200 skilled professionals managing every stage from weaving to finishing.", Icon: Icon.Workforce },
    { title: "Modern Manufacturing", text: "International inspection standards to meet local and global export requirements.", Icon: Icon.Equipment },
    { title: "On-Time Delivery", text: "A reliable supply chain that honors commitments — every shipment, every deadline.", Icon: Icon.Delivery },
    { title: "Quality Assurance", text: "Every product undergoes strict inspections to ensure durability, precision, and international compliance.", Icon: Icon.Quality },
    { title: "Customer Satisfaction", text: "High-quality garments, reliable service, and long-term partnerships built on excellence.", Icon: Icon.Satisfaction },
  ]

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[85vh] md:min-h-screen flex items-center overflow-hidden">
        <motion.div style={{ opacity: heroOpacity, scale: heroScale }} className="absolute inset-0">
          <img
            src={heroImg}
            alt="HAS-ENTERPRISES Textile Manufacturing Facility"
            fetchPriority="high"
            className="hero-img-animate absolute inset-0 w-full h-full object-cover"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a44]/95 via-black/75 to-black/50" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,175,55,0.18),transparent_65%)]" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 text-white w-full pt-14 pb-12 md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full
                        bg-white/10 backdrop-blur-md border border-[#d4af37]/40 mb-4 sm:mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#d4af37] font-semibold">
              Est. 2012 · Export-Quality Manufacturer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.15] md:leading-[1.1] max-w-4xl"
          >
            HAS Enterprises –{" "}
            <span className="bg-gradient-to-r from-[#d4af37] via-amber-300 to-[#d4af37] bg-clip-text text-transparent">
              Quality Garments
            </span>{" "}
            &amp; Made-Ups Manufacturer &amp; Exporter
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl leading-relaxed font-light"
          >
            A professional garment manufacturing company specializing in high-quality apparel
            production and international export — delivering premium garments to clients
            around the world.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <MagneticButton
              href="#why-choose"
              className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
                         bg-gradient-to-r from-[#d4af37] to-amber-400 text-[#0f2a44] font-semibold text-sm sm:text-base
                         shadow-[0_8px_25px_rgba(212,175,55,0.4)]
                         hover:shadow-[0_15px_40px_rgba(212,175,55,0.6)]
                         transition-all duration-300"
            >
              Explore Our Capabilities
              <Icon.Arrow className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton
              to="/contact"
              className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full
                         bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold text-sm sm:text-base
                         hover:bg-white/20 hover:border-white/50 transition-all duration-300"
            >
              Contact Us
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="mt-8 sm:mt-12 md:mt-14 grid grid-cols-3 gap-3 sm:gap-6 max-w-2xl"
          >
            {[
              { k: "14+", v: "Years of Excellence" },
              { k: "200+", v: "Skilled Professionals" },
              { k: "Global", v: "Export Reach" },
            ].map((s, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.05, x: 3 }}
                transition={{ type: "spring", stiffness: 400 }}
                className="border-l-2 border-[#d4af37]/80 pl-2.5 sm:pl-4 bg-white/5 p-2 sm:p-3 rounded-r-xl backdrop-blur-xs"
              >
                <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#d4af37]">{s.k}</div>
                <div className="text-[11px] sm:text-xs md:text-sm text-gray-300 mt-0.5 sm:mt-1 font-medium">{s.v}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="hidden sm:block absolute bottom-6 left-1/2 -translate-x-1/2 scroll-indicator">
          <div className="w-5 h-9 rounded-full border-2 border-white/40 flex justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-white/70" />
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section id="why-choose" className="relative py-14 sm:py-20 md:py-28 bg-white overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-[#d4af37]/5 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#0f2a44]/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-10 md:mb-16"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-[#d4af37] font-semibold mb-2">
              What Sets Us Apart
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#0f2a44]">
              Why Choose <span className="text-[#d4af37]">HAS-ENTERPRISES</span>?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Six pillars of manufacturing excellence that have made us a trusted partner for global clients.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8 perspective-1000">
            {features.map((f, i) => (
              <FeatureCard key={f.title} feature={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      <Stats />
      <Testimonials />

      <FloatingLogosStrip />

      {/* ── FBR / CHAMBER ─────────────────────────────────────────── */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#f8fafc]">
        <RegistrationBox />
      </section>
    </>
  )
}