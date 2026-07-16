import { motion } from "framer-motion"
import { FaLeaf, FaRulerCombined, FaGlobeAmericas } from "react-icons/fa"
import useSEO from "../hooks/useSEO"
import AnimateOnScroll from "../components/AnimateOnScroll"
import ProductGallery from "../components/ProductGallery"

export default function Products() {
  useSEO(
    "Products | HAS-ENTERPRISES",
    "At HAS Enterprises, we manufacture a wide range of high-quality garments designed to meet international standards. Our products are crafted using premium fabrics, modern machinery, and skilled workmanship to ensure durability, comfort, and style. We work closely with our clients to produce garments that match their design requirements, brand identity, and quality expectations."
  )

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
      <section className="relative bg-[#0f2a44] py-28 text-white text-center overflow-hidden">
        {/* decorative background elements */}
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-6">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4"
          >
            What We Manufacture
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl font-bold"
          >
            Our Products
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-1 bg-[#d4af37] mx-auto mt-6 mb-8 rounded-full"
          ></motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-200 max-w-2xl mx-auto leading-8"
          >
            At HAS Enterprises, we manufacture a wide range of high-quality
            garments designed to meet international standards. Our products
            are crafted using premium fabrics, modern machinery, and skilled
            workmanship to ensure durability, comfort, and style. We work
            closely with our clients to produce garments that match their
            design requirements, brand identity, and quality expectations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mt-10"
          >
            {stats.map((s) => (
              <span
                key={s.label}
                className="px-5 py-2 rounded-full border border-white/15 bg-white/5 text-sm text-gray-200 backdrop-blur-sm"
              >
                {s.label}
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <AnimateOnScroll animation="fade-up">
            <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4">
              Quality First
            </p>
            <h2 className="text-3xl font-bold mb-6 text-[#0f2a44]">
              Quality Garments for Every Need
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-8 rounded-full"></div>
            <p className="text-gray-600 leading-8 max-w-2xl mx-auto">
              From production to global delivery, HAS Enterprises provides
              trusted garment manufacturing solutions worldwide.
            </p>
          </AnimateOnScroll>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="pb-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {highlights.map((h, i) => (
              <AnimateOnScroll key={h.title} animation="fade-up" delay={i * 0.1}>
                <div className="group h-full bg-[#f7f8fa] rounded-2xl p-8 text-center border border-transparent hover:border-[#d4af37]/40 hover:shadow-xl transition-all duration-300">
                  <div className="mx-auto mb-5 w-14 h-14 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0f2a44] to-[#1c3f63] text-[#d4af37] text-xl transition-transform duration-300 group-hover:scale-110">
                    {h.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-[#0f2a44]">
                    {h.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-7">{h.desc}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <ProductGallery />
    </>
  )
}
