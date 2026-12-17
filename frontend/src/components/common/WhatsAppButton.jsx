import React from 'react';
import { MessageSquare } from 'lucide-react';

export default function WhatsAppButton({
  phoneNumber = '917799392012',
  defaultMessage = 'Hello THE ARTIHC STUDIO, I would like to ask about your home design services or shop products.'
}) {
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="btn-kinetic glass-dark fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 sm:bottom-7 sm:right-7 z-30 inline-flex items-center gap-2 pl-2 pr-3 sm:pl-2.5 sm:pr-4 py-2 sm:py-2.5 rounded-full text-white hover:bg-[#111111]"
    >
      <span className="w-8 h-8 sm:w-7 sm:h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0">
        <MessageSquare className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
      </span>
      <span className="text-xs font-semibold hidden sm:inline">Chat on WhatsApp</span>
      <span className="text-xs font-semibold sm:hidden">WhatsApp</span>
    </a>
  );
}
