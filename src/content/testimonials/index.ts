import { Testimonial } from "@/types";

export const testimonials: Testimonial[] = [
  // I will add real testimonials here when available.
  // Set visible: true to display on the website.
  // {
  //   name: "Client Name",
  //   role: "CEO",
  //   company: "Company Name",
  //   testimonial: "...",
  //   visible: false,
  // },
];

export function getVisibleTestimonials(): Testimonial[] {
  return testimonials.filter((t) => t.visible);
}
