import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion"
import { useRef } from "react"
import { FaLeaf, FaRulerCombined, FaGlobeAmericas } from "react-icons/fa"
import useSEO from "../hooks/useSEO"
import AnimateOnScroll from "../components/AnimateOnScroll"
import ProductGallery from "../components/ProductGallery"

/* ── 3D Tilt Card ───────────────────────────────────────────────── */
function TiltCard({ children, className = "" }) {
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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Products() {
  useSEO(
    "Products | HAS-ENTERPRISES Textile Manufacturer",
    "At HAS Enterprises, we manufacture a wide range of high-quality export garments crafted with premium fabrics and precision."
  )

  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, -80])

  const stats = [
    { label: "Export Quality" },
    { label: "200+ Workforce" },
    { label: "Since 2012" },
    { label: "Global Clients" },
  ]

  const highlights = [
    {
      icon: <FaLeaf />,
      title: "Premium Fabrics",
      desc: "Sourced and inspected fabrics that hold up to durability, comfort, and colorfastness standards.",
    },
    {
      icon: <FaRulerCombined />,
      title: "Precision Craftsmanship",
      desc: "Every garment is cut, stitched, and finished to consistent measurements and specifications.",
    },
    {
      icon: <FaGlobeAmericas />,
      title: "Built for Export",
      desc: "Production and packaging built around the standards international buyers expect on arrival.",
    },
  ]

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative bg-[#0f2a44] py-14 sm:py-20 md:py-28 text-white text-center overflow-hidden">
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute -top-24 -left-24 w-80 h-80 bg-[#d4af37]/15 rounded-full blur-3xl"
        />
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2"
          >
            What We Manufacture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold"
          >
            Our Products
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mt-4 mb-6 rounded-full"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-200 max-w-2xl mx-auto leading-7 sm:leading-8 font-light text-xs sm:text-lg"
          >
            At HAS Enterprises, we manufacture a wide range of high-quality
            garments designed to meet international standards. Our products
            are crafted using premium fabrics, modern machinery, and skilled
            workmanship to ensure durability, comfort, and style.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mt-6 sm:mt-10"
          >
            {stats.map((s, i) => (
              <motion.span
                key={s.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
                whileHover={{ scale: 1.08, y: -3 }}
                className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/20 bg-white/10 text-xs sm:text-sm text-white backdrop-blur-md
                           hover:border-[#d4af37] hover:bg-[#d4af37]/20 transition-all duration-300 cursor-default font-medium"
              >
                {s.label}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-12 sm:py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-5 sm:px-6 text-center">
          <AnimateOnScroll animation="fade-up">
            <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
              Quality First
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 text-[#0f2a44]">
              Quality Garments for Every Need
            </h2>
            <div className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mb-6 rounded-full" />
            <p className="text-gray-600 leading-7 sm:leading-8 max-w-2xl mx-auto text-xs sm:text-base">
              From production to global delivery, HAS Enterprises provides
              trusted garment manufacturing solutions worldwide.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="pb-14 sm:pb-20 md:pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-8 perspective-1000">
            {highlights.map((h, i) => (
              <AnimateOnScroll key={h.title} animation="fade-up" delay={i * 0.1}>
                <TiltCard className="group h-full">
                  <div className="h-full bg-[#f8fafc] rounded-2xl p-6 sm:p-8 text-center border border-gray-100
                                  hover:border-[#d4af37]/50 hover:shadow-2xl transition-all duration-500 transform-style-3d">
                    <motion.div
                      whileHover={{ scale: 1.12, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      style={{ transform: "translateZ(25px)" }}
                      className="mx-auto mb-4 sm:mb-5 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center
                                 bg-gradient-to-br from-[#0f2a44] to-[#163a5d] text-[#d4af37] text-lg sm:text-xl border border-[#d4af37]/30 shadow-md"
                    >
                      {h.icon}
                    </motion.div>
                    <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 text-[#0f2a44]" style={{ transform: "translateZ(20px)" }}>
                      {h.title}
                    </h3>
                    <p className="text-gray-600 text-xs sm:text-sm leading-6 sm:leading-7" style={{ transform: "translateZ(15px)" }}>{h.desc}</p>
                  </div>
                </TiltCard>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 3D CAROUSEL GALLERY */}
      <ProductGallery />
    </>
  )
}