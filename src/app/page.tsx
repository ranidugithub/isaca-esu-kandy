import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cards = [
  "Cybersecurity",
  "IT Governance",
  "Risk Management",
  "Digital Trust",
];

const events = [
  "Cybersecurity Workshop",
  "CTF Challenge",
  "Industry Session",
];

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen text-white">
        <section className="px-6 pt-36 pb-24">
          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
            <div>
              <p className="mb-5 text-sm tracking-[0.3em] text-cyan-400">
                ISACA STUDENT GROUP
              </p>

              <h1 className="text-5xl font-black leading-tight md:text-7xl">
                ISACA <span className="text-cyan-400">ESU Kandy</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-300">
                A student-led community focused on cybersecurity, IT governance,
                risk management, digital trust, and professional development.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/membership"
                  className="rounded-xl bg-cyan-400 px-7 py-3 font-bold text-black shadow-[0_0_25px_rgba(34,211,238,0.7)] transition hover:scale-105"
                >
                  Join the Group
                </a>

                <a
                  href="/events"
                  className="rounded-xl border border-cyan-400 px-7 py-3 font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                >
                  View Events
                </a>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl bg-cyan-400/20 blur-3xl" />

              <Image
                src="/images/esu-campus.png"
                alt="ESU Kandy campus"
                width={900}
                height={650}
                className="relative rounded-3xl border border-cyan-400/30 object-cover shadow-2xl"
                priority
              />
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-6xl text-center">
            <h2 className="text-4xl font-bold text-cyan-400">
              Building Future Digital Trust Leaders
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-300">
              We connect students with practical learning, professional
              guidance, workshops, competitions, and industry-focused activities.
            </p>

            <div className="mt-12 grid gap-6 md:grid-cols-4">
              {cards.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-cyan-400/20 bg-white/5 p-6 transition hover:-translate-y-2 hover:border-cyan-400"
                >
                  <h3 className="text-xl font-bold">{item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <Image
              src="/images/hero-banner.png"
              alt="ISACA ESU Kandy student activities"
              width={900}
              height={600}
              className="rounded-3xl border border-cyan-400/20 object-cover shadow-2xl"
            />

            <div>
              <p className="mb-4 text-sm tracking-[0.25em] text-cyan-400">
                COMMUNITY
              </p>

              <h2 className="text-4xl font-bold">
                Learn. Connect. Lead.
              </h2>

              <p className="mt-6 text-lg leading-8 text-gray-300">
                Through ISACA ESU Kandy, students can explore real-world
                cybersecurity concepts, attend events, improve technical skills,
                and prepare for future professional opportunities.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-black/30 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            <h2 className="mb-12 text-center text-4xl font-bold text-cyan-400">
              Featured Activities
            </h2>

            <div className="grid gap-8 md:grid-cols-3">
              {events.map((event) => (
                <div
                  key={event}
                  className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-900/20 p-8 transition hover:scale-105"
                >
                  <h3 className="mb-4 text-2xl font-bold">{event}</h3>

                  <p className="text-gray-400">
                    Practical sessions designed to support student learning and
                    professional development.
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-10 text-center shadow-[0_0_50px_rgba(34,211,238,0.15)]">
            <h2 className="text-4xl font-bold">
              Ready to Join ISACA ESU Kandy?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-gray-300">
              Become part of a growing student community focused on
              cybersecurity, governance, and digital innovation.
            </p>

            <a
              href="/membership"
              className="mt-8 inline-block rounded-xl bg-cyan-400 px-8 py-3 font-bold text-black transition hover:scale-105"
            >
              Register Interest
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}