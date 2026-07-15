import { FaWhatsapp } from "react-icons/fa"

export default function WhatsAppButton() {
  // update this if the WhatsApp number should be different from the contact phone
  const phoneNumber = "923216481616"
  const message = "Hello! I'm interested in HAS Enterprises' products."

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366]
                 flex items-center justify-center shadow-xl
                 hover:scale-110 transition-transform duration-300"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40"></span>
      <FaWhatsapp className="relative text-white text-3xl" />
    </a>
  )
}
