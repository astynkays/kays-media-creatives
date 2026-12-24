"use client";

import { useState } from "react";
import { FAQItem as FAQItemType } from "@/types";
import { Plus, Minus } from "lucide-react";

interface FAQItemProps {
  item: FAQItemType;
}

export default function FAQItem({ item }: FAQItemProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-black-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-4 py-6 text-left"
        aria-expanded={open}
      >
        <span className="text-base md:text-lg font-medium text-black">{item.question}</span>
        <span className="mt-1 shrink-0 text-black-500">
          {open ? <Minus size={18} /> : <Plus size={18} />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-out-expo ${
          open ? "max-h-96 pb-6" : "max-h-0"
        }`}
      >
        <p className="text-black-600 leading-relaxed">{item.answer}</p>
      </div>
    </div>
  );
}
