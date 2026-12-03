import { MessageCircle } from 'lucide-react';
import { AGENCY_META } from '../data/landingData';

interface FloatingWhatsAppProps {
  isHidden?: boolean;
}

export function FloatingWhatsApp({ isHidden = false }: FloatingWhatsAppProps) {
  if (isHidden) return null;

  return (
    <a
      href={AGENCY_META.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${AGENCY_META.brandName} on WhatsApp (${AGENCY_META.whatsappDisplay})`}
      className="group fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[85] h-12 sm:h-11 px-3.5 sm:px-4 rounded-full bg-[#168C44] text-white border border-[#25D366]/70 hover:bg-[#127339] hover:border-[#25D366] shadow-[0_14px_32px_rgba(18,115,57,0.38)] transition-colors duration-200 inline-flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366]"
    >
      <MessageCircle className="w-5 h-5 sm:w-4 sm:h-4 text-white stroke-[2.2] shrink-0 transition-transform duration-200 group-hover:scale-105" />
      <span className="hidden sm:inline text-[12.5px] font-semibold tracking-[0.02em]">
        WhatsApp
      </span>
    </a>
  );
}
