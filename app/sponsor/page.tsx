"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function SponsorPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Support the Next Generation of Champions.
              </h1>

              <p className="mt-6 text-lg leading-8 text-zinc-200">
                Join us in building something bigger than the game. When you
                become a sponsor of Northwest Florida Soccer Academy, you’re
                investing in youth development, teamwork, confidence, and
                community pride.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#inquiry"
                  className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
                >
                  Become a Sponsor
                </Link>

                <Link
                  href="/register"
                  className="inline-flex rounded-2xl border border-white/25 px-8 py-4 font-bold uppercase text-white hover:border-[#FFB612] hover:text-[#FFB612] transition"
                >
                  Register
                </Link>
              </div>
            </div>

            <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm">
              <Image
                src="/sponsor-hero.jpg"
                alt="Sponsor hero"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-black/10" />
            </div>
          </div>
        </div>
      </section>

      {/* WHY PARTNER */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Why Partner With NWFSA
          </h2>

          <div className="mt-8 max-w-4xl space-y-6 text-lg leading-8 text-zinc-700">
            <p>
              At Northwest Florida Soccer Academy, we believe that success
              begins with opportunity. By sponsoring our academy, your business
              helps provide that opportunity to young athletes across Northwest
              Florida — ensuring they have access to high-quality training,
              equipment, and mentorship.
            </p>

            <p className="font-semibold text-[#101820]">
              Your sponsorship directly supports:
            </p>

            <ul className="space-y-3">
              <li>
                • Youth development programs that build skills, leadership, and
                confidence.
              </li>
              <li>• Financial assistance for families who need help covering training costs.</li>
              <li>• Community events and tournaments that bring players and families together.</li>
            </ul>

            <p>
              When you partner with NWFSA, you’re not just advertising — you’re
              making an impact on the lives of local players and strengthening
              our community through sport.
            </p>
          </div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Ways Your Business Can Get Involved
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card
              title="Jersey Sponsorship"
              body="Your company logo featured on the front or sleeve of our official training jerseys. Exposure across local matches, tournaments, and social media."
              note="Seeking a sponsor for 100 jerseys across youth sizes (U9–U19)."
            />
            <Card
              title="Field & Equipment Sponsorships"
              body="Sponsor new goals, training cones, or portable benches. Includes signage at practices and community events."
            />
            <Card
              title="Camp & Clinic Sponsorships"
              body="Support one of our seasonal training events. Includes logo placement on camp materials, flyers, and social posts."
            />
            <Card
              title="Community Partner Sponsorships"
              body="Local businesses that want ongoing visibility throughout the year. Includes website logo placement and recognition during events."
            />
          </div>

          <div className="mt-10">
            <Link
              href="#inquiry"
              className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Submit Sponsorship Inquiry
            </Link>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Your Support Deserves to Be Seen.
          </h2>

          <div className="mt-8 max-w-4xl space-y-4 text-lg leading-8 text-zinc-700">
            <p>As a valued sponsor, your business will receive:</p>
            <ul className="space-y-3">
              <li>• Logo placement on our official website and marketing materials.</li>
              <li>• Social media mentions highlighting your partnership.</li>
              <li>• Visibility on jerseys, banners, and field signage (depending on package).</li>
              <li>• Opportunities to connect with local families, schools, and athletes.</li>
            </ul>
            <p>
              Every sponsorship package can be customized to match your marketing
              goals and community involvement level.
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="#inquiry"
              className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Become a Sponsor
            </Link>
          </div>
        </div>
      </section>

      {/* FORM (UI ONLY) */}
      <section id="inquiry" className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Interested in Becoming a Sponsor? Let’s Get Started.
          </h2>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-200">
            Please fill out the form below and a member of our team will reach
            out to discuss sponsorship options.
          </p>

          <form
            className="mt-10 grid gap-6 max-w-4xl"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <InputDark label="Business Name" name="businessName" />
              <InputDark label="Main Contact Name" name="contactName" />
              <InputDark label="Phone Number" name="phone" />
              <InputDark label="Email Address" name="email" type="email" />
              <InputDark
                label="Business Address"
                name="address"
                className="md:col-span-2"
              />
            </div>

            <TextAreaDark
              label="Message / Additional Details (optional)"
              name="message"
            />

            <button
              type="submit"
              className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Submit Sponsorship Inquiry
            </button>

            {sent ? (
              <p className="rounded-2xl border border-white/15 bg-white/5 p-4 text-zinc-200">
                ✅ Thanks! Sponsorship inquiries are coming soon. (This form is a
                placeholder for now.)
              </p>
            ) : (
              <p className="text-sm text-zinc-300">
                (We’ll wire this to email/database later.)
              </p>
            )}
          </form>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Together, We Build Champions.
          </h2>

          <p className="mt-6 text-lg leading-8 text-zinc-700">
            Your partnership helps create a lasting impact — not just on the
            field, but in the community. From jerseys to events, your support
            makes it possible for us to provide affordable, high-quality
            training to athletes of all ages.
          </p>

          <div className="mt-10">
            <Link
              href="#inquiry"
              className="inline-flex rounded-2xl bg-[#FFB612] px-10 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Become a Sponsor
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Card({
  title,
  body,
  note,
}: {
  title: string;
  body: string;
  note?: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
      <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#101820]">
        {title}
      </h3>
      <p className="mt-3 text-zinc-700 leading-7">{body}</p>
      {note ? (
        <p className="mt-4 text-sm font-semibold text-[#101820]">{note}</p>
      ) : null}
    </div>
  );
}

function InputDark({
  label,
  name,
  type = "text",
  className = "",
}: {
  label: string;
  name: string;
  type?: string;
  className?: string;
}) {
  return (
    <label className={`grid gap-2 ${className}`}>
      <span className="text-sm font-bold uppercase tracking-wide text-zinc-200">
        {label}
      </span>
      <input
        name={name}
        type={type}
        className="h-12 rounded-2xl bg-white/5 border border-white/15 px-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#FFB612] transition"
        placeholder={label}
      />
    </label>
  );
}

function TextAreaDark({ label, name }: { label: string; name: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold uppercase tracking-wide text-zinc-200">
        {label}
      </span>
      <textarea
        name={name}
        className="min-h-[140px] rounded-2xl bg-white/5 border border-white/15 p-4 text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#FFB612] transition"
        placeholder={label}
      />
    </label>
  );
}
