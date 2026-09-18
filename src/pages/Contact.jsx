import { useState, useRef } from "react"
import { motion, useSpring, useMotionValue } from "framer-motion"
import useSEO from "../hooks/useSEO"
import AnimateOnScroll from "../components/AnimateOnScroll"
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa"

/* ── Magnetic button ────────────────────────────────────────────── */
function MagneticButton({ children, className, ...props }) {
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

/* ── 3D Tilt Info Box ────────────────────────────────────────────── */
function TiltInfoCard({ item }) {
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
      className="bg-white/95 backdrop-blur-md shadow-xl rounded-2xl p-5 sm:p-6 text-center h-full border border-gray-100
                 hover:border-[#d4af37]/50 hover:shadow-2xl transition-all duration-500 transform-style-3d cursor-default"
    >
      <motion.div
        whileHover={{ scale: 1.12, rotate: 5 }}
        transition={{ type: "spring", stiffness: 400 }}
        style={{ transform: "translateZ(25px)" }}
        className="mx-auto mb-3 sm:mb-4 w-10 h-10 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center
                   bg-gradient-to-br from-[#0f2a44] to-[#163a5d] text-[#d4af37] shadow-md border border-[#d4af37]/30"
      >
        {item.icon}
      </motion.div>
      <p className="text-[11px] sm:text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1" style={{ transform: "translateZ(15px)" }}>
        {item.label}
      </p>
      {item.href ? (
        <a
          href={item.href}
          style={{ transform: "translateZ(20px)" }}
          className="inline-block font-semibold text-[#0f2a44] hover:text-[#d4af37] transition-colors text-xs sm:text-sm break-all"
        >
          {item.value}
        </a>
      ) : (
        <p className="font-semibold text-[#0f2a44] text-xs sm:text-sm" style={{ transform: "translateZ(20px)" }}>
          {item.value}
        </p>
      )}
    </motion.div>
  )
}

export default function Contact() {
  useSEO(
    "Contact HAS-ENTERPRISES | Get a Quote",
    "Contact HAS Enterprises for garment manufacturing orders, bulk export supply and business inquiries across Pakistan."
  )

  const [status, setStatus] = useState("idle")
  const [focusedField, setFocusedField] = useState(null)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("loading")

    const form = e.target
    const data = {
      access_key: "9032cfb2-127a-4d10-9e8b-41686210f306",
      subject: "New Inquiry - HAS Enterprises",
      from_name: "HAS Enterprises Website",
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      })
      const result = await res.json()

      if (result.success) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  const infoItems = [
    {
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: "+92 321 6481616",
      href: "tel:+923216481616",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "enterpriseshas984@gmail.com",
      href: "mailto:enterpriseshas984@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Factory",
      value: "Faisalabad, Pakistan",
    },
    {
      icon: <FaClock />,
      label: "Working Hours",
      value: "Monday to Sunday, 8:00 AM – 5:00 PM",
    },
  ]

  return (
    <>
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 0.7s linear infinite;
        }
      `}</style>

      {/* HERO */}
      <section className="relative bg-[#0f2a44] py-14 sm:py-20 md:py-24 text-white overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#d4af37]/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-5xl md:text-6xl font-bold"
          >
            Contact Us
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
            className="text-gray-200 max-w-2xl mx-auto font-light text-xs sm:text-lg"
          >
            Get in touch with Pakistan's trusted textile manufacturer since 2012
          </motion.p>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-[#f8fafc] border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 -mt-8 md:-mt-10 mb-4 relative z-10 gap-3.5 sm:gap-4 perspective-1000">
            {infoItems.map((item, i) => (
              <AnimateOnScroll key={item.label} animation="fade-up" delay={i * 0.1}>
                <TiltInfoCard item={item} />
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#f8fafc]">
        <div className="max-w-7xl mx-auto px-5 sm:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center">

          {/* LEFT INFO */}
          <AnimateOnScroll animation="fade-right">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-[#d4af37] font-semibold mb-2">
                Let's Connect
              </p>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 text-[#0f2a44]">
                Let's Talk Business
              </h2>

              <p className="text-gray-600 leading-6 sm:leading-8 mb-6 text-xs sm:text-base">
                HAS Enterprises supplies premium quality garments nationwide
                and for international export. With a skilled workforce of 200+ professionals and
                decades of experience, we deliver consistency, scale and trust on every
                order — reach out and our team will get back to you quickly.
              </p>

              <div className="space-y-4 sm:space-y-6">
                {infoItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 4 }}
                    className="flex items-start gap-3.5 p-3 rounded-xl bg-white border border-gray-100 shadow-xs hover:border-[#d4af37]/40 transition-all duration-300"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center
                                 bg-gradient-to-br from-[#0f2a44] to-[#163a5d] text-[#d4af37] shadow-md border border-[#d4af37]/30"
                    >
                      {item.icon}
                    </motion.div>
                    <div>
                      <p className="text-[10px] sm:text-xs uppercase tracking-wider text-gray-400 font-semibold mb-0.5">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-[#0f2a44] font-semibold hover:text-[#d4af37] transition-colors text-xs sm:text-base"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-[#0f2a44] font-semibold text-xs sm:text-base">{item.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          {/* FORM */}
          <AnimateOnScroll animation="fade-left">
            <form
              onSubmit={handleSubmit}
              className="bg-white/95 backdrop-blur-md p-6 sm:p-8 md:p-10 rounded-3xl shadow-2xl space-y-4 sm:space-y-6 border border-gray-100 transition-all duration-500 hover:shadow-[0_25px_60px_rgba(15,42,68,0.15)]"
            >
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#0f2a44] mb-1">
                  Send Us a Message
                </h3>
                <p className="text-xs sm:text-sm text-gray-500">
                  We usually reply within one business day.
                </p>
              </div>

              <motion.div
                animate={focusedField === "name" ? { scale: 1.01 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  required
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 rounded-xl text-sm sm:text-base
                             focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent
                             focus:shadow-lg placeholder:text-gray-400 bg-gray-50/50 focus:bg-white transition-all duration-300"
                />
              </motion.div>

              <motion.div
                animate={focusedField === "email" ? { scale: 1.01 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  required
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 rounded-xl text-sm sm:text-base
                             focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent
                             focus:shadow-lg placeholder:text-gray-400 bg-gray-50/50 focus:bg-white transition-all duration-300"
                />
              </motion.div>

              <motion.div
                animate={focusedField === "message" ? { scale: 1.01 } : { scale: 1 }}
                transition={{ duration: 0.2 }}
              >
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="4"
                  required
                  onFocus={() => setFocusedField("message")}
                  onBlur={() => setFocusedField(null)}
                  className="w-full border border-gray-200 px-4 sm:px-5 py-3 sm:py-4 rounded-xl text-sm sm:text-base
                             focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:border-transparent
                             focus:shadow-lg placeholder:text-gray-400 resize-y min-h-[110px] sm:min-h-[130px] bg-gray-50/50 focus:bg-white transition-all duration-300"
                />
              </motion.div>

              <MagneticButton
                type="submit"
                disabled={status === "loading"}
                className="relative overflow-hidden w-full flex items-center justify-center gap-2.5
                           bg-gradient-to-r from-[#0f2a44] to-[#163a5d] text-white py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base
                           hover:from-[#d4af37] hover:to-amber-400 hover:text-[#0f2a44] transition-all duration-300 hover:shadow-xl
                           disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? (
                  <>
                    <svg
                      className="spinner w-5 h-5"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeOpacity="0.25"
                      />
                      <path
                        d="M21 12a9 9 0 0 0-9-9"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} /> Send Message
                  </>
                )}
              </MagneticButton>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-medium
                             text-green-600 bg-green-50 border border-green-200 rounded-xl py-3"
                >
                  <FaCheckCircle /> Thanks! Your message has been sent — we'll be in touch soon.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-2 text-center text-xs sm:text-sm font-medium
                             text-red-600 bg-red-50 border border-red-200 rounded-xl py-3"
                >
                  <FaExclamationCircle /> Something went wrong. Please try again or call us directly.
                </motion.p>
              )}
            </form>
          </AnimateOnScroll>

        </div>
      </section>

      {/* MAP */}
      <AnimateOnScroll animation="fade-up">
        <section className="relative">
          <div className="h-[350px] sm:h-[450px]">
            <iframe
              title="HAS Enterprises Location - Faisalabad"
              className="w-full h-full grayscale-[10%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Faisalabad,Pakistan&output=embed"
            />
          </div>
        </section>
      </AnimateOnScroll>
    </>
  )
}