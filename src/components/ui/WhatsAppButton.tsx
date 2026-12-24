import { siteConfig } from "@/content/site-config";
import { MessageCircle } from "lucide-react";

interface WhatsAppButtonProps {
  message?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function WhatsAppButton({
  message = "Hi Kays Media, I'm interested in starting a project.",
  className,
  children,
}: WhatsAppButtonProps) {
  const clean = siteConfig.whatsappNumber.replace(/\D/g, "");
  const href = `https://wa.me/${clean}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 text-sm font-medium text-black-600 hover:text-brand transition-colors ${className || ""}`}
    >
      {children || (
        <>
          <MessageCircle size={16} />
          Chat on WhatsApp
        </>
      )}
    </a>
  );
}
