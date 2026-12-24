"use client";

import { useState } from "react";
import { sendContactEmail, ContactFormData } from "@/lib/email";
import Button from "@/components/ui/Button";

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; // FIX
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(form);
    const data: ContactFormData = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: (formData.get("phone") as string) || undefined,
      whatsapp: (formData.get("whatsapp") as string) || undefined,
      company: (formData.get("company") as string) || undefined,
      service: formData.get("service") as string,
      budget: (formData.get("budget") as string) || undefined,
      description: formData.get("description") as string,
      deadline: (formData.get("deadline") as string) || undefined,
      additional: (formData.get("additional") as string) || undefined,
      honeypot: (formData.get("honeypot") as string) || undefined,
    };

    const result = await sendContactEmail(data);
    if (result.success) {
      setStatus("success");
      form.reset(); // FIX
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong.");
    }
  }

  if (status === "success") {
    return (
      <div className="p-8 bg-brand-50 border border-brand text-center">
        <h3 className="text-xl font-bold text-black mb-2">Message Sent</h3>
        <p className="text-black-700">
          Thank you for reaching out. We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid space-y-2 bg-white border-radius-lg p-6 md:p-8 shadow-md">
      <input type="text" name="honeypot" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-black mb-2">Full Name *</label>
          <input type="text" id="name" name="name" required className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-black mb-2">Email Address *</label>
          <input type="email" id="email" name="email" required className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-black mb-2">Phone Number</label>
          <input type="tel" id="phone" name="phone" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
        <div>
          <label htmlFor="whatsapp" className="block text-sm font-medium text-black mb-2">WhatsApp Number</label>
          <input type="tel" id="whatsapp" name="whatsapp" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-black mb-2">Company / Brand</label>
          <input type="text" id="company" name="company" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
        <div>
          <label htmlFor="service" className="block text-sm font-medium text-black mb-2">Service Required *</label>
          <select id="service" name="service" required className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black">
            <option value="">Select a service</option>
            <option value="brand-identity">Brand Identity</option>
            <option value="graphic-design">Graphic Design</option>
            <option value="web-design">Web Design & Development</option>
            <option value="motion-graphics">Motion Graphics</option>
            <option value="other">Other / Not Sure</option>
          </select>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="budget" className="block text-sm font-medium text-black mb-2">Budget Range</label>
          <select id="budget" name="budget" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black">
            <option value="">Select budget</option>
            <option value="under-2500">Under R2,500</option>
            <option value="2500-5000">R2,500 - 5,000</option>
            <option value="5000-10000">R5,000 - 10,000</option>
            <option value="10000+">R10,000+</option>
            <option value="not-sure">Not sure yet</option>
          </select>
        </div>
        <div>
          <label htmlFor="deadline" className="block text-sm font-medium text-black mb-2">Project Deadline</label>
          <input type="date" id="deadline" name="deadline" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black" />
        </div>
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-black mb-2">Project Description *</label>
        <textarea id="description" name="description" rows={5} required placeholder="Tell us about your project, goals, and what you need..." className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black resize-none" />
      </div>

      <div>
        <label htmlFor="additional" className="block text-sm font-medium text-black mb-2">Additional Information</label>
        <textarea id="additional" name="additional" rows={3} placeholder="Anything else we should know?" className="w-full px-4 py-3 border border-black-400 focus:border-brand focus:outline-none bg-white text-black resize-none" />
      </div>

      {status === "error" && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 text-sm">{errorMsg}</div>
      )}

      <Button type="submit" size="lg" disabled={status === "loading"}>
        {status === "loading" ? "Sending..." : "Send Inquiry"}
      </Button>
    </form>
  );
}