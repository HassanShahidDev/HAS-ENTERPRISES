import { useState, useEffect, useRef, useCallback } from "react"
import { motion, AnimatePresence, useSpring, useMotionValue } from "framer-motion"
import { FaTimes, FaChevronLeft, FaChevronRight, FaExpand } from "react-icons/fa"

// ✅ IMPORT IMAGES
import p1 from "../assets/products/1.png"
import p2 from "../assets/products/2.png"
import p3 from "../assets/products/3.png"
import p4 from "../assets/products/4.png"
import p5 from "../assets/products/5.png"
import p6 from "../assets/products/6.png"
import p7 from "../assets/products/7.png"
import p8 from "../assets/products/8.png"
import p9 from "../assets/products/9.png"
import p10 from "../assets/products/10.png"
import p11 from "../assets/products/11.png"
// TODO: add these image files to src/assets/products/ (or rename the
// imports below to match whatever filenames you actually use)
import p12 from "../assets/products/12.png"
import p13 from "../assets/products/13.png"
import p14 from "../assets/products/14.png"

const products = [
  { name: "Men's Night Suit", image: p1 },
  { name: "Women's Night Suit", image: p2 },
  { name: "Women's Night Suit", image: p3 },
  { name: "Thermal Set (Beige)", image: p4 },
  { name: "Men's Boxer Briefs", image: p5 },
  { name: "Satin Nightwear", image: p6 },
  { name: "Premium Socks", image: p7 },
  { name: "Sweat Shirts", image: p8 },
  { name: "Legies", image: p9 },
  { name: "Hoodies in premium quality", image: p10 },
  { name: "Mens Thermal suit in pc premium quality", image: p11 },
  { name: "Madeup Product 1", image: p12 },
  { name: "Madeup Product 2", image: p13 },
  { name: "Madeup Product 3", image: p14 },
]

function useCarouselDimensions() {
  const [dims, setDims] = useState({ radius: 460, cardW: 190, cardH: 240, sceneH: 420 })

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      if (w < 480) setDims({ radius: 230, cardW: 130, cardH: 170, sceneH: 300 })
      else if (w < 768) setDims({ radius: 320, cardW: 160, cardH: 210, sceneH: 360 })
      else if (w < 1024) setDims({ radius: 400, cardW: 180, cardH: 230, sceneH: 400 })
      else setDims({ radius: 480, cardW: 200, cardH: 260, sceneH: 440 })
    }
    update()
    window.addEventListener("resize", update)
    return () => window.removeEventListener("resize", update)
  }, [])

  return dims
}

const BASE_SPEED = 360 / 50000
const DRAG_SENSITIVITY = 0.25
const EASE_RATE = 0.0025

/* ── Magnetic button for lightbox ───────────────────────────────── */
function MagneticButton({ children, onClick, className, ariaLabel }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { damping: 15, stiffness: 150 })
  const springY = useSpring(y, { damping: 15, stiffness: 150 })

  const handleMouseMove = (e) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.2)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.2)
  }

  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.button
      ref={ref}
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      aria-label={ariaLabel}
      className={className}
    >
      {children}
    </motion.button>
  )
}

