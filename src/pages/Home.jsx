import useSEO from "../hooks/useSEO"
import heroImg from "../assets/images/hero.png"

import Stats from "../components/Stats"
import Testimonials from "../components/Testimonials"

export default function Home() {
  useSEO(
    "HAS-TEXTILES | Premium Garments Manufacturer",
    "Leading Pakistani textile manufacturer providing export-quality fabrics since 1988."
  )

  const features = [
    {
      title: "Modern Machinery",
      text: "State-of-the-art textile machines ensuring consistent quality and high-volume production.",
    },
    {
      title: "Skilled Workforce",
      text: "Over 400 skilled professionals managing every stage from weaving to finishing.",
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
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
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
      `}</style>

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="HAS-ENTERPRISES Textile Manufacturing"
          className="hero-img-animate absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f2a44]/90 via-black/70 to-black/50"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-white">
          <h1 className="hero-heading-animate text-4xl md:text-6xl font-bold leading-tight max-w-3xl">
            HAS Enterprises –{" "}
            <span className="text-[#d4af37]">Quality Garments & Made UPS</span>{" "}
            Manufacturer &amp; Exporter
          </h1>
          <p className="hero-text-animate mt-6 text-lg text-gray-200 max-w-2xl">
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

      {/* FBR REGISTRATION */}
      <section className="py-24 bg-[#f8fafc]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-10 md:p-14 text-center">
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
      </section>
    </>
  )
}
