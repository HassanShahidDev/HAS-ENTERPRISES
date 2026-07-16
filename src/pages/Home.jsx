import { useState, useEffect, useRef } from "react"
import useSEO from "../hooks/useSEO"
import heroImg from "../assets/images/hero.png"
import story1 from "../assets/products/1.png"
import story2 from "../assets/products/2.png"
import story3 from "../assets/products/3.png"
import story4 from "../assets/products/4.png"
import story5 from "../assets/products/5.png"

// TODO: add these 4 logo files to src/assets/logos/ (or rename the imports
// below to match whatever filenames you actually use)
import logo1 from "../assets/logos/logo1.png"
import logo2 from "../assets/logos/logo2.png"
import logo3 from "../assets/logos/logo3.png"
import logo4 from "../assets/logos/logo4.png"

import Stats from "../components/Stats"
import Testimonials from "../components/Testimonials"

const STORY_SLIDES = [
  { image: story1, caption: "Crafted With Precision" },
  { image: story2, caption: "Since 2012" },
  { image: story3, caption: "Export Quality Fabrics" },
  { image: story4, caption: "Skilled Craftsmanship" },
  { image: story5, caption: "Trusted Worldwide" },
]

const clamp = (v, min, max) => Math.max(min, Math.min(max, v))
const smoothstep = (edge0, edge1, x) => {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}

