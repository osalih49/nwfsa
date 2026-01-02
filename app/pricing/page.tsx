import Link from "next/link";

export default function PricingPage() {
  return (
    <main className="bg-white text-[#101820]">
      {/* HERO / INTRO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Clear, Flexible Pricing for Every Player.
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-700">
            Choose the training format that fits your goals. Register to access
            your player portal—then book sessions that work for your schedule.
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
      </section>

      {/* PRIVATE SESSIONS */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
                Private Sessions
              </h2>

              <p className="mt-5 text-lg leading-8 text-zinc-700">
                One-on-one coaching tailored to each player with detailed feedback
                and a clear progression plan.
              </p>

              <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
                Price
              </h3>
              <ul className="mt-4 space-y-2 text-zinc-700">
                <li>• $65 per session (1 hour 15 minutes)</li>
                <li>• $60 per session when booking two or more sessions</li>
              </ul>

              <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
                What’s Included
              </h3>
              <ul className="mt-4 space-y-2 text-zinc-700">
                <li>• One-on-one coaching tailored to each player</li>
                <li>• Personalized feedback and skill progression plan</li>
                <li>• Focus on technique, positioning, and decision-making</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold uppercase tracking-wide">
                How to Get Started
              </h3>
              <ol className="mt-4 space-y-3 text-zinc-700">
                <li>1. Register to access your portal</li>
                <li>2. Select Private Sessions</li>
                <li>3. Book your training dates</li>
              </ol>

              <div className="mt-8">
                <Link
                  href="/register"
                  className="inline-flex w-full justify-center rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SMALL GROUP SESSIONS */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
                Small Group Sessions
              </h2>

              <p className="mt-5 text-lg leading-8 text-zinc-700">
                High-energy training focused on teamwork and skill development.
                Groups are capped for attention and quality.
              </p>

              <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
                Price (per 45-minute session)
              </h3>
              <ul className="mt-4 space-y-2 text-zinc-700">
                <li>• $45 for 1 session</li>
                <li>• $40 each when booking 2 sessions</li>
                <li>• $35 each when booking 3 or more sessions</li>
              </ul>

              <h3 className="mt-10 text-xl font-bold uppercase tracking-wide">
                Details
              </h3>
              <ul className="mt-4 space-y-2 text-zinc-700">
                <li>• Capped at 6 players per coach for individual attention</li>
                <li>
                  • If another coach is available, additional spots may open for
                  up to 12 players total
                </li>
                <li>• Groups organized by age and skill level</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-black/10 bg-[#F5F5F5] p-6 shadow-sm">
              <h3 className="text-lg font-extrabold uppercase tracking-wide">
                How to Get Started
              </h3>
              <ol className="mt-4 space-y-3 text-zinc-700">
                <li>1. Register to access your portal</li>
                <li>2. Choose Small Group Training</li>
                <li>3. View available times and book</li>
              </ol>

              <div className="mt-8">
                <Link
                  href="/register"
                  className="inline-flex w-full justify-center rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
                >
                  Register Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMING SOON SECTIONS */}
      <section className="bg-[#101820] text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            More Programs Coming Soon
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-zinc-200">
            Camps, clinics, position development, and strength &amp; conditioning
            pricing will be announced soon. Register to get portal access and
            updates as we release new options.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Camps & Clinics",
                body:
                  "No pricing available yet. We’ll announce dates and rates soon—check back or subscribe for updates.",
              },
              {
                title: "Position Development",
                body:
                  "No pricing available yet. Role-specific training for defenders, midfielders, wingers, and strikers coming soon.",
              },
              {
                title: "Strength & Conditioning",
                body:
                  "No pricing available yet. Soccer-specific programming to build speed, agility, endurance, and resilience.",
              },
              {
                title: "More Updates",
                body:
                  "Register to receive portal access and notifications as new offerings go live.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white/5 border border-white/10 p-6"
              >
                <h3 className="text-lg font-extrabold uppercase tracking-wide text-[#FFB612]">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-200">
                  {card.body}
                </p>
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

      {/* PAYMENT & SCHEDULING WORKFLOW */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            How Payment &amp; Scheduling Work
          </h2>

          <div className="mt-8 max-w-3xl space-y-4 text-lg leading-8 text-zinc-700">
            <p>• Register first to create your player portal.</p>
            <p>• Add a payment method securely in your portal.</p>
            <p>• You will not be charged until 24 hours before your scheduled session.</p>
            <p>• You may cancel or reschedule up to 24 hours before a session with no charge.</p>
            <p>• After registering, you can view the calendar and book sessions that fit your schedule.</p>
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

      {/* CANCELLATIONS & CHARGES */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            Cancellations &amp; Charges
          </h2>

          <div className="mt-8 max-w-3xl space-y-4 text-lg leading-8 text-zinc-700">
            <p>
              • You can cancel or reschedule any session up to 24 hours before
              your scheduled time at no cost.
            </p>
            <p>
              • If you cancel within 24 hours, a 50% late cancellation fee will apply.
            </p>
            <p>
              • If you miss the session without notice (no-show), the full session
              amount will be charged.
            </p>
            <p>
              • Canceled sessions immediately reopen in the player portal so another
              player can register for that time slot.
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

      {/* FAQ (OPTIONAL) */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-wide">
            FAQ
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                q: "Do I need to register before I can book?",
                a: "Yes. Registration gives you portal access to view and book available sessions.",
              },
              {
                q: "When do I pay?",
                a: "Your card is charged 24 hours before your scheduled session.",
              },
              {
                q: "What if I need to cancel?",
                a: "Cancel or reschedule more than 24 hours in advance to avoid charges. Late cancellations incur a 50% fee; no-shows are charged in full.",
              },
              {
                q: "How are small groups organized?",
                a: "By age and skill level to keep training focused and productive.",
              },
            ].map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-black/10 bg-[#F5F5F5] p-6 shadow-sm"
              >
                <h3 className="font-bold text-lg">{item.q}</h3>
                <p className="mt-3 text-zinc-700 leading-7">{item.a}</p>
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
    </main>
  );
}
