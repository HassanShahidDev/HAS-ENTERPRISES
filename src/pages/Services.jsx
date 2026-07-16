import { useRef, useEffect } from "react"
import useSEO from "../hooks/useSEO"
import { motion } from "framer-motion"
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

// TODO: add these 4 image files to src/assets/services/ (or rename the
// imports below to match whatever filenames you actually use)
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

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))

// A single service card with mouse-tracked 3D tilt, glow, and floating image
function TiltServiceCard({ item, index }) {
  const cardRef = useRef(null)

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const px = clamp((x / rect.width) * 2 - 1, -1, 1) // -1 .. 1
    const py = clamp((y / rect.height) * 2 - 1, -1, 1)

    const rotateY = px * 8 // deg
    const rotateX = -py * 8

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.02)`
    card.style.setProperty("--glow-x", `${(px + 1) * 50}%`)
    card.style.setProperty("--glow-y", `${(py + 1) * 50}%`)
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)"
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      viewport={{ once: true }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="tilt-card relative h-full rounded-3xl p-6 flex flex-col
                   bg-white/60 backdrop-blur-md border border-white/60
                   shadow-[0_20px_45px_-20px_rgba(15,42,68,0.25)]
                   transition-transform duration-300 ease-out"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* mouse-follow glow */}
        <div className="tilt-glow pointer-events-none absolute inset-0 rounded-3xl opacity-0"></div>

        {/* floating image with reflection */}
        <div
          className="service-float relative mx-auto mb-6 w-full aspect-[4/3] rounded-2xl overflow-hidden
                     bg-gradient-to-br from-[#0f2a44]/5 to-[#d4af37]/10"
          style={{ animationDelay: `${index * -0.7}s` }}
        >
          <img
            src={item.image}
            alt={item.title}
            className="service-img w-full h-full object-cover transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/50"></div>
        </div>

        <h3 className="text-xl font-semibold text-[#0f2a44] mb-3 text-center">
          {item.title}
        </h3>
        <p className="text-gray-600 text-sm leading-7 text-center flex-1">
          {item.desc}
        </p>

        <div className="mt-6 h-1 w-10 mx-auto bg-gray-200 rounded-full transition-all duration-300 group-hover:w-16"></div>
      </div>
    </motion.div>
  )
}

// Section-level background blobs that drift gently with the mouse (light parallax)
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
      ></div>
      <div
        ref={blob2Ref}
        className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl transition-transform duration-300 ease-out"
      ></div>
    </>
  )
}

export default function Services() {
  useSEO(
    "Services | HAS-ENTERPRISES",
    "Textile manufacturing, fabric processing and nationwide supply services"
  )

  const whatWeGiveRef = useRef(null)

  const services = [
    {
      icon: <FaIndustry />,
      title: "Garment Manufacturing",
      desc: "We manufacture a wide range of garments using high-quality fabrics and modern production techniques to meet international standards, from everyday basics to more technical, detail-heavy pieces.",
    },
    {
      icon: <FaTshirt />,
      title: "Custom Apparel Production",
      desc: "We provide customized garment manufacturing according to client designs, specifications, and branding requirements, working closely with your team from sample to final production run.",
    },
    {
      icon: <FaCheckCircle />,
      title: "Quality Assurance",
      desc: "100% quality assurance ensuring export-grade fabric for local and international markets, with every batch checked against clearly defined standards before it leaves the factory.",
    },
    {
      icon: <FaTruck />,
      title: "Nationwide Supply",
      desc: "Reliable and timely textile supply across Pakistan with trusted logistics partners, so orders arrive on schedule whether you're a local buyer or an international client.",
    },
    {
      icon: <FaCogs />,
      title: "Bulk Order Production",
      desc: "Our factory is capable of handling large-scale production orders while maintaining consistent quality and timely delivery, even when volumes scale up significantly.",
    },
    {
      icon: <FaClipboardCheck />,
      title: "Quality Control & Inspection",
      desc: "We implement strict quality control processes at every stage of production, from raw material to finishing, to ensure the final product meets international quality standards.",
    },
    {
      icon: <FaBoxOpen />,
      title: "Private Label Manufacturing",
      desc: "HAS Enterprises helps brands produce clothing under their own labels with complete confidentiality and professional production, so your brand stays front and center.",
    },
    {
      icon: <FaTags />,
      title: "Packaging & Branding",
      desc: "We provide professional packaging and branding solutions to help clients present their products in the best possible way, including custom labels, tags, and packaging built to your brand's requirements.",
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
        .tilt-card:hover .service-img {
          transform: scale(1.08);
        }

        @keyframes serviceFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(0.6deg); }
        }
        .service-float {
          animation: serviceFloat 5s ease-in-out infinite;
        }

        @keyframes glowPulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
      `}</style>

      {/* HERO / INTRO */}
      <section className="py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#0f2a44]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4"
          >
            What We Do
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-6 text-[#0f2a44]"
          >
            Our Services
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-[#d4af37] mx-auto mb-8 rounded-full"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 max-w-2xl mx-auto mb-4 leading-8"
          >
            From raw fabric to finished, packaged garments — here's how HAS
            Enterprises supports clients at every stage of production.
          </motion.p>
        </div>
      </section>

      {/* NEW: OUR SERVICES — WHAT WE GIVE */}
      <section
        ref={whatWeGiveRef}
        className="relative py-28 bg-gradient-to-b from-white to-gray-50 overflow-hidden"
      >
        <ParallaxBackground containerRef={whatWeGiveRef} />

        <div className="max-w-7xl mx-auto px-6 relative">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4"
          >
            Our Services
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-center mb-6 text-[#0f2a44]"
          >
            What We Give
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="w-16 h-1 bg-[#d4af37] mx-auto mb-8 rounded-full"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            viewport={{ once: true }}
            className="text-center text-gray-600 max-w-2xl mx-auto mb-20 leading-8"
          >
            We provide complete, end-to-end textile manufacturing services —
            handled with precision, consistent quality, and timely delivery
            at every stage of production.
          </motion.p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
            {WHAT_WE_GIVE.map((item, i) => (
              <TiltServiceCard key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* EXISTING SERVICES GRID — kept intact */}
      <section className="py-28 bg-gray-50 relative overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#0f2a44]/5 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className="group relative bg-white p-10 text-center rounded-2xl border border-gray-100
                           shadow-sm hover:shadow-2xl transition-shadow duration-300"
              >
                <span className="absolute top-4 right-5 text-xs font-semibold text-gray-300 group-hover:text-[#d4af37] transition-colors">
                  {String(i + 1).padStart(2, "0")}
                </span>

                <div
                  className="mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center
                             bg-gradient-to-br from-[#0f2a44] to-[#1c3f63] text-[#d4af37] text-2xl
                             transition-transform duration-300 group-hover:scale-110"
                >
                  {s.icon}
                </div>

                <h3 className="text-lg font-semibold mb-4 text-[#0f2a44]">
                  {s.title}
                </h3>
                <p className="text-gray-600 leading-7 text-sm">{s.desc}</p>

                <div className="mt-6 h-1 w-10 mx-auto bg-gray-200 rounded-full group-hover:w-16 group-hover:bg-[#d4af37] transition-all duration-300"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
