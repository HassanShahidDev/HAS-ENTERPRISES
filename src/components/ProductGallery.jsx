import { useState, useEffect } from "react"
import { FaTimes } from "react-icons/fa"
import AnimateOnScroll from "./AnimateOnScroll"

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
// TODO: add these 3 image files to src/assets/products/ (or rename the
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
]

// TODO: replace these placeholder names with the real made-up product names
const madeups = [
  { name: "Madeup Product 1", image: p12 },
  { name: "Madeup Product 2", image: p13 },
  { name: "Madeup Product 3", image: p14 },
]

export default function ProductGallery() {
  const [selected, setSelected] = useState(null)

  // close on Escape key
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") setSelected(null)
    }
    if (selected) {
      window.addEventListener("keydown", handleKey)
      document.body.style.overflow = "hidden"
    }
    return () => {
      window.removeEventListener("keydown", handleKey)
      document.body.style.overflow = ""
    }
  }, [selected])

  return (
    <section className="py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">

          {products.map((item, index) => (
            <AnimateOnScroll
              key={index}
              animation="zoom-in"
              delay={index * 100}
            >
              <div
                onClick={() => setSelected(item)}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-72 object-cover hover:scale-110 transition duration-700"
                />

                <div className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {item.name}
                  </h3>
                </div>
              </div>
            </AnimateOnScroll>
          ))}

        </div>

        {/* MADEUPS SECTION */}
        <div className="mt-24">
          <AnimateOnScroll animation="fade-up">
            <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold text-center mb-4">
              More From Us
            </p>
            <h2 className="text-3xl font-bold text-center mb-6 text-[#0f2a44]">
              Madeups
            </h2>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-16 rounded-full"></div>
          </AnimateOnScroll>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-12">
            {madeups.map((item, index) => (
              <AnimateOnScroll
                key={index}
                animation="zoom-in"
                delay={index * 100}
              >
                <div
                  onClick={() => setSelected(item)}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition cursor-pointer"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-72 object-cover hover:scale-110 transition duration-700"
                  />

                  <div className="p-6 text-center">
                    <h3 className="text-lg font-semibold text-gray-800">
                      {item.name}
                    </h3>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>

      {/* LIGHTBOX — shared by both sections above */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-6 animate-[fadeIn_0.2s_ease-out]"
        >
          <button
            onClick={() => setSelected(null)}
            aria-label="Close"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20
                       text-white flex items-center justify-center text-xl transition-colors"
          >
            <FaTimes />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-[90vw] max-h-[90vh] flex flex-col items-center"
          >
            <img
              src={selected.image}
              alt={selected.name}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <p className="mt-4 text-white text-lg font-medium">
              {selected.name}
            </p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
