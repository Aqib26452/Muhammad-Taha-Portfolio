import { FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

// Apni details yahan likhein
const LINKEDIN_URL = "https://www.linkedin.com/in/tahamatloob";
const EMAIL = "tahamatloobmughal@gmail.com";
const WHATSAPP_NUMBER = "923141833104"; // country code ke sath, + ya 0 ke baghair

const links = [
  {
    label: "LinkedIn",
    href: LINKEDIN_URL,
    Icon: FaLinkedinIn,
    color: "#0A66C2",
  },
  {
    label: "Gmail",
    href: `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`,
    Icon: SiGmail,
    color: "#EA4335",
  },
  {
    label: "WhatsApp",
    href: `https://wa.me/${WHATSAPP_NUMBER}`,
    Icon: FaWhatsapp,
    color: "#25D366",
  },
];

export default function SocialLinks() {
  return (
    <nav aria-label="Contact links" className="flex gap-4">
      {links.map(({ label, href, Icon, color }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-white transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Icon size={22} color={color} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
