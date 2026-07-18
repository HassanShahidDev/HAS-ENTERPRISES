import { NavLink } from "react-router-dom"
import logo from "../assets/images/logo.png"
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa"

export default function Footer() {
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Services", "/services"],
    ["Products", "/products"],
    ["Contact", "/contact"],
  ]

  return (
    <footer className="relative bg-[#0f2a44] text-gray-300">
      {/* gold top border to tie into the rest of the site */}
      <div className="h-1 bg-gradient-to-r from-[#d4af37] via-[#f0d78c] to-[#d4af37]"></div>

      <div className="py-16">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">

          {/* BRAND */}
          <div className="md:col-span-2">
            <img
              src={logo}
              alt="HAS-ENTERPRISES"
              className="h-12 bg-white p-2 rounded"
            />
            <p className="mt-6 text-sm leading-7 max-w-xs">
              <span className="text-white font-semibold">HAS-ENTERPRISES</span>
              <br />
              Manufacturers &amp; exporters of all kinds of fabrics and made
              ups, delivering export-quality garments since 2012.
            </p>

            {/* SOCIAL */}
            <div className="flex gap-3 mt-6">
              {[FaFacebookF, FaInstagram, FaLinkedinIn, FaWhatsapp].map(
                (Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center
                               text-gray-300 hover:text-[#0f2a44] hover:bg-[#d4af37] hover:border-[#d4af37]
                               transition-all duration-300"
                  >
                    <Icon size={14} />
                  </a>
                )
              )}
            </div>
          </div>

          {/* LINKS */}
          <div>
            <h4 className="text-white font-semibold mb-5 relative inline-block">
              Quick Links
              <span className="block w-8 h-0.5 bg-[#d4af37] mt-2"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              {links.map(([label, path]) => (
                <li key={path}>
                  <NavLink
                    to={path}
                    end={path === "/"}
                    className="hover:text-[#d4af37] transition-colors duration-200"
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-white font-semibold mb-5 relative inline-block">
              Contact
              <span className="block w-8 h-0.5 bg-[#d4af37] mt-2"></span>
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 text-[#d4af37] shrink-0" size={13} />
                <a href="tel:03216481616" className="hover:text-[#d4af37] transition-colors">
                  0321-6481616
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-1 text-[#d4af37] shrink-0" size={13} />
                <a href="tel:03218925555" className="hover:text-[#d4af37] transition-colors">
                  0321-8925555
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 text-[#d4af37] shrink-0" size={13} />
                <a
                  href="mailto:enterpriseshas984@gmail.com"
                  className="hover:text-[#d4af37] transition-colors break-all"
                >
                  enterpriseshas984@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="mt-1 text-[#d4af37] shrink-0" size={13} />
                <a
                  href="mailto:info@hasenterprisesgmail.com"
                  className="hover:text-[#d4af37] transition-colors break-all"
                >
                  info@hasenterprisesgmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-[#d4af37] shrink-0" size={13} />
                <span>Plot 272/273, Small Industrial Estate, Faisalabad</span>
              </li>
            </ul>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-12 pt-6 text-center text-sm px-6">
          © {new Date().getFullYear()} HAS-ENTERPRISES · Developed by{" "}
          <strong className="text-[#d4af37]">Hassan&amp;CO</strong>
        </div>
      </div>
    </footer>
  )
}
