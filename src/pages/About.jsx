import { useEffect, useRef, useState } from "react"
import useSEO from "../hooks/useSEO"
import aboutImg from "../assets/images/about.png"
import ownerImg from "../assets/images/owner.png"
import ceoImg from "../assets/images/ceo.png"

/* Simple scroll-reveal wrapper — fades/slides an element in once it enters the viewport */
function Reveal({ children, from = "up", delay = 0, className = "" }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const hiddenTransform =
    from === "left"
      ? "-translate-x-10"
      : from === "right"
      ? "translate-x-10"
      : "translate-y-10"

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? "opacity-100 translate-x-0 translate-y-0" : `opacity-0 ${hiddenTransform}`
      } ${className}`}
    >
      {children}
    </div>
  )
}

/* Photo with a floating name/title badge, used for the leadership section */
function LeaderImage({ src, alt, name, role, badgeSide = "left" }) {
  return (
    <div className="relative group">
      <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-[#d4af37]/40 to-[#0f2a44]/30 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-500"></div>
      <img
        src={src}
        alt={alt}
        className="relative w-full h-[420px] object-cover rounded-2xl shadow-xl
                   transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div
        className={`absolute -bottom-6 ${
          badgeSide === "left" ? "left-6" : "right-6"
        } bg-white rounded-xl shadow-lg px-6 py-4 border-l-4 border-[#d4af37]`}
      >
        <p className="font-semibold text-[#0f2a44] leading-tight">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  )
}

