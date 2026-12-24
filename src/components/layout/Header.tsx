"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { mainNavigation, mobileNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock scroll when menu open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[#F8F3ED] border-b border-black/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Desktop Header */}
        <div className="hidden lg:flex items-center justify-between h-[84px]">
          <nav className="flex items-center gap-10">
            {mainNavigation.slice(0, 2).map((item) => (
              <Link key={item.href} href={item.href} className="text-[13px] font-medium tracking-[0.14em] uppercase hover:opacity-60 transition-opacity">
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <Image src="/brand/kays-media-logo.png" alt="Kays Media Creatives" width={900} height={300} priority className="w-[260px] h-auto" />
          </Link>

          <nav className="flex items-center gap-10">
            {mainNavigation.slice(2).map((item) => (
              <Link key={item.href} href={item.href} className="text-[13px] font-medium tracking-[0.14em] uppercase hover:opacity-60 transition-opacity">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Mobile Header */}
        <div className="flex lg:hidden items-center justify-between h-[64px]">
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <Image src="/brand/kays-media-logo.png" alt="Kays Media Creatives" width={140} height={40} priority className="w-[140px] h-auto" />
          </Link>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="w-10 h-10 flex items-center justify-center -mr-2" aria-label="Toggle menu">
            {mobileOpen? <X size={26} strokeWidth={1.5} /> : <Menu size={26} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={`lg:hidden fixed inset-0 top-[64px] z-40 transition-all duration-300 ${mobileOpen? 'visible' : 'invisible'}`}>
        {/* Overlay */}
        <div onClick={() => setMobileOpen(false)} className={`absolute inset-0 bg-black/10 backdrop-blur-sm transition-opacity duration-300 ${mobileOpen? 'opacity-100' : 'opacity-0'}`} />

        {/* Panel */}
        <div className={`relative bg-[#FAF8F6] h-[calc(100vh-64px)] overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${mobileOpen? 'translate-x-0' : 'translate-x-full'}`}>
          <nav className="px-6 py-8">
            {mobileNavigation.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="group flex items-center justify-between py-5 border-b border-black/10"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span className="text-[28px] font-light tracking-tight group-hover:pl-2 transition-all duration-300">
                  {item.label}
                </span>
                <span className="text-black/40 group-hover:text-black transition-colors">→</span>
              </Link>
            ))}

            <div className="pt-10 pb-6">
              <a
                href={getWhatsAppLink(siteConfig.whatsappNumber, "Hi Kays Media, I'm interested in starting a project.")}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-full h-[52px] bg-brand text-black rounded-full text-sm font-medium tracking-wide hover:bg-black hover:text-white transition-colors"
              >
                Chat on WhatsApp
              </a>
              <p className="text-center text-xs text-black/40 mt-6">Available for new projects</p>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}

function getWhatsAppLink(number: string, message?: string): string {
  const clean = number.replace(/\D/g, "");
  const text = message? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${clean}${text}`;
}