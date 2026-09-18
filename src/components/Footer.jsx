import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import logo from "../assets/images/logo.png"
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
  FaArrowUp,
} from "react-icons/fa"

/* ── Magnetic social icon ───────────────────────────────────────── */
function SocialIcon({ Icon, href, label, delay }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay, type: "spring", stiffness: 200 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.15, y: -3 }}
      whileTap={{ scale: 0.9 }}
      className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center
                 text-gray-300 hover:text-[#0f2a44] hover:bg-[#d4af37] hover:border-[#d4af37]
                 transition-colors duration-300"
    >
      <Icon size={14} />
    </motion.a>
  )
}

/* ── Animated link with underline ───────────────────────────────── */
function FooterLink({ to, children }) {
  return (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400 }}
    >
      <NavLink
        to={to}
        end={to === "/"}
        className="relative inline-block text-gray-300 hover:text-[#d4af37] transition-colors duration-200 group"
      >
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-px bg-[#d4af37] group-hover:w-full transition-all duration-300" />
      </NavLink>
    </motion.div>
  )
}

/* ── Contact item with hover effect ──────────────────────────────── */
function ContactItem({ icon: Icon, children, href }) {
  const content = (
    <motion.div
      whileHover={{ x: 4 }}
      transition={{ type: "spring", stiffness: 400 }}
      className="flex items-start gap-3 group cursor-default"
    >
      <div className="mt-1 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center
                      group-hover:bg-[#d4af37]/20 transition-colors duration-300 shrink-0">
        <Icon className="text-[#d4af37]" size={13} />
      </div>
      <span className="group-hover:text-[#d4af37] transition-colors duration-200">
        {children}
      </span>
    </motion.div>
  )

  if (href) {
    return (
      <a href={href} className="block">
        {content}
      </a>
    )
  }
  return content
}

/* ── Section title with animated underline ──────────────────────── */
function SectionTitle({ children }) {
  return (
    <h4 className="text-white font-semibold mb-5 relative inline-block">
      {children}
      <motion.span
        initial={{ width: 0 }}
        whileInView={{ width: 32 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        viewport={{ once: true }}
        className="block h-0.5 bg-[#d4af37] mt-2"
      />
    </h4>
  )
}

export default function Footer() {
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Products", "/products"],
    ["Contact", "/contact"],
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="relative bg-[#0f2a44] text-gray-300 overflow-hidden">
      {/* gold top border with shimmer */}
      <div className="h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent relative overflow-hidden">
        <motion.div
          animate={{ x: ["-100%", "200%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />
      </div>

      

      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#d4af37]/3 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#d4af37]/2 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <img
                src={logo}
                alt="HAS-ENTERPRISES"
                className="h-12 bg-white p-2 rounded-lg shadow-lg"
              />
            </motion.div>
            <p className="mt-6 text-sm leading-7 max-w-sm text-gray-400">
              <span className="text-white font-semibold">HAS-ENTERPRISES</span>
              <br />
              Manufacturers &amp; exporters of all kinds of fabrics and made
              ups, delivering export-quality garments since 2012. Built on
              trust, quality, and long-term partnerships.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-6">
              <SocialIcon Icon={FaFacebookF} href="#" label="Facebook" delay={0} />
              <SocialIcon Icon={FaInstagram} href="#" label="Instagram" delay={0.1} />
              <SocialIcon Icon={FaLinkedinIn} href="#" label="LinkedIn" delay={0.2} />
              <SocialIcon Icon={FaWhatsapp} href="#" label="WhatsApp" delay={0.3} />
            </div>
          </motion.div>

          {/* LINKS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <SectionTitle>Quick Links</SectionTitle>
            <ul className="space-y-3 text-sm">
              {links.map(([label, path]) => (
                <li key={path}>
                  <FooterLink to={path}>{label}</FooterLink>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <SectionTitle>Contact</SectionTitle>
            <ul className="space-y-4 text-sm">
              <li>
                <ContactItem icon={FaPhoneAlt} href="tel:03216481616">
                  0321-6481616
                </ContactItem>
              </li>
              <li>
                <ContactItem icon={FaPhoneAlt} href="tel:03218925555">
                  0321-8925555
                </ContactItem>
              </li>
              <li>
                <ContactItem icon={FaEnvelope} href="mailto:enterpriseshas984@gmail.com">
                  enterpriseshas984@gmail.com
                </ContactItem>
              </li>
              <li>
                <ContactItem icon={FaEnvelope} href="mailto:info@hasenterprisesgmail.com">
                  info@hasenterprisesgmail.com
                </ContactItem>
              </li>
              <li>
                <ContactItem icon={FaMapMarkerAlt}>
                  Plot 272/273, Small Industrial Estate, Faisalabad
                </ContactItem>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* BOTTOM */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-12 pt-6 text-center text-sm px-6"
        >
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-400">
              © {new Date().getFullYear()} HAS-ENTERPRISES · All rights reserved
            </p>
            <p className="text-gray-500">
              Developed by{" "}
              <span className="text-[#d4af37] font-semibold">Hassan&amp;CO</span>
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}