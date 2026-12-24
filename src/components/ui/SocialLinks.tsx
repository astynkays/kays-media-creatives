import { siteConfig } from "@/content/site-config";
import { Instagram, Facebook, Linkedin } from "lucide-react";

// TikTok icon not in lucide, using a simple SVG
function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
    </svg>
  );
}

export default function SocialLinks() {
  const { social } = siteConfig;

  const links = [
    { url: social.instagram, icon: <Instagram size={18} />, label: "Instagram" },
    { url: social.facebook, icon: <Facebook size={18} />, label: "Facebook" },
    { url: social.tiktok, icon: <TikTokIcon size={18} />, label: "TikTok" },
    { url: social.linkedin, icon: <Linkedin size={18} />, label: "LinkedIn" },
  ].filter((l) => l.url && l.url.length > 0);

  if (links.length === 0) return null;

  return (
    <div className="flex items-center gap-4">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          className="text-brand hover:text-brand-100 transition-colors"
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
