"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

const quickLinks = [
  { label: "Services", href: "/#services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];
const socialLinks = ["Instagram", "Twitter", "Behance", "LinkedIn"];

export default function Footer() {
  return (
    <footer className="relative bg-ink-black pt-14 pb-12 overflow-hidden border-t border-warm-white/10 md:pt-16">

      <div className="relative z-10 max-w-[92%] mx-auto">
        {/* Headline removed as it's redundant with ContactSection */}

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">

          {/* Studio Info */}
          <div className="md:col-span-2">
            <Link href="/" className="block mb-6 w-48">
              <Image src="/logo/third-time-logo-full.png" alt="Third Time Tech and Media" width={620} height={230} className="h-10 w-auto object-contain" />
            </Link>
            <p className="font-body text-warm-paper/60 text-sm max-w-sm">
              Technology, media and creative thinking brought together to build meaningful digital experiences and innovative solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-warm-paper/40 mb-6">Explore</h4>
            <ul className="flex flex-col gap-3">
              {quickLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="font-body text-warm-white hover:text-cmyk-cyan transition-colors uppercase text-sm tracking-wider">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="font-body text-xs font-bold tracking-[0.2em] uppercase text-warm-paper/40 mb-6">Connect</h4>
            <ul className="flex flex-col gap-3">
              {socialLinks.map(link => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-body text-warm-white hover:text-cmyk-magenta transition-colors uppercase text-sm tracking-wider"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="mt-24 flex flex-col md:flex-row items-center justify-between pt-8 border-t border-warm-white/10">
          <p className="font-body text-xs text-warm-paper/40 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} THIRD TIME TECH AND MEDIA PVT LTD. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <span className="font-body text-[0.65rem] font-bold tracking-[0.3em] text-warm-paper/80 uppercase">TECHNOLOGY · MEDIA · INNOVATION</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
