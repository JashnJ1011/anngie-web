import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { BRAND_INFO } from "@/lib/data/seed-data";

const phone = BRAND_INFO.phone.replace(/\D/g, "");
const defaultMessage = "Hello ANNGIE, I found your website and would like to know more about your products.";

export function getWhatsAppHref(message = defaultMessage) {
  const chatbotUrl = process.env.NEXT_PUBLIC_WHATSAPP_CHATBOT_URL;
  if (chatbotUrl) {
    try {
      const url = new URL(chatbotUrl);
      url.searchParams.set("text", message);
      return url.toString();
    } catch {
      return chatbotUrl;
    }
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppLink({
  children = "Shop Now",
  className = "btn-primary",
  message,
}: {
  children?: React.ReactNode;
  className?: string;
  message?: string;
}) {
  return (
    <a href={getWhatsAppHref(message)} target="_blank" rel="noopener noreferrer" className={className}>
      <MessageCircle aria-hidden="true" className="w-4 h-4" />
      {children}
    </a>
  );
}
