import { useRef, useEffect } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import useSEO from "../hooks/useSEO"
import {
  FaIndustry,
  FaCheckCircle,
  FaTruck,
  FaCogs,
  FaTshirt,
  FaBoxOpen,
  FaClipboardCheck,
  FaTags,
} from "react-icons/fa"

import stitchingImg from "../assets/services/stitching.png"
import cuttingImg from "../assets/services/cutting.png"
import packingImg from "../assets/services/packing.png"
import finishingImg from "../assets/services/finishing.png"

const WHAT_WE_GIVE = [
  {
    title: "Stitching",
    image: stitchingImg,
    desc: "Precision stitching carried out by experienced hands, built for durability and a clean, consistent finish on every piece.",
  },
  {
    title: "Cutting",
    image: cuttingImg,
    desc: "Accurate, standardized cutting that keeps every pattern consistent across bulk orders, minimizing waste and rework.",
  },
  {
    title: "Packing",
    image: packingImg,
    desc: "Careful, export-ready packing that protects the product in transit and presents it exactly as your brand intends.",
  },
  {
    title: "Finishing",
    image: finishingImg,
    desc: "A final quality pass on every garment — threads trimmed, pressed, and inspected before it's ready to ship.",
  },
]

// ── 3D Tilt Service Card ─────────────────────────────────────────────
function TiltServiceCard({ item, index }) {
  const cardRef = useRef(null)
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { damping: 20, stiffness: 300 })
  const springY = useSpring(rotateY, { damping: 20, stiffness: 300 })

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height

    rotateY.set((x - 0.5) * 14)
    rotateX.set((0.5 - y) * 14)
    card.style.setProperty("--glow-x", `${x * 100}%`)
    card.style.setProperty("--glow-y", `${y * 100}%`)
  }

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="h-full perspective-1000"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
        className="tilt-card group relative h-full rounded-3xl p-5 sm:p-6 flex flex-col
                   bg-white/80 backdrop-blur-md border border-gray-100
                   shadow-[0_10px_30px_-15px_rgba(15,42,68,0.12)]
                   transition-all duration-500 hover:shadow-[0_20px_45px_-15px_rgba(212,175,55,0.3)]
                   hover:border-[#d4af37]/40 cursor-default overflow-hidden"
      >
        <div className="tilt-glow pointer-events-none absolute inset-0 rounded-3xl opacity-0" />

        <div
          className="relative mx-auto mb-4 sm:mb-6 w-full aspect-[4/3] rounded-2xl overflow-hidden
                     bg-gradient-to-br from-[#0f2a44]/5 to-[#d4af37]/10 border border-gray-100"
          style={{ transform: "translateZ(20px)" }}
        >
          <img
            src={item.image}
            alt={item.title}
            className="service-img w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/30" />
        </div>

        <h3
          className="text-lg sm:text-xl font-bold text-[#0f2a44] mb-2 sm:mb-3 text-center"
          style={{ transform: "translateZ(30px)" }}
        >
          {item.title}
        </h3>
        <p
          className="text-gray-600 text-xs sm:text-sm leading-5 sm:leading-7 text-center flex-1 font-normal"
          style={{ transform: "translateZ(20px)" }}
        >
          {item.desc}
        </p>

        <div
          className="mt-4 sm:mt-6 h-1 w-10 mx-auto bg-[#d4af37]/40 rounded-full transition-all duration-500 group-hover:w-16 group-hover:bg-[#d4af37]"
          style={{ transform: "translateZ(10px)" }}
        />
      </div>
    </motion.div>
  )
}

// ── Interactive Grid Service Card ─────────────────────────────────────
function GridServiceCard({ service, index }) {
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

  const handleMouseLeave = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.06 }}
      viewport={{ once: true }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
      className="group relative bg-white p-6 sm:p-8 text-center rounded-2xl border border-gray-100
                 shadow-sm hover:shadow-2xl hover:border-[#d4af37]/40 transition-all duration-500 cursor-default"
    >
      <span
        className="absolute top-4 right-5 text-xs font-bold text-gray-300 group-hover:text-[#d4af37] transition-colors"
        style={{ transform: "translateZ(10px)" }}
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <motion.div
        whileHover={{ scale: 1.12, rotate: 4 }}
        transition={{ type: "spring", stiffness: 400 }}
        style={{ transform: "translateZ(25px)" }}
        className="mx-auto mb-4 sm:mb-6 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center
                   bg-gradient-to-br from-[#0f2a44] to-[#163a5d] text-[#d4af37] text-xl sm:text-2xl
                   shadow-lg border border-[#d4af37]/30"
      >
        {service.icon}
      </motion.div>

      <h3
        className="text-base sm:text-lg font-bold mb-2 sm:mb-3 text-[#0f2a44]"
        style={{ transform: "translateZ(20px)" }}
      >
        {service.title}
      </h3>
      <p
        className="text-gray-600 leading-6 sm:leading-7 text-xs sm:text-sm"
        style={{ transform: "translateZ(15px)" }}
      >
        {service.desc}
      </p>

      <div
        className="mt-4 sm:mt-6 h-1 w-10 mx-auto bg-gray-200 rounded-full transition-all duration-500 group-hover:w-16 group-hover:bg-[#d4af37]"
        style={{ transform: "translateZ(10px)" }}
      />
    </motion.div>
  )
}

// ── Background Parallax Drift ──────────────────────────────────────────
function ParallaxBackground({ containerRef }) {
  const blob1Ref = useRef(null)
  const blob2Ref = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const handleMove = (e) => {
      const rect = el.getBoundingClientRect()
      const px = (e.clientX - rect.left) / rect.width - 0.5
      const py = (e.clientY - rect.top) / rect.height - 0.5

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${px * 30}px, ${py * 30}px)`
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${px * -24}px, ${py * -24}px)`
      }
    }

    el.addEventListener("mousemove", handleMove)
    return () => el.removeEventListener("mousemove", handleMove)
  }, [containerRef])

  return (
    <>
      <div
        ref={blob1Ref}
        className="absolute -top-32 -left-32 w-96 h-96 bg-[#0f2a44]/5 rounded-full blur-3xl transition-transform duration-300 ease-out"
      />
      <div
        ref={blob2Ref}
        className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl transition-transform duration-300 ease-out"
      />
    </>
  )
}

