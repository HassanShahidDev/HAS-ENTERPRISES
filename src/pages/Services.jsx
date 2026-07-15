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

export default function Services() {
  useSEO(
    "Services | HAS-ENTERPRISES",
    "Textile manufacturing, fabric processing and nationwide supply services"
  )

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
    <section className="py-28 bg-gray-50 relative overflow-hidden">
      {/* soft decorative background blobs */}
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
          className="text-center text-gray-600 max-w-2xl mx-auto mb-20 leading-8"
        >
          From raw fabric to finished, packaged garments — here's how HAS
          Enterprises supports clients at every stage of production.
        </motion.p>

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
  )
}
