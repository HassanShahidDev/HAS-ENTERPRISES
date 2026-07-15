import { useState, useEffect } from "react"
import { NavLink } from "react-router-dom"
import logo from "../assets/images/logo.png"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [show, setShow] = useState(true)
  const [lastScroll, setLastScroll] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY

      if (currentScroll > lastScroll && currentScroll > 80) {
        // scrolling DOWN
        setShow(false)
        setOpen(false)
      } else {
        // scrolling UP
        setShow(true)
      }

      setLastScroll(currentScroll)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScroll])

  return (
    <header
      className={`sticky top-0 z-50 bg-white/90 backdrop-blur border-b
      transition-transform duration-300
      ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          animation: marqueeScroll 8s linear infinite;
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">

        {/* LOGO */}
        <NavLink to="/" className="flex items-center gap-3 shrink-0">
          <img
            src={logo}
            alt="Al-Janat Textile Logo"
            className="h-10 w-auto"
          />
          <span className="font-bold text-lg text-[#0f2a44] hidden sm:block">
            HAS-ENTERPRISES
          </span>
        </NavLink>

        {/* MOBILE SCROLLING TEXT — between logo and hamburger */}
        <div className="md:hidden flex-1 overflow-hidden">
          <div className="marquee-track flex w-max whitespace-nowrap">
            <span className="px-4 font-semibold tracking-wide text-[#0f2a44]">
              HAS Textile
            </span>
            <span className="px-4 font-semibold tracking-wide text-[#0f2a44]">
              HAS Textile
            </span>
            <span className="px-4 font-semibold tracking-wide text-[#0f2a44]">
              HAS Textile
            </span>
            <span className="px-4 font-semibold tracking-wide text-[#0f2a44]">
              HAS Textile
            </span>
          </div>
        </div>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-8 font-medium">
          <NavLink to="/" className="hover:text-[#b88a44]">Home</NavLink>
          <NavLink to="/about" className="hover:text-[#b88a44]">About</NavLink>
          <NavLink to="/services" className="hover:text-[#b88a44]">Services</NavLink>
          <NavLink to="/products" className="hover:text-[#b88a44]">Products</NavLink>
          <NavLink to="/contact" className="hover:text-[#b88a44]">Contact</NavLink>
        </nav>

        {/* MOBILE BUTTON */}
        <button
          className="md:hidden text-3xl shrink-0"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden bg-white border-t">
          {[
            ["Home", "/"],
            ["About", "/about"],
            ["Services", "/services"],
            ["Products", "/products"],
            ["Contact", "/contact"],
          ].map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 border-b"
            >
              {label}
            </NavLink>
          ))}
        </div>
      )}
    </header>
  )
}
