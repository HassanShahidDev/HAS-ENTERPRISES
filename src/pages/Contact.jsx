import { useState } from "react"
import useSEO from "../hooks/useSEO"
import AnimateOnScroll from "../components/AnimateOnScroll"
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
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
      value: "Monday to Sunday, 9:00 AM – 9:00 PM",
    },
  ]

  return (
    <>
      {/* HERO */}
      <section className="relative bg-[#0f2a44] py-24 text-white overflow-hidden">
        <div className="absolute -top-24 -left-24 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>

        <div className="relative max-w-7xl mx-auto px-6 text-center">
          <p className="text-sm tracking-[0.25em] uppercase text-[#d4af37] font-semibold mb-4">
            Get In Touch
          </p>
          <h1 className="text-5xl font-bold">Contact Us</h1>
          <div className="w-16 h-1 bg-[#d4af37] mx-auto mt-6 mb-8 rounded-full"></div>
          <p className="text-gray-200 max-w-2xl mx-auto">
            Get in touch with Pakistan's trusted textile manufacturer since 1988
          </p>
        </div>
      </section>

      {/* INFO STRIP */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 md:grid-cols-4 -mt-10 mb-4 relative z-10">
            {infoItems.map((item, i) => (
              <AnimateOnScroll key={item.label} animation="fade-up" delay={i * 0.1}>
                <div className="bg-white shadow-xl rounded-2xl p-6 m-2 text-center h-full border border-gray-100 hover:border-[#d4af37]/40 hover:shadow-2xl transition-all duration-300">
                  <div className="mx-auto mb-4 w-12 h-12 rounded-full flex items-center justify-center bg-gradient-to-br from-[#0f2a44] to-[#1c3f63] text-[#d4af37]">
                    {item.icon}
                  </div>
                  <p className="text-xs uppercase tracking-wide text-gray-200 mb-1">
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
                {infoItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-full flex items-center justify-center bg-[#0f2a44]/5 text-[#0f2a44]">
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
              className="bg-white p-10 rounded-2xl shadow-xl space-y-6"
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
                className="w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] transition"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                required
                className="w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] transition"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                required
                className="w-full border px-5 py-4 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#d4af37] transition"
              ></textarea>

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 bg-[#0f2a44] text-white py-4 rounded-lg font-semibold
                           hover:bg-[#b88a44] transition-all duration-300 hover:-translate-y-0.5
                           disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0"
              >
                {status === "loading" ? (
                  "Sending..."
                ) : (
                  <>
                    <FaPaperPlane size={14} /> Send Message
                  </>
                )}
              </button>

              {status === "success" && (
                <p className="text-center text-sm font-medium text-green-600 bg-green-50 border border-green-200 rounded-lg py-3">
                  Thanks! Your message has been sent — we'll be in touch soon.
                </p>
              )}
              {status === "error" && (
                <p className="text-center text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg py-3">
                  Something went wrong. Please try again or call us directly.
                </p>
              )}
            </form>
          </AnimateOnScroll>

        </div>
      </section>

      {/* MAP */}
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
    </>
  )
}
