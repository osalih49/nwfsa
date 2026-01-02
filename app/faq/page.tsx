import Link from "next/link";

export default function FAQPage() {
  return (
    <main className="bg-white text-[#101820]">
      {/* HERO */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Questions? We’ve Got Answers.
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-700">
            Here are the most common questions parents and players ask about NWFSA.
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

      {/* FAQ GROUPS */}
      <section className="bg-[#F5F5F5]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <FaqGroup
            title="General Questions"
            items={[
              {
                q: "What ages do you train?",
                a: "We work with players ages 6 through 19 across multiple skill levels.",
              },
              {
                q: "Where do sessions take place?",
                a: "All training locations are in the Northwest Florida region — exact sites are shared in the player portal after registration.",
              },
              {
                q: "Do you offer goalkeeper training?",
                a: "Yes, goalkeeping is built into our Position Development program and select Small Group sessions.",
              },
            ]}
          />

          <div className="mt-12" />

          <FaqGroup
            title="Registration & Payments"
            items={[
              {
                q: "Do I need to register before booking a session?",
                a: "Yes. Registration creates your secure player portal for booking and payments.",
              },
              {
                q: "When am I charged?",
                a: "Your card is charged 24 hours before the scheduled session.",
              },
              {
                q: "What if I need to cancel?",
                a: "Cancel more than 24 hours in advance to avoid charges. Late cancellations incur a 50% fee; no-shows are charged in full.",
              },
            ]}
          />

          <div className="mt-12" />

          <FaqGroup
            title="Programs & Scheduling"
            items={[
              {
                q: "How are small groups organized?",
                a: "By age and skill level, with a maximum of 6 players per coach to ensure individual attention.",
              },
              {
                q: "Can you accommodate travel or high-school players?",
                a: "Yes. Our programs are flexible and designed to support competitive athletes.",
              },
              {
                q: "Do you offer camps or clinics?",
                a: "Yes — seasonal camps and clinics will be announced in the portal and on social media.",
              },
            ]}
          />

          <div className="mt-12" />

          <FaqGroup
            title="Safety & Coaching"
            items={[
              {
                q: "Are coaches background checked?",
                a: "Yes. All coaches and mentors are background checked and trained under SafeSport guidelines.",
              },
              {
                q: "How do you select mentors?",
                a: "Mentors go through an application and interview process and must demonstrate leadership, responsibility, and commitment to player safety.",
              },
              {
                q: "Is there a code of conduct?",
                a: "Absolutely — we expect professionalism, respect, and positive sportsmanship from every coach, mentor, and player.",
              },
            ]}
          />

          <div className="mt-14 rounded-2xl bg-white border border-black/10 p-8 text-center shadow-sm">
            <h2 className="text-2xl font-extrabold uppercase tracking-wide">
              More Than Training — It’s a Movement.
            </h2>
            <p className="mt-4 text-lg leading-8 text-zinc-700 max-w-3xl mx-auto">
              Our academy is growing fast because of one thing: a shared belief
              that every player deserves to be seen and supported. Join a program
              dedicated to developing confidence, teamwork, and love for the game.
            </p>
            <div className="mt-8">
              <Link
                href="/register"
                className="inline-flex rounded-2xl bg-[#FFB612] px-10 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function FaqGroup({
  title,
  items,
}: {
  title: string;
  items: { q: string; a: string }[];
}) {
  return (
    <div>
      <h2 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide">
        {title}
      </h2>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {items.map((it) => (
          <div
            key={it.q}
            className="rounded-2xl bg-white border border-black/10 p-6 shadow-sm"
          >
            <h3 className="text-lg font-bold">{it.q}</h3>
            <p className="mt-3 text-zinc-700 leading-7">{it.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
