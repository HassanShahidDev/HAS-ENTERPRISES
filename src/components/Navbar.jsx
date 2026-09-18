import { useState, useEffect, useRef } from "react"
import { NavLink, useLocation } from "react-router-dom"
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValue,
  useMotionValueEvent,
} from "framer-motion"
import logo from "../assets/images/logo.png"

const navLinks = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Contact", "/contact"],
]

/* ── Magnetic link component ────────────────────────────────────── */
function MagneticLink({ to, children, onClick, className }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    x.set((e.clientX - centerX) * 0.2)
    y.set((e.clientY - centerY) * 0.2)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative"
    >
      <NavLink
        to={to}
        onClick={onClick}
        className={({ isActive }) =>
          `relative px-1 py-2 text-sm font-medium transition-colors duration-300 group ${className || ""} ${
            isActive ? "text-[#d4af37]" : "text-[#0f2a44] hover:text-[#d4af37]"
          }`
        }
      >
        {children}
        {/* Animated underline */}
        <motion.span
          className="absolute bottom-0 left-0 h-0.5 bg-[#d4af37] rounded-full"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        />
      </NavLink>
    </motion.div>
  )
}

/* ── Hamburger icon with morphing animation ─────────────────────── */
function HamburgerIcon({ isOpen }) {
  return (
    <div className="relative w-6 h-5 flex flex-col justify-between">
      <motion.span
        animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3 }}
        className="block w-full h-0.5 bg-[#0f2a44] origin-left"
      />
      <motion.span
        animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2 }}
        className="block w-full h-0.5 bg-[#0f2a44]"
      />
      <motion.span
        animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.3 }}
        className="block w-full h-0.5 bg-[#0f2a44] origin-left"
      />
    </div>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const location = useLocation()
  const { scrollY } = useScroll()
  const lastScrollY = useRef(0)

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false)
  }, [location])

  // Smart hide/show on scroll with background change
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY.current
    lastScrollY.current = latest

    // Background opacity
    setScrolled(latest > 20)

    // Hide/show logic
    if (latest > previous && latest > 100) {
      setHidden(true)
      setOpen(false)
    } else if (latest < previous) {
      setHidden(false)
    }
  })

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => { document.body.style.overflow = "" }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-[0_4px_30px_rgba(15,42,68,0.08)] border-b border-gray-100/50"
            : "bg-white/80 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* LOGO + MARQUEE TEXT */}
          <NavLink to="/" className="flex items-center gap-2.5 shrink-0 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <img
                src={logo}
                alt="HAS-ENTERPRISES"
                className="h-9 sm:h-10 w-auto"
              />
            </motion.div>

            {/* Continuous Marquee Text Animation */}
            <div className="flex items-center gap-2 overflow-hidden max-w-[130px] sm:max-w-[220px] h-6 relative select-none mask-gradient">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-3 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#0f2a44]">
                <span>HAS-ENTERPRISES</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block shrink-0" />
                <span>HAS-ENTERPRISES</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block shrink-0" />
                <span>HAS-ENTERPRISES</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block shrink-0" />
                <span>HAS-ENTERPRISES</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] inline-block shrink-0" />
              </div>
            </div>
          </NavLink>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map(([label, path]) => (
              <MagneticLink key={path} to={path}>
                {label}
              </MagneticLink>
            ))}
          </nav>

          {/* MOBILE BUTTON - Perfectly vertically aligned */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden flex items-center justify-center p-2 rounded-lg hover:bg-gray-100 transition-colors self-center -mt-0.5"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            <HamburgerIcon isOpen={open} />
          </motion.button>
        </div>
      </motion.header>

      {/* MOBILE OVERLAY MENU */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
              onClick={() => setOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0.5 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0.5 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-white shadow-2xl md:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <span className="font-bold text-[#0f2a44]">Menu</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100"
                  >
                    <svg className="w-5 h-5 text-[#0f2a44]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </motion.button>
                </div>

                {/* Links */}
                <nav className="flex-1 py-4">
                  {navLinks.map(([label, path], i) => (
                    <motion.div
                      key={path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <NavLink
                        to={path}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-6 py-4 mx-2 rounded-xl transition-all duration-200 ${
                            isActive
                              ? "bg-[#d4af37]/10 text-[#d4af37] font-semibold"
                              : "text-[#0f2a44] hover:bg-gray-50"
                          }`
                        }
                      >
                        <span>{label}</span>
                        <svg className="w-4 h-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>

                {/* Footer */}
                <div className="p-6 border-t border-gray-100">
                  <NavLink
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl
                               bg-[#0f2a44] text-white font-semibold
                               hover:bg-[#d4af37] hover:text-[#0f2a44] transition-colors duration-300"
                  >
                    Send Us Message
                  </NavLink>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  )
}