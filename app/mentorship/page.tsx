"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function MentorshipPage() {
  const [sent, setSent] = useState(false);

  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Lead. Inspire. Make a Difference.
              </h1>

              <p className="mt-6 text-lg leading-8 text-zinc-200">
                The NWFSA Mentorship Program gives every player the opportunity
                to stay connected to the game they love while shaping the next
                generation of athletes.
              </p>

              <p className="mt-4 text-lg leading-8 text-zinc-200">
                Whether you want to earn community service hours, cash, or both,
                this program is built to help you grow as a leader—on and off
                the field.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  href="#apply"
                  className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
                >
                  Apply to Become a Mentor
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
                src="/mentorship.jpg"
                alt="NWFSA Mentorship"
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

      {/* WHY WE CREATED */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            From Player to Leader.
          </h2>

          <div className="mt-8 max-w-4xl space-y-6 text-lg leading-8 text-zinc-700">
            <p>
              Many players “age out” of recreational soccer but still want to
              stay involved. The NWFSA Mentorship Program bridges that gap by
              turning passionate players into role models.
            </p>

            <p className="font-semibold text-[#101820]">Our goal is to:</p>
            <ul className="space-y-3">
              <li>• Give older players a purposeful way to stay connected to the game.</li>
              <li>• Build leadership, confidence, and responsibility through coaching experience.</li>
              <li>• Help players develop skills they can use as future certified coaches.</li>
            </ul>

            <p>
              When you join the program, you don’t just help younger athletes—
              you represent the values of NWFSA: trust, growth, and community.
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            The Path to Becoming a Mentor.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            <Step n="1" title="Apply Online" body="Complete the mentorship application below with honest, thoughtful responses." />
            <Step n="2" title="Interview & Selection" body="Our coaching staff reviews submissions and interviews top candidates." />
            <Step n="3" title="Training & Orientation" body="Selected mentors receive guidance on safety, communication, and effective coaching." />
            <Step n="4" title="Start Mentoring" body="Mentors assist in youth sessions and gradually take more active roles." />
            <Step n="5" title="Earn Rewards" body="Mentors may choose community service credit, hourly pay, or a combination of both." />
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Why Join the NWFSA Mentorship Program?
          </h2>

          <ul className="mt-8 grid gap-4 md:grid-cols-2 text-zinc-200 text-lg leading-8">
            <li>• Gain real coaching experience in a professional academy setting.</li>
            <li>• Build leadership and communication skills that go beyond sports.</li>
            <li>• Make a lasting impact on youth players and the community.</li>
            <li>• Receive a clear roadmap to become a certified coach in the future.</li>
            <li>• Flexible scheduling to fit around school or club commitments.</li>
          </ul>

          <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-lg font-semibold">
              “The best players are those who give back — and the best coaches
              are those who once gave their time.”
            </p>
          </div>

          <div className="mt-10">
            <Link
              href="#apply"
              className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Apply to Become a Mentor
            </Link>
          </div>
        </div>
      </section>

      {/* APPLICATION FORM (UI ONLY) */}
      <section id="apply" className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Apply Now to Join the Mentorship Program
          </h2>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-700">
            Please complete all sections carefully. We’re looking for thoughtful,
            motivated players who genuinely want to make a difference.
          </p>

          <form
            className="mt-10 grid gap-6 max-w-5xl"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-6 md:grid-cols-2">
              <InputLight label="Parent Name" name="parentName" />
              <InputLight label="Player Name" name="playerName" />
              <InputLight label="Player Age" name="playerAge" />
              <InputLight label="Phone Number" name="phone" />
              <InputLight label="Email Address" name="email" type="email" />
              <InputLight label="Current School or Club Team" name="team" className="md:col-span-2" />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <SelectLight
                label="Preferred Coaching Position"
                name="position"
                options={["Forward", "Midfield", "Defense", "Goalkeeper", "All Positions"]}
              />
              <SelectLight
                label="Preferred Age Group to Work With"
                name="ageGroup"
                options={["6-8", "9-11", "12-14", "15-18"]}
              />
            </div>

            <TextAreaLight label="Availability (days/times you’re typically available)" name="availability" />

            <TextAreaLight label="Why do you want to be a mentor?" name="q1" />
            <TextAreaLight label="Describe what motivates you to help younger players." name="q2" />
            <TextAreaLight label="If you were leading your first session, what would you focus on?" name="q3" />
            <TextAreaLight label="Tell us what drills/games/lessons you’d use to make it fun and effective." name="q4" />
            <TextAreaLight label="What are your long-term goals in soccer or coaching?" name="q5" />
            <TextAreaLight label="What do you think makes a great coach or role model?" name="q6" />

            <button
              type="submit"
              className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Submit Application
            </button>

            {sent ? (
              <p className="rounded-2xl border border-black/10 bg-[#F5F5F5] p-4 text-zinc-700">
                ✅ Thank you for applying. (This is a placeholder form for now.)
              </p>
            ) : (
              <p className="text-sm text-zinc-500">
                Confirmation Message (after submission): “Thank you for applying
                to the NWFSA Mentorship Program. Our team will review your
                responses and contact you soon with next steps.”
              </p>
            )}
          </form>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Your Journey Starts Here.
          </h2>

          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-zinc-200">
            Becoming a mentor at Northwest Florida Soccer Academy isn’t just
            about giving back — it’s about stepping forward. Leadership, growth,
            and continuing your love for the game through the eyes of the next
            generation.
          </p>

          <div className="mt-10">
            <Link
              href="#apply"
              className="inline-flex rounded-2xl bg-[#FFB612] px-10 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Apply to Become a Mentor
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function Step({ n, title, body }: { n: string; title: string; body: string }) {
  return (
    <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
      <p className="text-sm font-bold text-zinc-500">Step {n}</p>
      <h3 className="mt-2 text-lg font-extrabold uppercase tracking-wide text-[#101820]">
        {title}
      </h3>
      <p className="mt-3 text-zinc-700 leading-7">{body}</p>
    </div>
  );
}

function InputLight({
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
      <span className="text-sm font-bold uppercase tracking-wide">{label}</span>
      <input
        name={name}
        type={type}
        className="h-14 rounded-2xl border border-black/10 bg-[#F5F5F5] px-4 focus:outline-none focus:border-[#FFB612] transition"
      />
    </label>
  );
}

function SelectLight({
  label,
  name,
  options,
}: {
  label: string;
  name: string;
  options: string[];
}) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold uppercase tracking-wide">{label}</span>
      <select
        name={name}
        className="h-14 rounded-2xl border border-black/10 bg-[#F5F5F5] px-4 focus:outline-none focus:border-[#FFB612] transition"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextAreaLight({ label, name }: { label: string; name: string }) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-bold uppercase tracking-wide">{label}</span>
      <textarea
        name={name}
        className="min-h-[140px] rounded-2xl border border-black/10 bg-[#F5F5F5] p-4 focus:outline-none focus:border-[#FFB612] transition"
      />
    </label>
  );
}
