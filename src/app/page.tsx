import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cards = [
  ["01", "Cybersecurity Training", "Hands-on workshops and practical learning."],
  ["02", "CTF & Competitions", "Challenge-based technical activities."],
  ["03", "Industry Connection", "Guest talks and professional networking."],
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen text-white">
        {/* HERO - no image, clean premium */}
        <section className="relative px-6 pt-40 pb-28 overflow-hidden">
          <div className="absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-cyan-400/20 blur-[110px]" />

          <div className="relative mx-auto max-w-6xl text-center">
            <div className="mb-8 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
              ISACA ESU Kandy Student Group
            </div>

            <h1 className="text-6xl font-black leading-tight md:text-8xl">
              Building Future <br />
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-emerald-300 bg-clip-text text-transparent">
                Digital Trust Leaders
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-gray-300 md:text-xl">
              A cybersecurity and IT governance student community empowering
              ESU Kandy students through events, workshops, leadership, and
              industry-focused learning.
            </p>

            <div className="mt-10 flex flex-wrap justify-center gap-5">
              <a href="/membership" className="rounded-xl bg-cyan-400 px-8 py-4 font-bold text-black shadow-[0_0_35px_rgba(34,211,238,0.8)] transition hover:scale-105">
                Join the Group
              </a>

              <a href="/events" className="rounded-xl border border-cyan-400 px-8 py-4 font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-black">
                Explore Events
              </a>
            </div>
          </div>
        </section>

        {/* CAMPUS IMAGE - controlled placement */}
        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="mb-4 text-sm tracking-[0.35em] text-cyan-400">
                ESU KANDY CAMPUS
              </p>

              <h2 className="text-4xl font-black md:text-6xl">
                A modern space for tech learning.
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-300">
                ISACA ESU Kandy connects students with cybersecurity,
                governance, risk, and digital trust learning through a modern
                academic community.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-cyan-400/20 blur-3xl" />
              <Image
                src="/images/esu-campus.png"
                alt="ESU Kandy Campus"
                width={900}
                height={600}
                className="relative h-[420px] w-full rounded-3xl border border-cyan-400/30 object-cover shadow-2xl"
              />
            </div>
          </div>
        </section>

        {/* WHAT WE DO */}
        <section className="px-6 py-24">
          <div className="mx-auto max-w-7xl">
            <p className="text-center text-sm tracking-[0.35em] text-cyan-400">
              WHAT WE DO
            </p>

            <h2 className="mt-5 text-center text-4xl font-bold md:text-6xl">
              Learn. Compete. Lead.
            </h2>

            <div className="mt-16 grid gap-8 md:grid-cols-3">
              {cards.map(([num, title, desc]) => (
                <div key={title} className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-950/40 p-8 transition hover:-translate-y-3 hover:border-cyan-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.25)]">
                  <p className="text-5xl font-black text-cyan-400/30">{num}</p>
                  <h3 className="mt-6 text-2xl font-bold">{title}</h3>
                  <p className="mt-4 leading-7 text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IMAGE STRIP - small, clean */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-6 md:grid-cols-3">
              {[
                "/images/esu-campus.png",
                "/images/hero-banner.png",
                "/images/esu-campus.png",
              ].map((src, index) => (
                <Image
                  key={index}
                  src={src}
                  alt="ISACA ESU Kandy activity"
                  width={600}
                  height={400}
                  className="h-64 w-full rounded-3xl border border-cyan-400/20 object-cover opacity-90 shadow-xl transition hover:scale-[1.03] hover:opacity-100"
                />
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-28">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-cyan-400/30 bg-black/50 p-12 text-center shadow-[0_0_80px_rgba(34,211,238,0.15)]">
            <h2 className="text-4xl font-black md:text-6xl">
              Ready to be part of the future?
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-300">
              Join ISACA ESU Kandy and grow your skills in cybersecurity,
              governance, risk, and digital trust.
            </p>

            <a href="/membership" className="mt-10 inline-block rounded-xl bg-cyan-400 px-9 py-4 font-bold text-black transition hover:scale-105">
              Register Interest
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}