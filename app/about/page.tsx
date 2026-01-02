import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Building Confidence. Creating Leaders. Growing the Game.
          </h1>

          <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-700">
            Northwest Florida Soccer Academy (NWFSA) was founded to help players
            develop beyond traditional league boundaries — giving them the
            skills, mindset, and environment to succeed both on and off the
            field.
          </p>

          <div className="mt-10">
            <Link
              href="/register"
              className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Register Now
            </Link>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Our Mission
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-8 text-zinc-700">
            To empower every player to reach their potential through focused
            training, individual attention, and a supportive community built on
            trust and respect. We believe in developing better players and
            better people.
          </p>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Our Story
          </h2>

          <div className="mt-8 max-w-4xl space-y-6 text-lg leading-8 text-zinc-700">
            <p>
              NWFSA was created by Coach Yasser and Coach Seth — two coaches
              driven by a shared passion for youth development and a deep care
              for their players.
            </p>
            <p>
              After years in organized league soccer, we saw that many athletes
              weren’t getting the time or personal attention they needed to
              truly grow. So we set out to build something different — a space
              where players could slow down, focus, and improve through
              intentional, high-quality training.
            </p>
            <p>
              This academy exists because we care deeply about our community and
              want every player to feel seen, supported, and motivated to
              achieve their goals.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Our Values
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Integrity", d: "Always lead by example." },
              { t: "Development", d: "Focus on long-term growth, not short-term results." },
              { t: "Community", d: "Build trust between players, coaches, and families." },
              { t: "Leadership", d: "Encourage players to be mentors on and off the field." },
              { t: "Passion", d: "Keep the joy of the game alive in every session." },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#FFB612]">
                  {v.t}
                </h3>
                <p className="mt-3 text-zinc-200 leading-7">{v.d}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link
              href="/register"
              className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Register Now
            </Link>
          </div>
        </div>
      </section>

      {/* JOIN */}
      <section className="bg-white">
        <div className="mx-auto max-w-5xl px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            This Is Where Northwest Florida Plays to Grow.
          </h2>
          <p className="mt-6 text-lg leading-8 text-zinc-700">
            If you’re ready for a program that prioritizes development,
            confidence, and community, come train with us.
          </p>

          <div className="mt-10">
            <Link
              href="/register"
              className="inline-flex rounded-2xl bg-[#FFB612] px-10 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Register Now
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
