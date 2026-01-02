import Image from "next/image";


export default function Home() {
  return (
    <>
 

     <main className="relative h-[100svh] w-full overflow-hidden flex items-center justify-center bg-[#101820]">
  {/* Subtle background glow + vignette (matches the nicer look) */}
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,182,18,0.10)_0%,rgba(16,24,32,0.85)_45%,rgba(0,0,0,0.95)_100%)]" />
  <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />

  <div className="relative z-10 flex flex-col items-center gap-6 text-center px-6">
    {/* Logo */}
    <div className="rounded-2xl bg-black/40 p-3 backdrop-blur-sm shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_12px_40px_rgba(0,0,0,0.45)]">
      <Image
        src="/nwfsalogo.png"
        alt="Northwest Florida Soccer Academy Logo"
        width={100}
        height={100}
        priority
      />
    </div>

    {/* Headline */}
    <h1
      className="text-4xl sm:text-5xl md:text-6xl font-extrabold uppercase tracking-wide text-[#FFB612]"
      style={{ textShadow: "0 10px 35px rgba(0,0,0,0.65)" }}
    >
      Train Like a Champion.
      <br />
      Play Like One.
    </h1>

    {/* CTA */}
    <button className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition shadow-[0_12px_30px_rgba(0,0,0,0.35)]">
      Register Now
    </button>

    <p className="mt-2 text-sm sm:text-base text-zinc-300">
      Classes begin January 2026 • Registration opens December
    </p>
  </div>
</main>


      {/* WHY WE STARTED */}
      <section className="w-full bg-white text-[#101820]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
            Why We Started
          </h2>

          <div className="mt-8 max-w-3xl space-y-6 text-base sm:text-lg leading-8 text-zinc-800">
            <p>
              We started Northwest Florida Soccer Academy because we wanted a
              place where players could come, feel comfortable, and improve —
              without the pressure of being lost in a team of twenty.
            </p>

            <p>
              Our goal is to give every athlete the attention and confidence
              they need to grow. Here, players develop skills, find community,
              and become part of something that’s truly growing.
            </p>

            <p>
              This isn’t just about soccer — it’s about belonging, growth, and
              opportunity for everyone.
            </p>
          </div>

          <div className="mt-10 max-w-3xl rounded-2xl border border-black/10 bg-[#F5F5F5] p-6 shadow-sm">
            <p className="text-lg sm:text-xl font-semibold leading-8">
              “This academy is built on trust, development, and opportunity —
              not just for today’s players, but for tomorrow’s leaders.”
            </p>
          </div>
        </div>
      </section>

      {/* WHAT WE OFFER */}
      <section className="w-full bg-[#101820] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
              What We Offer
            </h2>

            <p className="max-w-xl text-zinc-300 text-base sm:text-lg leading-7">
              Focused training programs built to develop confidence, skill, and
              real progress — for every level.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Individual Training
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                One-on-one coaching focused on skill development, confidence,
                and performance improvement. Each session is tailored to your
                goals.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Small Group Training
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                Train with teammates or friends in focused sessions that promote
                collaboration, repetition, and quick progress.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Camps &amp; Clinics
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                Seasonal events that build technique, endurance, and teamwork
                through fun, structured environments.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Position Development
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                Train specifically for your position — whether you’re defending,
                creating plays, or finishing at the net.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Strength &amp; Conditioning
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                Improve speed, agility, and endurance to become stronger,
                faster, and ready for competition.
              </p>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide text-[#FFB612]">
                Mentorship Program
              </h3>
              <p className="mt-3 text-zinc-200 leading-7">
                Earn community service hours or cash while teaching younger
                players the game you love. Develop leadership and give back.
              </p>
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <button className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition">
              Explore All Programs
            </button>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="w-full bg-[#F5F5F5] text-[#101820]">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
            Who We Serve
          </h2>

          <p className="mt-6 max-w-3xl text-zinc-700 text-base sm:text-lg leading-8">
            NWFSA welcomes players and leaders of all levels — from first-time
            athletes to competitive players and aspiring coaches.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide">
                Youth Players
              </h3>
              <p className="mt-3 text-zinc-700 leading-7">
                Build confidence, master fundamentals, and fall in love with the
                game.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide">
                Club &amp; Travel Players
              </h3>
              <p className="mt-3 text-zinc-700 leading-7">
                Sharpen your skills, tactical awareness, and competitive
                mindset.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide">
                High School Players
              </h3>
              <p className="mt-3 text-zinc-700 leading-7">
                Prepare for tryouts, build endurance, and develop advanced
                gameplay strategies.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold uppercase tracking-wide">
                Aspiring Coaches
              </h3>
              <p className="mt-3 text-zinc-700 leading-7">
                Join our Mentorship Program and inspire the next generation of
                players.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VISION */}
      <section className="w-full bg-white text-[#101820]">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
            Our Vision
          </h2>

          <p className="mt-8 text-lg sm:text-xl leading-8 text-zinc-700">
            Northwest Florida Soccer Academy aims to become a trusted training
            environment where players of all backgrounds can grow, improve, and
            feel supported.
          </p>

          <p className="mt-6 text-lg sm:text-xl leading-8 text-zinc-700">
            We believe in development over pressure, confidence over fear, and
            creating opportunities that extend beyond the field.
          </p>

          <div className="mt-10 inline-block rounded-2xl bg-[#101820] px-8 py-4">
            <p className="text-lg font-semibold text-[#FFB612]">
              Development. Discipline. Opportunity.
            </p>
          </div>
        </div>
      </section>

      {/* MENTORSHIP PROGRAM */}
      <section className="w-full bg-[#101820] text-white">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left: Image */}
            <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-white/10 shadow-sm">
              <Image
                src="/mentorship.jpg"
                alt="NWFSA Mentorship Program"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>

            {/* Right: Text */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-wide">
                Mentorship Program
              </h2>

              <p className="mt-6 text-base sm:text-lg leading-8 text-zinc-200">
                The NWFSA Mentorship Program helps high-school and college-aged
                players stay connected to the sport they love — by coaching and
                inspiring the next generation.
              </p>

              <p className="mt-4 text-base sm:text-lg leading-8 text-zinc-200">
                Mentors can earn community service hours or paid coaching
                experience while making a real difference. It’s leadership in
                action — growth through giving back.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition">
                  Learn About Mentorship
                </button>

                <button className="rounded-2xl border border-white/30 px-8 py-4 font-bold uppercase text-white hover:border-[#FFB612] hover:text-[#FFB612] transition">
                  Apply to Mentor
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="w-full bg-[#FFB612] text-[#101820]">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-wide">
            Join the Movement. Be Part of Northwest Florida’s Soccer Future.
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-8 max-w-3xl mx-auto">
            Training begins January 2026. Registration opens December. Secure
            your spot today and be part of something that’s growing, inspiring,
            and built for players who want to be their best.
          </p>

          <div className="mt-10 flex justify-center">
            <button className="rounded-2xl bg-[#101820] px-10 py-4 font-bold uppercase text-white hover:bg-black transition">
              Register Today
            </button>
          </div>
        </div>
      </section>

     
    </>
  );
}