// ── Main Services Component ─────────────────────────────────────────────
export default function Services() {
  useSEO(
    "Services | HAS-ENTERPRISES Textile Manufacturer",
    "Textile manufacturing, fabric processing and nationwide supply services."
  )

  const whatWeGiveRef = useRef(null)

  const services = [
    {
      icon: <FaIndustry />,
      title: "Garment Manufacturing",
      desc: "We manufacture a wide range of garments using high-quality fabrics and modern production techniques to meet international standards.",
    },
    {
      icon: <FaTshirt />,
      title: "Custom Apparel Production",
      desc: "We provide customized garment manufacturing according to client designs, specifications, and branding requirements.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Assurance",
      desc: "100% quality assurance ensuring export-grade fabric for local and international markets with multi-stage inspection.",
    },
    {
      icon: <FaTruck />,
      title: "Nationwide Supply",
      desc: "Reliable and timely textile supply across Pakistan with trusted logistics partners for smooth execution.",
    },
    {
      icon: <FaCogs />,
      title: "Bulk Order Production",
      desc: "Our factory is capable of handling large-scale production orders while maintaining consistent quality and turnaround.",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Quality Control & Inspection",
      desc: "We implement strict quality control processes at every stage of production, from raw material to finishing.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Private Label Manufacturing",
      desc: "HAS Enterprises helps brands produce clothing under their own labels with complete confidentiality and precision.",
    },
    {
      icon: <FaTags />,
      title: "Packaging & Branding",
      desc: "We provide professional packaging and branding solutions including custom labels, hangtags, and export packaging.",
    },
  ]

  return (
    <>
      <style>{`
        .tilt-card {
          --glow-x: 50%;
          --glow-y: 50%;
          will-change: transform;
        }
        .tilt-card:hover .tilt-glow {
          opacity: 1;
        }
        .tilt-glow {
          background: radial-gradient(circle at var(--glow-x) var(--glow-y), rgba(212,175,55,0.25), transparent 60%);
          transition: opacity 0.3s ease;
        }
      `}</style>

      {/* HERO / INTRO */}
      <section className="py-14 sm:py-20 md:py-28 bg-[#f8fafc] relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#0f2a44]/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2"
          >
            What We Do
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold text-center mb-4 text-[#0f2a44]"
          >
            Our Services
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mb-6 rounded-full"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 max-w-2xl mx-auto mb-2 leading-7 font-light text-sm sm:text-lg"
          >
            From raw fabric to finished, packaged garments — here's how HAS
            Enterprises supports clients at every stage of production.
          </motion.p>
        </div>
      </section>

      {/* WHAT WE GIVE - 3D FEATURED CARDS */}
      <section
        ref={whatWeGiveRef}
        className="relative py-14 sm:py-20 md:py-28 bg-gradient-to-b from-white to-[#f8fafc] overflow-hidden"
      >
        <ParallaxBackground containerRef={whatWeGiveRef} />

        <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2"
          >
            Core Capabilities
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-2xl sm:text-4xl md:text-5xl font-bold text-center mb-4 text-[#0f2a44]"
          >
            What We Give
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-14 sm:w-16 h-1 bg-[#d4af37] mx-auto mb-6 rounded-full"
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 max-w-2xl mx-auto mb-10 md:mb-20 leading-7 text-xs sm:text-base"
          >
            We provide complete, end-to-end textile manufacturing services —
            handled with precision, consistent quality, and timely delivery
            at every stage of production.
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8 items-stretch">
            {WHAT_WE_GIVE.map((item, i) => (
              <TiltServiceCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* FULL SERVICES GRID — ENHANCED WITH 3D HOVER */}
      <section className="py-14 sm:py-20 md:py-28 bg-[#f8fafc] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 relative">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 perspective-1000">
            {services.map((s, i) => (
              <GridServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}