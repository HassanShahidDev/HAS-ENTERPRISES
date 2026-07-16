import { useState, useEffect, useRef, useCallback } from "react"
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa"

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

// All products in one continuous ring (regular items + madeups combined)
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
  // TODO: replace these placeholder names with the real made-up product names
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

// degrees the ring travels per millisecond when idling (matches the old 50s/rotation pace)
const BASE_SPEED = 360 / 50000
// degrees of rotation per pixel of drag movement
const DRAG_SENSITIVITY = 0.25
// how quickly velocity eases toward its target (higher = snappier)
const EASE_RATE = 0.0025

export default function ProductGallery() {
  const { radius, cardW, cardH, sceneH } = useCarouselDimensions()
  const angleStep = 360 / products.length
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const touchStartX = useRef(null) // used only for the lightbox swipe

  const wheelRef = useRef(null)
  const rotationRef = useRef(0)
  const velocityRef = useRef(BASE_SPEED) // deg / ms, seeded with drag momentum on release
  const draggingRef = useRef(false)
  const hoveringRef = useRef(false)
  const startXRef = useRef(0)
  const startRotationRef = useRef(0)
  const lastXRef = useRef(0)
  const lastTRef = useRef(0)
  const movedRef = useRef(0)
  const wasDraggingRef = useRef(false)
  const lastFrameTRef = useRef(0)

  // main animation loop — drives rotation + gentle bob directly on the DOM node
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
    // velocityRef already holds the release speed — the animation loop eases
    // it back toward BASE_SPEED on its own, giving natural momentum + easing
    setTimeout(() => {
      wasDraggingRef.current = false
    }, 50)

    // Desktop-safe click fallback: with setPointerCapture active, some
    // browsers redirect the synthesized "click" event to the capturing
    // element (this container) instead of the card under the mouse, so the
    // card's onClick can silently never fire with a mouse (touch is unaffected).
    // Resolve the actual card at the release point ourselves as a fallback.
    if (!wasDrag && e && typeof e.clientX === "number") {
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const cardEl = el && el.closest ? el.closest("[data-card-index]") : null
      if (cardEl) {
        const idx = Number(cardEl.getAttribute("data-card-index"))
        if (!Number.isNaN(idx)) openCard(idx)
      }
    }
  }

  const handleMouseEnter = () => {
    hoveringRef.current = true
  }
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

  // keyboard navigation for the lightbox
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
    <section className="py-28 bg-gradient-to-b from-gray-50 to-gray-100 overflow-hidden">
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
          from { opacity: 0; transform: scale(0.85); }
          to { opacity: 1; transform: scale(1); }
        }
        .lightbox-img {
          animation: lightboxImgIn 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 text-center mb-16">
        <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4">
          Our Collection
        </p>
        <h2 className="text-3xl font-bold text-[#0f2a44] mb-6">
          Explore Our Products
        </h2>
        <div className="w-16 h-1 bg-[#d4af37] mx-auto rounded-full"></div>
      </div>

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
                className="card-inner relative w-full h-full rounded-2xl overflow-hidden cursor-pointer p-2"
                style={{ animationDelay: `${(i % 7) * -0.6}s` }}
              >
                <div className="w-full h-full rounded-xl overflow-hidden bg-white">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img w-full h-full object-cover"
                    loading="lazy"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                  />
                </div>
                <div className="absolute bottom-2 left-2 right-2 bg-gradient-to-t from-black/70 to-transparent rounded-b-xl p-3 pt-6">
                  <p className="text-white text-xs font-medium truncate">
                    {item.name}
                  </p>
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
        ></div>
      </div>

      <p className="text-center text-gray-400 text-sm mt-10">
        Drag to rotate · Tap any product to view it in full size
      </p>

      {/* LIGHTBOX */}
      {selectedIndex !== null && (
        <div
          onClick={close}
          onTouchStart={handleLightboxTouchStart}
          onTouchEnd={handleLightboxTouchEnd}
          className="lightbox-backdrop fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 sm:p-6"
        >
          <button
            onClick={close}
            aria-label="Close"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
                       text-white flex items-center justify-center text-xl transition-colors z-10"
          >
            <FaTimes />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              prev()
            }}
            aria-label="Previous image"
            className="hidden sm:flex absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full
                       bg-white/10 hover:bg-white/20 text-white items-center justify-center text-xl transition-colors z-10"
          >
            <FaChevronLeft />
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation()
              next()
            }}
            aria-label="Next image"
            className="hidden sm:flex absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full
                       bg-white/10 hover:bg-white/20 text-white items-center justify-center text-xl transition-colors z-10"
          >
            <FaChevronRight />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[90vh] flex flex-col items-center"
          >
            <img
              key={selectedIndex}
              src={products[selectedIndex].image}
              alt={products[selectedIndex].name}
              className="lightbox-img max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="mt-4 text-white text-lg font-medium">
              {products[selectedIndex].name}
            </p>
            <p className="mt-1 text-gray-400 text-sm">
              {selectedIndex + 1} / {products.length}
            </p>
          </div>
        </div>
      )}
    </section>
  )
}
