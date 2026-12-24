import { Testimonial } from "@/types";
import { Quote } from "lucide-react";

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="p-8 bg-brand-50 border border-brand-200">
      <Quote size={24} className="text-brand mb-4" />
      <p className="text-black-800 text-base leading-relaxed mb-6">
        &ldquo;{testimonial.testimonial}&rdquo;
      </p>
      <div>
        <p className="font-semibold text-black">{testimonial.name}</p>
        <p className="text-sm text-black-500">
          {testimonial.role}, {testimonial.company}
        </p>
      </div>
    </div>
  );
}
