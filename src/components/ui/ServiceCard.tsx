import { Service } from "@/types";
import { Palette, PenTool, Globe, Play } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  Palette: <Palette size={28} strokeWidth={1.5} />,
  PenTool: <PenTool size={28} strokeWidth={1.5} />,
  Globe: <Globe size={28} strokeWidth={1.5} />,
  Play: <Play size={28} strokeWidth={1.5} />,
};

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  return (
    <div className="group p-8 bg-brand-100 border border-black-200 hover:border-brand/30 transition-all duration-300">
      <div className="w-14 h-14 flex items-center justify-center bg-brand-muted text-black mb-6 group-hover:bg-brand group-hover:text-black transition-colors duration-300">
        {iconMap[service.icon]}
      </div>
      <h3 className="text-xl font-bold text-black mb-3">{service.title}</h3>
      <p className="text-black-600 text-sm leading-relaxed mb-6">{service.description}</p>
      <ul className="space-y-2 mb-8">
        {service.features.map((feature) => (
          <li key={feature} className="text-sm text-black-500 flex items-start gap-2">
            <span className="w-1 h-1 bg-brand rounded-full mt-2 shrink-0" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-sm font-medium text-black hover:text-brand transition-colors"
      >
        Learn more <ArrowRight size={16} />
      </Link>
    </div>
  );
}
