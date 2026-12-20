import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site-config";

export function WhatsAppFloat() {
  const href = `https://wa.me/${encodeURIComponent(SITE.whatsappNumber)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-elevated transition-transform hover:scale-105 md:bottom-8 md:right-8"
    >
      <MessageCircle className="h-7 w-7" fill="currentColor" stroke="none" />
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366]/50" />
    </a>
  );
}
