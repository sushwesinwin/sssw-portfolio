import { MapPin, Phone } from "lucide-react";
import { FaTelegramPlane, FaWhatsapp } from "react-icons/fa";

const methods = [
  { name: "phone", label: "Call", detail: "+65 9084 4825", href: "tel:+6590844825", icon: Phone, color: "#f0eee8" },
  { name: "whatsapp", label: "Chat", detail: "WhatsApp", href: "https://wa.me/6590844825", icon: FaWhatsapp, color: "#76c99c" },
  { name: "telegram", label: "Message", detail: "@sushwesinwin", href: "https://t.me/sushwesinwin", icon: FaTelegramPlane, color: "#80bce1" },
  { name: "address", label: "Find me", detail: "Choa Chu Kang, Singapore", href: "https://www.google.com/maps/search/?api=1&query=Choa%20Chu%20Kang%20Singapore", icon: MapPin, color: "#f97316" },
];

export default function ContactDock() {
  return <div role="group" aria-label="Contact methods" className="mt-2 grid grid-cols-2 gap-2 pt-3 sm:grid-cols-4">
    {methods.map(({ name, label, detail, href, icon: Icon, color }) => <a key={name} href={href} target={name === "phone" ? undefined : "_blank"} rel={name === "phone" ? undefined : "noreferrer"} aria-label={`${label}: ${detail}${name === "phone" ? "" : " (opens in a new tab)"}`} className="hero-cursor-target group relative flex min-w-0 flex-col items-center rounded-2xl px-2 py-3 text-center text-sm leading-6 text-[#f0eee8] transition-colors hover:bg-white/[0.025] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f97316]">
      <span data-contact-icon={name} aria-hidden="true" style={{ color }} className="relative flex size-16 items-center justify-center [&>svg]:size-8"><Icon /></span>
      <span className="mt-2 font-medium">{label}</span>
      <span className="mt-2 block min-h-10 text-xs leading-5 text-[#929aa5] transition-opacity motion-reduce:transition-none [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">{detail}</span>
    </a>)}
  </div>;
}