export default function ProductGallery() {
  const { radius, cardW, cardH, sceneH } = useCarouselDimensions()
  const angleStep = 360 / products.length
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [hoveredCard, setHoveredCard] = useState(null)
  const touchStartX = useRef(null)

  const wheelRef = useRef(null)
  const rotationRef = useRef(0)
  const velocityRef = useRef(BASE_SPEED)
  const draggingRef = useRef(false)
  const hoveringRef = useRef(false)
  const startXRef = useRef(0)
  const startRotationRef = useRef(0)
  const lastXRef = useRef(0)
  const lastTRef = useRef(0)
  const movedRef = useRef(0)
  const wasDraggingRef = useRef(false)
  const lastFrameTRef = useRef(0)

  // main animation loop
  useEffect(() => {
    let frameId

    const loop = (now) => {
      if (!lastFrameTRef.current) lastFrameTRef.current = now
      const dt = now - lastFrameTRef.current
      lastFrameTRef.current = now

      if (!draggingRef.current) {
        const target = hoveringRef.current ? 0 : BASE_SPEED
        velocityRef.current += (target - velocityRef.current) * Math.min(1, EASE_RATE * dt)
        rotationRef.current += velocityRef.current * dt
      }

      const bob = Math.sin(now / 1000 * ((2 * Math.PI) / 6)) * 12

      if (wheelRef.current) {
        wheelRef.current.style.transform = `rotateY(${rotationRef.current}deg) translateY(${bob}px)`
      }

      frameId = requestAnimationFrame(loop)
    }

    frameId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const handlePointerDown = (e) => {
    draggingRef.current = true
    setIsDragging(true)
    startXRef.current = e.clientX
    startRotationRef.current = rotationRef.current
    lastXRef.current = e.clientX
    lastTRef.current = performance.now()
    movedRef.current = 0
    e.currentTarget.setPointerCapture?.(e.pointerId)
  }

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return
    const now = performance.now()
    const dx = e.clientX - startXRef.current
    movedRef.current += Math.abs(e.clientX - lastXRef.current)

    rotationRef.current = startRotationRef.current + dx * DRAG_SENSITIVITY

    const dt = now - lastTRef.current
    if (dt > 0) {
      const deltaX = e.clientX - lastXRef.current
      velocityRef.current = (deltaX * DRAG_SENSITIVITY) / dt
    }
    lastXRef.current = e.clientX
    lastTRef.current = now
  }

  const endDrag = (e) => {
    if (!draggingRef.current) return
    draggingRef.current = false
    setIsDragging(false)
    const wasDrag = movedRef.current > 6
    wasDraggingRef.current = wasDrag
    setTimeout(() => {
      wasDraggingRef.current = false
    }, 50)

    if (!wasDrag && e && typeof e.clientX === "number") {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const cardEl = el && el.closest ? el.closest("[data-card-index]") : null
      if (cardEl) {
        const idx = Number(cardEl.getAttribute("data-card-index"))
        if (!Number.isNaN(idx)) openCard(idx)
      }
    }
  }

  const handleMouseEnter = () => { hoveringRef.current = true }
  const handleMouseLeave = () => {
    hoveringRef.current = false
    endDrag()
  }

  const openCard = (i) => {
    if (wasDraggingRef.current) return
    setSelectedIndex(i)
  }

  const close = useCallback(() => setSelectedIndex(null), [])
  const prev = useCallback(
    () => setSelectedIndex((i) => (i - 1 + products.length) % products.length),
    []
  )
  const next = useCallback(
    () => setSelectedIndex((i) => (i + 1) % products.length),
    []
  )

  // keyboard navigation
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKey = (e) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }

    window.addEventListener("keydown", handleKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [selectedIndex, close, prev, next])

  const handleLightboxTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleLightboxTouchEnd = (e) => {
    if (touchStartX.current === null) return
    const delta = e.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(delta) > 50) {
      if (delta > 0) prev()
      else next()
    }
    touchStartX.current = null
  }

  return (
    <section className="py-28 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden relative">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#0f2a44]/3 rounded-full blur-3xl pointer-events-none" />

      <style>{`
        .carousel-scene {
          perspective: 1600px;
        }
        .carousel-wheel {
          transform-style: preserve-3d;
          will-change: transform;
        }

        @keyframes cardFloat {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .card-inner {
          animation: cardFloat 4.5s ease-in-out infinite;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.45s ease;
          background: rgba(255, 255, 255, 0.35);
          backdrop-filter: blur(6px);
          -webkit-backdrop-filter: blur(6px);
          border: 1px solid rgba(255, 255, 255, 0.6);
          box-shadow: 0 20px 40px -18px rgba(15, 42, 68, 0.35);
        }
        .card-inner:hover {
          animation-play-state: paused;
          transform: translateY(-20px) scale(1.1);
          box-shadow: 0 30px 60px -12px rgba(15, 42, 68, 0.5), 0 0 0 1px rgba(212, 175, 55, 0.5), 0 0 40px rgba(212, 175, 55, 0.35);
          z-index: 20;
        }
        .card-img {
          transition: transform 0.6s ease;
        }
        .card-inner:hover .card-img {
          transform: scale(1.06);
        }
        .card-reflection {
          -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 70%);
          mask-image: linear-gradient(to bottom, rgba(0,0,0,0.35), transparent 70%);
          transform: scaleY(-1);
          opacity: 0.35;
        }

        .card-glow {
          position: absolute;
          inset: -2px;
          border-radius: 1rem;
          background: linear-gradient(135deg, rgba(212,175,55,0.3), transparent 50%, rgba(212,175,55,0.1));
          opacity: 0;
          transition: opacity 0.4s ease;
          pointer-events: none;
          z-index: -1;
        }
        .card-inner:hover .card-glow {
          opacity: 1;
        }

        .card-badge {
          position: absolute;
          top: -8px;
          right: -8px;
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: linear-gradient(135deg, #d4af37, #b8960c);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 10px;
          font-weight: bold;
          opacity: 0;
          transform: scale(0);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          box-shadow: 0 4px 12px rgba(212,175,55,0.4);
        }
        .card-inner:hover .card-badge {
          opacity: 1;
          transform: scale(1);
        }

        .card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15,42,68,0.8) 0%, rgba(15,42,68,0.3) 40%, transparent 70%);
          opacity: 0.7;
          transition: opacity 0.4s ease;
        }
        .card-inner:hover .card-overlay {
          opacity: 1;
        }

        .card-title {
          transform: translateY(4px);
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .card-inner:hover .card-title {
          transform: translateY(0);
        }

        .card-view-btn {
          opacity: 0;
          transform: translateY(8px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .card-inner:hover .card-view-btn {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes lightboxFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .lightbox-backdrop {
          animation: lightboxFadeIn 0.25s ease-out;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
        }

        @keyframes lightboxImgIn {
          from { opacity: 0; transform: scale(0.85) rotateY(5deg); }
          to { opacity: 1; transform: scale(1) rotateY(0deg); }
        }
        .lightbox-img {
          animation: lightboxImgIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .shimmer-text {
          background: linear-gradient(90deg, #0f2a44 0%, #d4af37 50%, #0f2a44 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }

        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          50% { transform: translateY(-100px) translateX(30px); }
        }
        .float-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: #d4af37;
          animation: floatParticle 8s ease-in-out infinite;
          pointer-events: none;
        }
      `}</style>

      {/* Floating particles */}
      <div className="float-particle" style={{ top: "20%", left: "10%", animationDelay: "0s" }} />
      <div className="float-particle" style={{ top: "60%", left: "80%", animationDelay: "2s" }} />
      <div className="float-particle" style={{ top: "40%", left: "90%", animationDelay: "4s" }} />
      <div className="float-particle" style={{ top: "80%", left: "20%", animationDelay: "6s" }} />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-6 text-center mb-16 relative"
      >
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4"
        >
          Our Collection
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-[#0f2a44] mb-4 shimmer-text"
        >
          Explore Our Products
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="w-16 h-1 bg-[#d4af37] mx-auto rounded-full mb-4"
        />
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-gray-500 text-sm max-w-md mx-auto"
        >
          Drag to explore our premium garment collection. Click any product to view in detail.
        </motion.p>
      </motion.div>

      {/* 3D CAROUSEL */}
      <div
        className="carousel-scene relative mx-auto select-none"
        style={{
          height: sceneH,
          maxWidth: "100%",
          touchAction: "pan-y",
          cursor: isDragging ? "grabbing" : "grab",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={wheelRef}
          className="carousel-wheel absolute left-1/2 top-1/2"
          style={{ width: 0, height: 0 }}
        >
          {products.map((item, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                width: cardW,
                height: cardH,
                marginLeft: -cardW / 2,
                marginTop: -cardH / 2,
                transform: `rotateY(${i * angleStep}deg) translateZ(${radius}px)`,
              }}
            >
              <div
                onClick={() => openCard(i)}
                data-card-index={i}
                onMouseEnter={() => setHoveredCard(i)}
                onMouseLeave={() => setHoveredCard(null)}
                className="card-inner relative w-full h-full rounded-2xl overflow-hidden cursor-pointer p-2"
                style={{ animationDelay: `${(i % 7) * -0.6}s` }}
              >
                {/* Glow effect */}
                <div className="card-glow" />

                {/* Product number badge */}
                <div className="card-badge">
                  {i + 1}
                </div>

                {/* Image container */}
                <div className="w-full h-full rounded-xl overflow-hidden bg-white relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img w-full h-full object-cover"
                    loading="lazy"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                  />

                  {/* Overlay gradient */}
                  <div className="card-overlay" />

                  {/* Content overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="card-title text-white text-xs font-medium truncate mb-1">
                      {item.name}
                    </p>
                    <div className="card-view-btn flex items-center gap-1.5 text-[#d4af37] text-[10px] font-semibold uppercase tracking-wider">
                      <FaExpand size={10} />
                      View Details
                    </div>
                  </div>
                </div>
              </div>

              {/* soft reflection */}
              <div
                className="card-reflection absolute left-0 top-full w-full rounded-2xl overflow-hidden pointer-events-none"
                style={{ height: cardH * 0.5 }}
              >
                <img
                  src={item.image}
                  alt=""
                  aria-hidden="true"
                  className="w-full object-cover"
                  style={{ height: cardH }}
                  draggable={false}
                />
              </div>
            </div>
          ))}
        </div>

        {/* ambient ground shadow */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-0 rounded-full bg-[#0f2a44]/10 blur-2xl pointer-events-none"
          style={{ width: radius * 1.3, height: 40 }}
        />
      </div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        viewport={{ once: true }}
        className="text-center mt-10"
      >
        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-sm
                        border border-gray-200 shadow-sm">
          <div className="flex gap-1">
            <motion.div
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"
            />
            <motion.div
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
              className="w-1.5 h-1.5 rounded-full bg-[#d4af37]/60"
            />
            <motion.div
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
              className="w-1.5 h-1.5 rounded-full bg-[#d4af37]/30"
            />
          </div>
          <span className="text-gray-500 text-sm">
            Drag to rotate · Tap to view
          </span>
        </div>
      </motion.div>

      {/* Product counter */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        viewport={{ once: true }}
        className="text-center mt-6"
      >
        <span className="text-xs text-gray-400 tracking-wider">
          {products.length} Premium Products
        </span>
      </motion.div>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={close}
            onTouchStart={handleLightboxTouchStart}
            onTouchEnd={handleLightboxTouchEnd}
            className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Close button */}
            <MagneticButton
              onClick={close}
              ariaLabel="Close"
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20
                         text-white flex items-center justify-center text-xl transition-colors z-10
                         border border-white/10 backdrop-blur-sm"
            >
              <FaTimes />
            </MagneticButton>

            {/* Prev button */}
            <MagneticButton
              onClick={(e) => { e.stopPropagation(); prev() }}
              ariaLabel="Previous image"
              className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full
                         bg-white/10 hover:bg-white/20 text-white items-center justify-center text-xl transition-colors z-10
                         border border-white/10 backdrop-blur-sm"
            >
              <FaChevronLeft />
            </MagneticButton>

            {/* Next button */}
            <MagneticButton
              onClick={(e) => { e.stopPropagation(); next() }}
              ariaLabel="Next image"
              className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-14 h-14 rounded-full
                         bg-white/10 hover:bg-white/20 text-white items-center justify-center text-xl transition-colors z-10
                         border border-white/10 backdrop-blur-sm"
            >
              <FaChevronRight />
            </MagneticButton>

            {/* Image container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[90vw] max-h-[90vh] flex flex-col items-center"
            >
              <div className="relative">
                <img
                  key={selectedIndex}
                  src={products[selectedIndex].image}
                  alt={products[selectedIndex].name}
                  className="max-w-full max-h-[75vh] object-contain rounded-xl shadow-2xl"
                />
                {/* Corner accents */}
                <div className="absolute top-3 left-3 w-8 h-8 border-l-2 border-t-2 border-[#d4af37] rounded-tl-lg" />
                <div className="absolute bottom-3 right-3 w-8 h-8 border-r-2 border-b-2 border-[#d4af37] rounded-br-lg" />
              </div>

              <motion.div
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-5 text-center"
              >
                <p className="text-white text-lg font-medium">
                  {products[selectedIndex].name}
                </p>
                <div className="flex items-center justify-center gap-3 mt-2">
                  <div className="flex gap-1.5">
                    {products.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedIndex(i)
                        }}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === selectedIndex
                            ? "bg-[#d4af37] w-6"
                            : "bg-white/30 hover:bg-white/50"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-sm ml-2">
                    {selectedIndex + 1} / {products.length}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}