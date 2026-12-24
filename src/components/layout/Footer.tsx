import Link from "next/link";
import { footerNavigation } from "@/content/navigation";
import { siteConfig } from "@/content/site-config";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="text-white/60 text-[14px] leading-[1.7] max-w-xs">
              Kays Media Creatives is a professional creative agency helping brands build stronger identities and digital experiences.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white/40 text-[11px] font-semibold uppercase tracking-[0.2em] mb-6">Services</h4>
            <ul className="space-y-3.5">
              {footerNavigation.services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/70 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white/40 text-[11px] font-semibold uppercase tracking-[0.2em] mb-6">Company</h4>
            <ul className="space-y-3.5">
              {footerNavigation.company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/70 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white/40 text-[11px] font-semibold uppercase tracking-[0.2em] mb-6">Support</h4>
            <ul className="space-y-3.5">
              {footerNavigation.support.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-white/70 hover:text-white text-sm transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} {siteConfig.siteName}. All rights reserved.
          </p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}