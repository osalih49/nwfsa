"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "Programs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/mentorship", label: "Mentorship" },
  { href: "/coaches", label: "Coaches" },
  { href: "/faq", label: "FAQs" },
  { href: "/about", label: "About" },
  { href: "/sponsor", label: "Sponsor" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-[#101820]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* LEFT: Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/nwfsalogo.png"
            alt="Northwest Florida Soccer Academy Logo"
            width={42}
            height={42}
            priority
          />
          <span className="text-white font-bold uppercase tracking-wide">
            NWFSA
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase text-white">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`transition hover:text-[#FFB612] ${
                  active ? "text-[#FFB612]" : "text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT: CTA + MOBILE BUTTON */}
        <div className="flex items-center gap-3">
          <Link
            href="/register"
            className="rounded-xl bg-[#FFB612] px-5 py-2 text-sm font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
          >
            Register
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-white hover:border-[#FFB612] hover:text-[#FFB612] transition"
            aria-label="Toggle menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {open ? (
        <div className="md:hidden border-t border-white/10 bg-[#101820]">
          <nav className="mx-auto max-w-7xl px-6 py-4 grid gap-2">
            {navLinks.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold uppercase transition ${
                    active
                      ? "bg-white/10 text-[#FFB612]"
                      : "text-white hover:bg-white/5 hover:text-[#FFB612]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