export default function About() {
  useSEO(
    "About Us | HAS-ENTERPRISES",
    "HAS-ENTERPRISES is a leading Pakistani textile manufacturer established in 1988."
  )

  return (
    <>
      <style>{`
        @keyframes kenBurnsSlow {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
        .kb-slow { animation: kenBurnsSlow 14s ease-out forwards; }
      `}</style>

      {/* INTRO */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal>
            <p className="text-center text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4">
              Since 1988
            </p>
            <h1 className="text-4xl font-bold text-center mb-6 text-[#0f2a44]">
              About HAS-ENTERPRISES
            </h1>
            <div className="w-16 h-1 bg-[#d4af37] mx-auto mb-10 rounded-full"></div>
          </Reveal>

          <Reveal delay={120}>
            <p className="text-center text-gray-600 max-w-4xl mx-auto leading-8">
              HAS Enterprises is a trusted name in the garment manufacturing
              industry. We specialize in producing high-quality clothing for
              international markets, combining skilled craftsmanship with
              modern production techniques.
              <br />
              <br />
              Our factory is equipped with advanced machinery and a dedicated
              workforce that ensures efficiency and consistency in every
              order. We focus on delivering garments that meet global quality
              standards while maintaining ethical production practices.
              <br />
              <br />
              With years of experience in apparel manufacturing and export,
              HAS Enterprises has built strong relationships with
              international clients who rely on us for quality, reliability,
              and professionalism.
            </p>
          </Reveal>
        </div>
      </section>

      {/* FACTORY SECTION — tinted background for rhythm */}
      <section className="py-28 bg-[#f7f8fa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal from="left">
              <img
                src={aboutImg}
                alt="HAS-ENTERPRISES Factory"
                className="kb-slow w-full h-[420px] object-cover rounded-2xl shadow-xl"
              />
            </Reveal>

            <Reveal from="right" delay={100}>
              <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-3">
                Our Facility
              </p>
              <h2 className="text-3xl font-semibold mb-6 text-[#0f2a44]">
                Our Factory &amp; Workforce
              </h2>
              <p className="text-gray-600 leading-8 mb-6">
                With over <strong className="text-[#0f2a44]">400+ skilled workers</strong>,
                HAS Enterprises operates modern machinery capable of
                fulfilling bulk orders without compromising on quality or
                turnaround time. Every workstation, from cutting to stitching
                to finishing, is staffed by trained professionals who
                understand the standards our international clients expect.
              </p>
              <p className="text-gray-600 leading-8 mb-6">
                Our facility is organized into dedicated sections for
                fabric inspection, cutting, stitching, embroidery, washing,
                and finishing, allowing us to manage large and complex
                orders in parallel without delays. This structured workflow
                means we can scale production up or down based on order
                size while keeping quality consistent across every batch.
              </p>
              <p className="text-gray-600 leading-8">
                Our production process follows strict quality control
                standards from raw material sourcing to final finishing and
                packing. Each stage is inspected before moving to the next,
                so defects are caught early rather than at the end of the
                line. This attention to detail is a major reason our
                clients continue to place repeat orders year after year.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* LEADERSHIP SECTION */}
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <Reveal className="mb-8 md:mb-0">
            <p className="text-center text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-3">
              Leadership
            </p>
            <h2 className="text-3xl font-semibold text-center mb-24 text-[#0f2a44]">
              The People Behind HAS-ENTERPRISES
            </h2>
          </Reveal>

          {/* OWNER */}
          <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
            <Reveal from="left">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-[#0f2a44]">
                  Owner &amp; Founder
                </h3>
                <p className="text-gray-600 leading-8 mb-4">
                  <strong className="text-[#0f2a44]">Mr. Malik Abdullah Sattar</strong>,
                  the key holder of HAS Enterprises, has decades of
                  hands-on experience in the textile industry. His deep
                  understanding of fabric quality, machinery, and workforce
                  management has shaped the way this factory operates today.
                </p>
                <p className="text-gray-600 leading-8 mb-4">
                  Under his leadership, the factory has grown into a trusted
                  name across Pakistan, supplying fabric to multiple markets
                  and building long-term relationships with clients
                  nationwide. He has consistently reinvested in modern
                  machinery and employee training, ensuring the business
                  keeps pace with changing export standards.
                </p>
                <p className="text-gray-600 leading-8">
                  His hands-on approach means he is personally involved in
                  major client relationships and quality decisions, not just
                  the business side. This close attention to detail has
                  earned HAS Enterprises a reputation for reliability that
                  extends well beyond Pakistan's borders.
                </p>
              </div>
            </Reveal>

            <Reveal from="right" delay={100} className="pb-8">
              <LeaderImage
                src={ownerImg}
                alt="Owner Shahzad Aslam"
                name="Malik Abdullah Sattar"
                role="Owner & Key Holder"
                badgeSide="right"
              />
            </Reveal>
          </div>

          {/* CEO */}
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <Reveal from="left" className="order-1 md:order-1 pb-8">
              <LeaderImage
                src={ceoImg}
                alt="CEO of HAS Enterprises"
                name="Sammar sattar malik"
                role="CEO"
                badgeSide="left"
              />
            </Reveal>

            <Reveal from="right" delay={100} className="order-2 md:order-2">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-[#0f2a44]">
                  Leadership &amp; Vision
                </h3>
                <p className="text-gray-600 leading-8 mb-4">
                  <strong className="text-[#0f2a44]">Mr. Sammar sattar malik</strong>{" "}
                  oversees strategic planning, operations, and future
                  expansion. He works closely with production teams to make
                  sure every order moves through the factory on schedule,
                  and closely tracks client feedback to catch issues before
                  they become recurring problems.
                </p>
                <p className="text-gray-600 leading-8 mb-4">
                  His vision focuses on modernizing textile production while
                  maintaining quality and trust. He has led several
                  initiatives to upgrade machinery, streamline internal
                  reporting, and introduce more consistent quality checks
                  across every stage of manufacturing.
                </p>
                <p className="text-gray-600 leading-8">
                  Beyond day-to-day operations, he plays a key role in
                  shaping the company's long-term growth strategy, including
                  expanding into new export markets and strengthening
                  relationships with existing international clients. His
                  approach balances steady, reliable output with a constant
                  push to improve.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
