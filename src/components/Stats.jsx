import { motion } from "framer-motion"

export default function Stats() {
  return (
    <section className="py-12 md:py-24 bg-[#0f2a44] text-white">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
        {[
          { num: "14+", label: "Years Experience" },
          { num: "100%", label: "Quality Assurance" },
          { num: "Nationwide", label: "Supply Network" }
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <h3 className="text-4xl sm:text-5xl font-bold text-[#d4af37]">{s.num}</h3>
            <p className="mt-2 text-xs sm:text-sm tracking-wide text-gray-300 font-medium">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
