import Link from "next/link";

export default function ContactPage() {
  return (
    <main className="bg-white text-[#101820]">
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            Contact NWFSA
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-700">
            Questions about training, scheduling, or mentorship? Reach out and
            we’ll respond as soon as possible.
          </p>

          {/* REAL FORM (Formspree) */}
          <form
            action="https://formspree.io/f/YOUR_FORM_ID_HERE"
            method="POST"
            className="mt-10 grid gap-6 max-w-3xl"
          >
            {/* optional: helps you identify which form sent it */}
            <input type="hidden" name="form" value="contact" />

            <label className="grid gap-2">
              <span className="text-sm font-bold uppercase tracking-wide">
                Name
              </span>
              <input
                name="name"
                required
                className="h-14 rounded-2xl border border-black/10 bg-[#F5F5F5] px-4 focus:outline-none focus:border-[#FFB612] transition"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-bold uppercase tracking-wide">
                Email
              </span>
              <input
                name="email"
                type="email"
                required
                className="h-14 rounded-2xl border border-black/10 bg-[#F5F5F5] px-4 focus:outline-none focus:border-[#FFB612] transition"
              />
            </label>

            <label className="grid gap-2">
              <span className="text-sm font-bold uppercase tracking-wide">
                Message
              </span>
              <textarea
                name="message"
                required
                className="min-h-[140px] rounded-2xl border border-black/10 bg-[#F5F5F5] p-4 focus:outline-none focus:border-[#FFB612] transition"
              />
            </label>

            <button
              type="submit"
              className="rounded-2xl bg-[#FFB612] px-8 py-4 font-bold uppercase text-[#101820] hover:bg-[#E0A80F] transition"
            >
              Send Message
            </button>

            <p className="text-sm text-zinc-500">
              Or email us directly:{" "}
              <a
                className="font-semibold hover:text-[#FFB612] transition"
                href="mailto:info@NWFSA.com"
              >
                info@NWFSA.com
              </a>
            </p>

            <div className="pt-4">
              <Link
                href="/register"
                className="inline-flex rounded-2xl border border-black/10 px-8 py-4 font-bold uppercase hover:border-[#FFB612] hover:text-[#FFB612] transition"
              >
                Register
              </Link>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