function ScrollStory() {
  const wrapperRef = useRef(null)
  const imageRefs = useRef([])
  const captionRefs = useRef([])
  const hintRef = useRef(null)

  useEffect(() => {
    let ticking = false
    const wrapper = wrapperRef.current
    if (!wrapper) return

    const update = () => {
      const rect = wrapper.getBoundingClientRect()
      const vh = window.innerHeight
      const scrolled = -rect.top
      const progress = clamp(scrolled / vh, 0, STORY_SLIDES.length)

      STORY_SLIDES.forEach((_, i) => {
        const d = progress - i
        const absD = Math.abs(d)
        const opacity = 1 - smoothstep(0.3, 0.9, absD)
        const scale = d <= 0 ? 1 + 0.15 * Math.min(-d, 1) : 1 - 0.08 * Math.min(d, 1)
        const translateY = d * 30

        const imgEl = imageRefs.current[i]
        if (imgEl) {
          imgEl.style.opacity = opacity
          imgEl.style.transform = `scale(${scale}) translateY(${translateY}px)`
        }
        const capEl = captionRefs.current[i]
        if (capEl) {
          capEl.style.opacity = opacity
          capEl.style.transform = `translateY(${translateY * 0.5 + 10}px)`
        }
      })

      if (hintRef.current) {
        hintRef.current.style.opacity = 1 - smoothstep(0, 0.5, progress)
      }

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <div
      ref={wrapperRef}
      className="relative bg-[#0f2a44]"
      style={{ height: `${STORY_SLIDES.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {STORY_SLIDES.map((slide, i) => (
          <img
            key={i}
            ref={(el) => (imageRefs.current[i] = el)}
            src={slide.image}
            alt={slide.caption}
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
            style={{ opacity: i === 0 ? 1 : 0 }}
          />
        ))}

        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/60 pointer-events-none"></div>

        {STORY_SLIDES.map((slide, i) => (
          <div
            key={i}
            ref={(el) => (captionRefs.current[i] = el)}
            className="absolute inset-0 flex items-end justify-center pb-24 pointer-events-none will-change-transform"
            style={{ opacity: i === 0 ? 1 : 0 }}
          >
            <p className="text-white text-2xl md:text-4xl font-semibold tracking-wide text-center px-6">
              {slide.caption}
            </p>
          </div>
        ))}

        <div
          ref={hintRef}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/70"
        >
          <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
          <svg
            className="w-4 h-6 animate-bounce"
            fill="none"
            viewBox="0 0 16 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 2v18m0 0l-5-5m5 5l5-5" />
          </svg>
        </div>
      </div>
    </div>
  )
}

// Logo floats gently and rotates a few degrees (outer element), while the
// glass card itself handles hover scale + slight 3D tilt (inner element) —
// kept as two nested elements so the continuous float animation and the
// hover transition never fight over the same transform property.
function CornerLogo({ src, alt, position, duration, delay, size = "md" }) {
  const posClasses = {
    "top-left": "top-0 left-0 -translate-x-1/3 -translate-y-1/3 md:-translate-x-1/2 md:-translate-y-1/2",
    "top-right": "top-0 right-0 translate-x-1/3 -translate-y-1/3 md:translate-x-1/2 md:-translate-y-1/2",
    "bottom-left": "bottom-0 left-0 -translate-x-1/3 translate-y-1/3 md:-translate-x-1/2 md:translate-y-1/2",
    "bottom-right": "bottom-0 right-0 translate-x-1/3 translate-y-1/3 md:translate-x-1/2 md:translate-y-1/2",
  }[position]

  const sizeClasses = size === "sm" ? "w-14 h-14" : "w-20 h-20 md:w-24 md:h-24"

  return (
    <div
      className={`corner-logo absolute ${posClasses} ${sizeClasses} z-20`}
      style={{ animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      <div className="logo-card w-full h-full rounded-full bg-white/80 backdrop-blur-md shadow-[0_10px_30px_rgba(15,42,68,0.25)] ring-1 ring-[#d4af37]/40 p-3 transition-transform duration-300 ease-out hover:scale-110 hover:-rotate-3" style={{ transformStyle: "preserve-3d" }}>
        <img src={src} alt={alt} className="w-full h-full object-contain" />
      </div>
    </div>
  )
}

function RegistrationBox() {
  const boxRef = useRef(null)
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleMouseMove = (e) => {
    const card = cardRef.current
    if (!card) return
    const rect = card.getBoundingClientRect()
    const px = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1)
    const py = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1)
    card.style.transform = `perspective(1200px) rotateX(${-py * 3}deg) rotateY(${px * 3}deg) translateY(-4px)`
  }

  const handleMouseLeave = () => {
    const card = cardRef.current
    if (!card) return
    card.style.transform = "perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)"
  }

  const logos = [logo1, logo2, logo3, logo4]

  return (
    <div ref={boxRef} className="relative">
      {/* MOBILE / TABLET-NARROW: logos as a centered row above the box */}
      <div className="flex md:hidden justify-center flex-wrap gap-5 mb-10 px-6">
        {logos.map((src, i) => (
          <div
            key={i}
            className="corner-logo w-14 h-14"
            style={{ animationDuration: `${6 + i * 0.5}s`, animationDelay: `${i * 0.4}s` }}
          >
            <div className="logo-card w-full h-full rounded-full bg-white/80 backdrop-blur-md shadow-[0_10px_30px_rgba(15,42,68,0.25)] ring-1 ring-[#d4af37]/40 p-2.5 transition-transform duration-300 ease-out hover:scale-110">
              <img src={src} alt="Certification logo" className="w-full h-full object-contain" />
            </div>
          </div>
        ))}
      </div>

      {/* DESKTOP / TABLET: logos float fully outside the box, around its corners */}
      <div className="relative max-w-5xl mx-auto px-6 md:px-16 py-10 md:py-16">
        <div className="hidden md:block">
          <CornerLogo src={logo1} alt="Certification logo" position="top-left" duration={6} delay={0} />
          <CornerLogo src={logo2} alt="Certification logo" position="top-right" duration={7} delay={0.6} />
          <CornerLogo src={logo3} alt="Certification logo" position="bottom-left" duration={6.5} delay={1.2} />
          <CornerLogo src={logo4} alt="Certification logo" position="bottom-right" duration={7.5} delay={0.3} />
        </div>

        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className={`registration-card relative rounded-3xl p-10 md:p-14 text-center overflow-hidden
                      bg-white/60 backdrop-blur-xl border border-white/60
                      shadow-[0_30px_60px_-25px_rgba(15,42,68,0.35)]
                      transition-all duration-700 ease-out
                      ${visible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-95"}`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* border glow */}
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-[#d4af37]/30"></div>

          {/* shimmer sweep */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-3xl">
            <div className="shimmer-sweep absolute inset-y-0 w-1/3 -translate-x-full"></div>
          </div>

          <div className="relative">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#d4af37]/10 mb-6">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-8 h-8 text-[#d4af37]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12l2 2 4-4m6 2A9 9 0 1112 3a9 9 0 019 9z"
                />
              </svg>
            </div>

            <p className="text-lg md:text-xl font-semibold text-[#0f2a44] mb-3">
              We are also a proud{" "}
              <span className="text-[#d4af37]">Member of the Chamber of Commerce</span>.
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-[#0f2a44] mb-4">
              Officially Registered with the
              <span className="text-[#d4af37]"> Federal Board of Revenue (FBR)</span>
            </h2>

            <div className="inline-block bg-[#0f2a44] text-white px-6 py-3 rounded-lg font-semibold text-lg mb-6">
              NTN: <span className="text-[#d4af37]">4239429-5</span>
            </div>

            <p className="text-gray-600 text-lg leading-8 max-w-3xl mx-auto">
              HAS Enterprises is officially registered with the
              <strong> Federal Board of Revenue (FBR), Pakistan</strong>,
              reflecting our commitment to transparency, professionalism, and
              legal compliance. As a registered and trusted textile
              manufacturing company, we take pride in delivering premium-quality
              garments and textile products while maintaining the highest
              standards of integrity, reliability, and customer satisfaction.
              Our clients can confidently partner with us knowing they are
              working with a recognized and dependable business.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  useSEO(
    "HAS-TEXTILES | Premium Garments Manufacturer",
    "Leading Pakistani textile manufacturer providing export-quality fabrics since 2012."
  )

  const [heroVisible, setHeroVisible] = useState(false)
  const heroRef = useRef(null)

  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHeroVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const features = [
    {
      title: "Modern Machinery",
      text: "State-of-the-art textile machines ensuring consistent quality and high-volume production.",
    },
    {
      title: "Skilled Workforce",
      text: "Over 200 skilled professionals managing every stage from weaving to finishing.",
    },
    {
      title: "Modern Manufacturing Equipment",
      text: "International inspection standards to meet local and global export requirements.",
    },
    {
      title: "On-Time Delivery",
      text: "Our mission is to provide high-quality garment manufacturing services to global clients while maintaining excellence in quality, reliability, and customer satisfaction.",
    },
    {
      title: "Quality Assurance",
      text: "Every product undergoes strict quality inspections to ensure durability, precision, and compliance with international standards.",
    },
    {
      title: "Customer Satisfaction",
      text: "We are committed to delivering high-quality garments, reliable service, and long-term customer satisfaction through excellence in every order.",
    },
  ]

  return (
    <>
      {/* Local animation styles — safe to move into your global CSS file later */}
      <style>{`
        @keyframes kenBurns {
          0% { transform: scale(1); }
          100% { transform: scale(1.12); }
        }
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .hero-img-animate {
          animation: kenBurns 12s ease-out forwards;
        }
        .hero-heading-animate {
          animation: fadeSlideUp 0.9s ease-out 0.1s both;
        }
        .hero-text-animate {
          animation: fadeSlideUp 0.9s ease-out 0.35s both;
        }
        .card-animate {
          animation: fadeSlideUp 0.7s ease-out both;
        }

        @keyframes cornerFloat {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(4deg); }
        }
        .corner-logo {
          animation-name: cornerFloat;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform;
        }

        @keyframes shimmerSweep {
          0%, 92% { transform: translateX(-120%); }
          100% { transform: translateX(220%); }
        }
        .shimmer-sweep {
          animation: shimmerSweep 6s ease-in-out infinite;
          background: linear-gradient(
            75deg,
            transparent 0%,
            rgba(212, 175, 55, 0.18) 45%,
            rgba(255, 255, 255, 0.35) 50%,
            rgba(212, 175, 55, 0.18) 55%,
            transparent 100%
          );
        }

        .registration-card {
          will-change: transform;
        }
      `}</style>

      {/* SCROLL-DRIVEN STORY SEQUENCE */}
      <ScrollStory />

      {/* HERO SECTION */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden"
      >
        <img
          src={heroImg}
          alt="HAS-ENTERPRISES Textile Manufacturing"
          className="hero-img-animate absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a44]/90 via-black/70 to-black/50"></div>

        <div
          className={`relative max-w-7xl mx-auto px-6 text-white transition-all duration-1000 ease-out ${
            heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h1
            className={`text-4xl md:text-6xl font-bold leading-tight max-w-3xl ${
              heroVisible ? "hero-heading-animate" : ""
            }`}
          >
            HAS Enterprises –{" "}
            <span className="text-[#d4af37]">Quality Garments & Made UPS</span>{" "}
            Manufacturer &amp; Exporter
          </h1>
          <p
            className={`mt-6 text-lg text-gray-200 max-w-2xl ${
              heroVisible ? "hero-text-animate" : ""
            }`}
          >
            HAS Enterprises is a professional garment manufacturing company
            specializing in high-quality apparel production and international
            export. With a strong commitment to quality, innovation, and
            customer satisfaction, we deliver premium garments to clients
            around the world.
          </p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-20 text-[#0f2a44]">
            Why Choose <span className="text-[#d4af37]">HAS-ENTERPRISES</span>?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
            {features.map((f, i) => (
              <div
                key={f.title}
                style={{ animationDelay: `${i * 0.12}s` }}
                className="card-animate group p-10 border border-gray-200 rounded-lg
                           transition-all duration-300 ease-out
                           hover:-translate-y-2 hover:shadow-2xl hover:border-[#d4af37]"
              >
                <div className="w-10 h-1 bg-[#d4af37] mb-5 rounded-full
                                 transition-all duration-300 group-hover:w-16"></div>
                <h3 className="text-xl font-semibold mb-4 text-[#0f2a44]">
                  {f.title}
                </h3>
                <p className="text-gray-600 leading-7">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS SECTION */}
      <Stats />

      {/* TESTIMONIALS SECTION */}
      <Testimonials />

      {/* FBR / CHAMBER OF COMMERCE REGISTRATION */}
      <section className="py-24 bg-[#f8fafc]">
        <RegistrationBox />
      </section>
    </>
  )
}
