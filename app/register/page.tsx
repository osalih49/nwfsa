"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [done, setDone] = useState(false);

  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Register for NWFSA
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-200">
            Registration opens in December for January 2026 sessions. Create
            your account to access your player portal—then book sessions that
            fit your schedule.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/programs"
              className="inline-flex rounded-2xl border border-white/25 px-8 py-4 font-bold uppercase text-white hover:border-[#FFB612] hover:text-[#FFB612] transition"
            >
              View Programs
            </Link>
            <Link
              href="/pricing"
              className="inline-flex rounded-2xl border border-white/25 px-8 py-4 font-bold uppercase text-white hover:border-[#FFB612] hover:text-[#FFB612] transition"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* REGISTER FORM (UI ONLY) */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Create Your Account
          </h2>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-700">
            This is a placeholder registration form. Next step is wiring this to
            real authentication + Stripe for secure payments (Stripe handles card
            details — not us).
          </p>

          <form
            className="mt-10 grid gap-6 max-w-4xl"
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Parent/Guardian Name" name="parentName" />
              <Field label="Phone Number" name="phone" />
              <Field label="Email Address" name="email" type="email" />
              <Field label="Password (coming soon)" name="password" type="password" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Player Name" name="playerName" />
              <Field label="Player Age" name="playerAge" />
              <Field label="Primary Position (optional)" name="position" />
              <Field label="City (optional)" name="city" />
            </div>

            <label className="grid gap-2">
              <span className="text-sm font-bold uppercase tracking-wide">
                Player Goals (optional)
              </span>
              <textarea className="min-h-[140px] rounded-2xl border border-black/10 bg-[#F5F5F5] p-4 focus:outline-none focus:border-[#FFB612] transition" />
            </label>

            <button
              type="submit"
              className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Register (Coming Soon)
            </button>

            {done ? (
              <p className="rounded-2xl border border-black/10 bg-[#F5F5F5] p-4 text-zinc-700">
                ✅ Thanks! Registration is coming soon. (This is a placeholder.)
              </p>
            ) : null}
          </form>

          <div className="mt-10 rounded-2xl bg-[#101820] p-6 text-white">
            <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
              What happens after registration?
            </h3>
            <ul className="mt-4 space-y-2 text-zinc-200">
              <li>• You’ll access your player portal to book sessions.</li>
              <li>• You’ll add payment securely (handled by Stripe).</li>
              <li>• You won’t be charged until 24 hours before your session.</li>
              <li>• You can cancel/reschedule up to 24 hours before with no charge.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#FFB612] text-[#101820]">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Training begins January 2026. Registration opens December.
          </h2>
          <p className="mt-6 text-lg leading-8">
            Start exploring programs and pricing now so you’re ready when portal
            access goes live.
          </p>

          <div className="mt-10 flex justify-center gap-4 flex-wrap">
            <Link
              href="/programs"
              className="rounded-2xl bg-[#101820] px-10 py-4 font-bold uppercase text-white hover:bg-black transition"
            >
              Programs
            </Link>
            <Link
              href="/pricing"
              className="rounded-2xl border border-[#101820] px-10 py-4 font-bold uppercase hover:bg-black/5 transition"
            >
              Pricing
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Field({
  label,
  name,
  type = "text",
}: {
  label: string;
  name: string;
  type?: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold uppercase tracking-wide">{label}</span>
      <input
        name={name}
        type={type}
        className="h-14 rounded-2xl border border-black/10 bg-[#F5F5F5] px-4 focus:outline-none focus:border-[#FFB612] transition"
      />
    </label>
  );
}
