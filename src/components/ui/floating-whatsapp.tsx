import { siteConfig } from "@/config/site";
import { WhatsAppIcon } from "@/components/icons/whatsapp-icon";

export function FloatingWhatsApp() {
  return (
    <aside aria-label="WhatsApp quick contact">
      <a
        href={siteConfig.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Hantalyze on WhatsApp"
      >
        <span className="floating-whatsapp__tooltip" aria-hidden="true">
          Chat on WhatsApp
        </span>
        <WhatsAppIcon className="floating-whatsapp__icon" size={28} />
      </a>
    </aside>
  );
}

