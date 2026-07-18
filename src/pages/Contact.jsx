import { useState } from "react"
import useSEO from "../hooks/useSEO"
import AnimateOnScroll from "../components/AnimateOnScroll"
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
  FaCheckCircle,
  FaExclamationCircle,
} from "react-icons/fa"

export default function Contact() {
  useSEO(
    "Contact HAS-ENTERPRISES | Get a Quote",
    "Contact HAS Enterprises for garment orders, bulk supply and business inquiries across Pakistan."
  )

  const [status, setStatus] = useState("idle") // idle | loading | success | error

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus("loading")

    const form = e.target
    const data = {
      access_key: "9032cfb2-127a-4d10-9e8b-41686210f306",
      subject: "New Inquiry - HAS Enterprises",
      from_name: "HAS Enterprises Website",
      name: form.name.value,
      email: form.email.value,
      message: form.message.value,
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(data),
      })
      const result = await res.json()

      if (result.success) {
        setStatus("success")
        form.reset()
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  const infoItems = [
    {
      icon: <FaPhoneAlt />,
      label: "Phone",
      value: "+92 321 6481616",
      href: "tel:+923216481616",
    },
    {
      icon: <FaEnvelope />,
      label: "Email",
      value: "enterpriseshas984@gmail.com",
      href: "mailto:enterpriseshas984@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Factory",
      value: "Faisalabad, Pakistan",
    },
    {
      icon: <FaClock />,
      label: "Working Hours",
      value: "Monday to Sunday, 8:00 AM – 5:00 PM",
    },
  ]

  return (
    <>
      <style>{`
        @keyframes fadeSlideUp {
          0% { opacity: 0; transform: translateY(24px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .contact-hero-animate {
          animation: fadeSlideUp 0.8s ease-out both;
        }

        @keyframes blobFloat {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(14px, -14px); }
        }
        .blob-float-1 { animation: blobFloat 9s ease-in-out infinite; }
        .blob-float-2 { animation: blobFloat 11s ease-in-out infinite reverse; }

        @keyframes iconPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.12); }
        }
        .icon-badge:hover {
          animation: iconPulse 0.6s ease-in-out;
        }

        @keyframes shineSweep {
          0% { transform: translateX(-120%) skewX(-15deg); }
          100% { transform: translateX(220%) skewX(-15deg); }
        }
        .btn-shine::after {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 40%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
          transform: translateX(-120%) skewX(-15deg);
        }
        .btn-shine:hover::after {
          animation: shineSweep 1s ease-out;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        .spinner {
          animation: spin 0.7s linear infinite;
        }

        @keyframes messageIn {
          0% { opacity: 0; transform: translateY(-8px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .message-animate {
          animation: messageIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .field-animate {
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .field-animate:focus {
          transform: translateY(-2px);
        }

        .info-row-animate {
          animation: fadeSlideUp 0.6s ease-out both;
        }
      `}</style>

      {/* HERO */}
      <section className="relative bg-[#0f2a44] py-24 text-white overflow-hidden">
        <div className="blob-float-1 absolute -top-24 -left-24 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
        <div className="blob-float-2 absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <p
            className="contact-hero-animate text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4"
            style={{ animationDelay: "0.05s" }}
          >
            Get In Touch
          </p>
          <h1 className="contact-hero-animate text-5xl font-bold" style={{ animationDelay: "0.15s" }}>
            Contact Us
          </h1>
          <div
            className="contact-hero-animate w-16 h-1 bg-[#d4af37] mx-auto mt-6 mb-8 rounded-full"
            style={{ animationDelay: "0.3s" }}
          ></div>
          <p
            className="contact-hero-animate text-gray-200 max-w-2xl mx-auto"
            style={{ animationDelay: "0.4s" }}
          >
            Get in touch with Pakistan's trusted textile manufacturer since 2012
          </p>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 -mt-10 mb-4 relative z-10">
            {infoItems.map((item, i) => (
              <AnimateOnScroll key={item.label} animation="fade-up" delay={i * 0.1}>
                <div className="bg-white shadow-xl rounded-2xl p-6 m-2 text-center h-full border border-gray-100 hover:border-[#d4af37]/40 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
                  <div className="icon-badge mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0f2a44] to-[#1c3f63] text-[#d4af37] transition-transform duration-300">
                    {item.icon}
                  </div>
                  <p className="text-xs uppercase tracking-wide text-gray-400 mb-1">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-semibold text-[#0f2a44] hover:text-[#d4af37] transition-colors text-sm break-all"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="font-semibold text-[#0f2a44] text-sm">
                      {item.value}
                    </p>
                  )}
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20">

          {/* LEFT INFO */}
          <AnimateOnScroll animation="fade-right">
            <div>
              <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4">
                Let's Connect
              </p>
              <h2 className="text-3xl font-bold mb-6 text-[#0f2a44]">
                Let's Talk Business
              </h2>

              <p className="text-gray-600 leading-8 mb-8">
                HAS Enterprises supplies premium quality garments nationwide
                and for export. With a skilled workforce and decades of
                experience, we deliver consistency, scale and trust on every
                order — reach out and our team will get back to you quickly.
              </p>

              <div className="space-y-5">
                {infoItems.map((item, i) => (
                  <div
                    key={item.label}
                    className="info-row-animate flex items-start gap-4"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <div className="icon-badge w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#0f2a44]/5 text-[#0f2a44] transition-transform duration-300">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wide text-gray-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-gray-700 font-medium hover:text-[#d4af37] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-gray-700 font-medium">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimateOnScroll>

          {/* FORM */}
          <AnimateOnScroll animation="fade-left">
            <form
              onSubmit={handleSubmit}
              className="bg-white p-10 rounded-2xl shadow-xl space-y-6 transition-shadow duration-300 hover:shadow-2xl"
            >
              <div>
                <h3 className="text-xl font-semibold text-[#0f2a44] mb-1">
                  Send Us a Message
                </h3>
                <p className="text-sm text-gray-500">
                  We usually reply within one business day.
                </p>
              </div>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                required
                className="field-animate w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:shadow-lg"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="field-animate w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:shadow-lg"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                className="field-animate w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:shadow-lg"
              ></textarea>

              <button
                type="submit"
                disabled={status === "loading"}
                className="btn-shine relative overflow-hidden w-full flex items-center justify-center gap-2 bg-[#0f2a44] text-white py-4 rounded-lg font-semibold
                           hover:bg-[#b88a44] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg
                           disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {status === "loading" ? (
                  <>
                    <svg
                      className="spinner w-4 h-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeOpacity="0.25"
                      />
                      <path
                        d="M21 12a9 9 0 0 0-9-9"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane size={14} /> Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="message-animate flex items-center justify-center gap-2 text-center text-sm font-medium text-green-600 bg-green-50 border border-green-200 rounded-lg py-3">
                  <FaCheckCircle /> Thanks! Your message has been sent — we'll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="message-animate flex items-center justify-center gap-2 text-center text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg py-3">
                  <FaExclamationCircle /> Something went wrong. Please try again or call us directly.
                </p>
              )}
            </form>
          </AnimateOnScroll>

        </div>
      </section>

      {/* MAP */}
      <AnimateOnScroll animation="fade-up">
        <section className="relative">
          <div className="h-[450px]">
            <iframe
              title="HAS Enterprises Location - Faisalabad"
              className="w-full h-full grayscale-[15%]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://www.google.com/maps?q=Faisalabad,Pakistan&output=embed"
            ></iframe>
          </div>
        </section>
      </AnimateOnScroll>
    </>
  )
}
