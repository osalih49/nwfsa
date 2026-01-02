import Link from "next/link";
import Image from "next/image";

export default function ProgramsPage() {
  return (
    <main className="bg-white text-[#101820]">
      {/* HERO / INTRO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Programs Built for Every Player.
              </h1>

              <p className="mt-5 max-w-xl text-lg leading-8 text-zinc-700">
                At NWFSA, every athlete has a place to grow. Whether you want
                individual attention, collaborative training, or advanced
                conditioning, our programs are built to help players reach their
                next level with confidence.
              </p>

              <div className="mt-8">
                <Link
                  href="/register"
                  className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
                >
                  Register Now
                </Link>
              </div>
            </div>

            {/* Image Note: high-quality training photo */}
            <div className="relative h-[340px] w-full overflow-hidden rounded-2xl bg-[#F5F5F5] border border-black/10 shadow-sm">
              {/* Replace src with your real programs hero image when ready */}
              <Image
                src="/nwfsawebsitephoto.png"
                alt="Youth soccer players training"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* INDIVIDUAL TRAINING */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Individual Training
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              One-on-one coaching focused entirely on you — your goals, your
              growth, your game. Personalized feedback and detailed instruction
              help players improve faster and build lasting confidence.
            </p>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              What to Expect
            </h3>
            <ul className="mt-4 space-y-3 text-zinc-700">
              <li>• Tailored drills for technique, positioning, and decision-making</li>
              <li>• Direct feedback from your coach each session</li>
              <li>• Goal tracking and ongoing performance review</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              Who It’s For
            </h3>
            <p className="mt-4 text-zinc-700">
              Players of any age or skill level seeking personalized attention.
            </p>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SMALL GROUP TRAINING */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Small Group Training
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Train with teammates or friends in sessions that balance
              competition and collaboration. Perfect for players who thrive on
              energy and team chemistry.
            </p>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              What to Expect
            </h3>
            <ul className="mt-4 space-y-3 text-zinc-700">
              <li>• 3 to 6 players per session for maximum touches and focus</li>
              <li>• Game-like scenarios to improve communication and movement</li>
              <li>• Encouraging environment that builds both skill and team spirit</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              Who It’s For
            </h3>
            <p className="mt-4 text-zinc-700">
              Players who want to improve together in a competitive, supportive
              setting.
            </p>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CAMPS & CLINICS */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Camps &amp; Clinics
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Seasonal programs that combine training, team play, and fun. Our
              camps and clinics offer an immersive environment to learn new
              skills, build endurance, and connect with other players.
            </p>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              What to Expect
            </h3>
            <ul className="mt-4 space-y-3 text-zinc-700">
              <li>• Multi-day or single-day events during school breaks</li>
              <li>• Focus on skills such as finishing, defending, and ball control</li>
              <li>• Positive, high-energy sessions with qualified coaches</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              Who It’s For
            </h3>
            <p className="mt-4 text-zinc-700">
              Youth through high-school players who want a fun, focused learning
              experience.
            </p>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* POSITION DEVELOPMENT */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Position Development
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Specialized training for specific positions — defenders,
              midfielders, wingers, and strikers. These sessions help players
              understand tactics, spacing, and decision-making unique to their
              role.
            </p>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              What to Expect
            </h3>
            <ul className="mt-4 space-y-3 text-zinc-700">
              <li>• Role-specific drills and real-game scenarios</li>
              <li>• Guidance from coaches experienced in that position</li>
              <li>• Improved awareness of on-field responsibilities</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              Who It’s For
            </h3>
            <p className="mt-4 text-zinc-700">
              Players looking to solidify their position and excel within team
              play.
            </p>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* STRENGTH & CONDITIONING */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
              Strength &amp; Conditioning
            </h2>
            <p className="mt-5 text-lg leading-8 text-zinc-700">
              Develop the power, speed, and endurance needed to compete at your
              best. Our soccer-specific conditioning programs build athleticism
              while reducing the risk of injury.
            </p>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              What to Expect
            </h3>
            <ul className="mt-4 space-y-3 text-zinc-700">
              <li>• Agility ladders and speed drills</li>
              <li>• Core and stability training</li>
              <li>• Stretch and recovery techniques</li>
            </ul>

            <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
              Who It’s For
            </h3>
            <p className="mt-4 text-zinc-700">
              Athletes ready to enhance performance and durability on the field.
            </p>

            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* JOIN THE ACADEMY CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Take the Next Step in Your Soccer Journey.
          </h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-8 text-zinc-700">
            Registration opens in December for January 2026 sessions. Once
            registered, you’ll gain access to your personal academy portal where
            you can manage training schedules, book sessions, and track your
            progress.
          </p>

          <div className="mt-10">
            <Link
              href="/register"
              className="inline-flex rounded-2xl bg-[#FFB612] px-10 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Register Now
            </Link>
          </div>

          <p className="mt-4 text-sm text-zinc-600">
            (Motivational photo here later: players celebrating or training at sunset.)
          </p>
        </div>
      </section>
    </main>
  );
}
