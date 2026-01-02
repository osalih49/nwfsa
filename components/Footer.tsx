import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#101820] text-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Column 1: Logo + Tagline */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Image
                src="/nwfsalogo.png"
                alt="NWFSA Logo"
                width={48}
                height={48}
              />
              <div className="font-bold uppercase tracking-wide">NWFSA</div>
            </div>
            <p className="text-sm text-zinc-300 max-w-sm">
              Train Like a Champion. Play Like One.
            </p>
          </div>

          {/* Column 2: Links */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#FFB612]">
              Links
            </h3>
            <div className="flex flex-col gap-2 text-sm text-zinc-200">
              <Link className="hover:text-[#FFB612] transition" href="/">
                Home
              </Link>
              <Link className="hover:text-[#FFB612] transition" href="/programs">
                Programs
              </Link>
              <Link className="hover:text-[#FFB612] transition" href="/pricing">
                Pricing
              </Link>
              <Link
                className="hover:text-[#FFB612] transition"
                href="/mentorship"
              >
                Mentorship
              </Link>
              <Link className="hover:text-[#FFB612] transition" href="/coaches">
                Coaches
              </Link>
              <Link className="hover:text-[#FFB612] transition" href="/faq">
                FAQs
              </Link>
              <Link className="hover:text-[#FFB612] transition" href="/contact">
                Contact
              </Link>
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#FFB612]">
              Contact
            </h3>
            <div className="text-sm text-zinc-200 flex flex-col gap-2">
              <a
                className="hover:text-[#FFB612] transition"
                href="mailto:info@NWFSA.com"
              >
                info@NWFSA.com
              </a>

              <div className="flex items-center gap-4 pt-2 text-zinc-300">
                <a className="hover:text-[#FFB612] transition" href="#">
                  Facebook
                </a>
                <a className="hover:text-[#FFB612] transition" href="#">
                  Instagram
                </a>
                <a className="hover:text-[#FFB612] transition" href="#">
                  TikTok
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-zinc-400">
          © 2025 Northwest Florida Soccer Academy LLC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
