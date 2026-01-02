import Image from "next/image";
import Link from "next/link";

export default function CoachesPage() {
  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Meet the Coaches Behind NWFSA
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-200">
            Dedicated to player development. Driven by purpose. Building the
            next generation of champions—one session at a time.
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

      {/* PURPOSE */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Why We Started This Academy
          </h2>

          <div className="mt-8 max-w-4xl space-y-6 text-lg leading-8 text-zinc-700">
            <p>
              Northwest Florida Soccer Academy was created with a simple mission:
              to give young athletes more time, more attention, and more
              opportunity to grow than traditional league structures allow.
            </p>

            <p>
              As coaches, we’ve seen talented players fall behind—not because
              they lacked ability, but because they lacked individualized
              support, confidence, or focused development time.
            </p>

            <p className="font-semibold text-[#101820]">We started NWFSA because:</p>
            <ul className="space-y-3">
              <li>• We care deeply about youth development</li>
              <li>• We want players to feel seen, supported, and motivated</li>
              <li>• We believe growth happens through dedicated coaching and mentorship</li>
              <li>• We want to help players build confidence, skill, and love for the game</li>
              <li>• We wanted a space beyond league play where development leads the way—not just results</li>
            </ul>
          </div>
        </div>
      </section>

      {/* COACH CARDS */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Meet Your Coaches
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <CoachCard
              name="Coach Yasser"
              imageSrc="/coach-yasser.jpg"
              note="Full coach profile & background coming soon. Highlights will include coaching experience, player development philosophy, leadership style, certifications, and personal mission."
            />
            <CoachCard
              name="Coach Seth"
              imageSrc="/coach-seth.jpg"
              note="Full coach profile & background coming soon. Highlights will include coaching background, development approach, leadership focus, training specialties, and player-first mentality."
            />
          </div>

          <p className="mt-6 text-sm text-zinc-600">
            (If you don’t have coach photos yet, keep these filenames and we’ll
            swap them when you’re ready.)
          </p>
        </div>
      </section>

      {/* WHAT DRIVES US */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            We Don’t Just Train Players — We Build People
          </h2>

          <div className="mt-8 max-w-4xl space-y-4 text-lg leading-8 text-zinc-700">
            <p>
              Our coaching philosophy goes beyond technique. Yes, we want to
              build great soccer players. But even more, we want to build:
            </p>
            <ul className="space-y-2">
              <li>• Confident young adults</li>
              <li>• Leaders on and off the field</li>
              <li>• Teammates who lift others up</li>
              <li>• Players who love the game and play with passion</li>
            </ul>
            <p>
              Whether your player is brand new or preparing for high-school or
              club soccer, we are here to support their journey every step of
              the way.
            </p>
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
    </main>
  );
}

function CoachCard({
  name,
  imageSrc,
  note,
}: {
  name: string;
  imageSrc: string;
  note: string;
}) {
  return (
    <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
      <div className="relative h-56 w-full overflow-hidden rounded-2xl bg-[#F5F5F5] border border-black/10">
        <Image
          src={imageSrc}
          alt={name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <h3 className="mt-6 text-xl font-extrabold uppercase tracking-wide">
        {name}
      </h3>
      <p className="mt-3 text-zinc-700 leading-7">{note}</p>
    </div>
  );
}
