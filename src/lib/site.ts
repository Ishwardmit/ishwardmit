// Owner's WhatsApp number (digits only, with country code).
export const WHATSAPP_NUMBER = "918208963473";
export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
