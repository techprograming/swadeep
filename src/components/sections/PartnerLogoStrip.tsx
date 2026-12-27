"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PARTNERS } from "@/lib/constants";
import type { PartnerItem } from "@/components/sections/Partners";

const PARTNER_LOGOS: PartnerItem[] = [...PARTNERS];

export default function PartnerLogoStrip() {
  return (
    <section
      aria-label="Our CSR and Institutional Partners"
      className="bg-white py-8 sm:py-10 border-b border-neutral-200/80 overflow-hidden"
    >
      <div className="container-wide max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center sm:justify-between gap-6 sm:gap-8">
          {PARTNER_LOGOS.map((partner) => (
            <Link
              key={partner.id}
              href="#partners"
              title={partner.name}
              className="group flex items-center gap-2.5 opacity-75 hover:opacity-100 grayscale hover:grayscale-0 transition-all duration-300"
            >
              {partner.logo && (
                <div className="relative w-24 h-10 sm:w-28 sm:h-11 shrink-0">
                  <Image
                    src={partner.logo}
                    alt={partner.shortName || partner.name}
                    fill
                    sizes="120px"
                    className="object-contain"
                  />
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
