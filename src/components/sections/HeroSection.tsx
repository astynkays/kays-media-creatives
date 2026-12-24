"use client";

import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";

export default function HeroSection() {
  return (
    <section className="relative bg-cream overflow-hidden">
      <Container className="relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center py-10 sm:py-14 md:py-20 lg:py-0 lg:min-h-[85vh]">
          <div className="max-w-xl">
            <h1 className="text-[34px] leading-[0.95] sm:text-[44px] lg:text-6xl xl:text-7xl font-bold text-black tracking-tight">
              We build brands
              <br />
              people remember.
            </h1>
            <p className="mt-4 md:mt-6 text-[15px] sm:text-[17px] lg:text-lg text-black-600 leading-[1.6] md:leading-relaxed max-w-md">
              Kays Media Creatives is a professional creative agency helping
              businesses establish visual identities, design exceptional
              marketing materials, and build digital experiences that convert.
            </p>
            <div className="mt-7 md:mt-10 flex flex-wrap items-center gap-3">
              <Button href="/contact" size="lg" className="text-[14px] sm:text-base px-6 py-3">
                Start a Project
              </Button>
              <Button href="/work" variant="outline" size="lg" className="text-[14px] sm:text-base px-6 py-3">
                View Our Work
              </Button>
            </div>
          </div>
          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/3] bg-black-100">
              <Image
                src="/images/hero/hero-image.jpg"
                alt="Kays Media Hero Image"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}