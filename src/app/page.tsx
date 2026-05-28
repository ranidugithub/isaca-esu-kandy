import Image from "next/image";

const focusAreas = ["Cybersecurity", "IT Governance", "Risk Management", "Digital Trust"];

const events = [
  "Cybersecurity Workshops",
  "CTF Competitions",
  "Industry Guest Talks",
];

const committee = ["President", "Vice President", "Secretary", "Treasurer"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] text-white overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[#020617]" />
        <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px] animate-pulse" />
        <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
        <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-emerald-400/10 blur-[120px] animate-pulse" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:45px_45px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_75%)]" />
      </div>

      {/* Navbar */}
      {/* Navbar */}
<nav className="fixed left-0 right-0 top-0 z-50 border-b border-cyan-400/20 bg-black/40 backdrop-blur-xl shadow-[0_0_30px_rgba(34,211,238,0.15)]">
  <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

    {/* Logo */}
    <a href="/" className="transition hover:scale-105">
      <Image
        src="/images/logo.png"
        alt="ISACA ESU Kandy Logo"
        width={150}
        height={60}
      />
    </a>

    {/* Navigation Links */}
    <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">

      <a
        href="/about"
        className="group relative transition hover:text-cyan-300"
      >
        About
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

      <a
        href="/events"
        className="group relative transition hover:text-cyan-300"
      >
        Events
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

      <a
        href="/committee"
        className="group relative transition hover:text-cyan-300"
      >
        Committee
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

      <a
        href="/membership"
        className="group relative transition hover:text-cyan-300"
      >
        Membership
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

      <a
        href="/gallery"
        className="group relative transition hover:text-cyan-300"
      >
        Gallery
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

      <a
        href="/contact"
        className="group relative transition hover:text-cyan-300"
      >
        Contact
        <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
      </a>

    </div>

    {/* Button */}
    <a
      href="/membership"
      className="hidden rounded-full bg-cyan-400 px-5 py-2 font-bold text-black shadow-[0_0_20px_rgba(34,211,238,0.6)] transition hover:scale-105 hover:bg-cyan-300 md:inline-block"
    >
      Join Now
    </a>

  </div>
</nav>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center px-6 pt-28">
        <div className="absolute left-10 top-32 h-2 w-2 animate-ping rounded-full bg-cyan-400 shadow-[0_0_20px_#22d3ee]" />
        <div className="absolute bottom-40 right-20 h-2 w-2 animate-ping rounded-full bg-emerald-400 shadow-[0_0_20px_#34d399]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-5 text-sm tracking-[0.3em] text-cyan-400">
              CYBERSECURITY • GOVERNANCE • DIGITAL TRUST
            </p>

            <h1 className="text-5xl font-black leading-tight md:text-7xl">
              ISACA <span className="text-cyan-400 drop-shadow-[0_0_20px_#22d3ee]">ESU Kandy</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-300 md:text-xl">
              Empowering future leaders in cybersecurity, IT governance,
              risk management, and digital innovation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#membership" className="rounded-xl bg-cyan-400 px-7 py-3 font-bold text-black shadow-[0_0_25px_#22d3ee] transition hover:scale-105 hover:bg-cyan-300">
                Join Us
              </a>

              <a href="#events" className="rounded-xl border border-cyan-400 px-7 py-3 text-cyan-300 transition hover:scale-105 hover:bg-cyan-400 hover:text-black">
                Explore Events
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 animate-pulse rounded-full bg-cyan-400/20 blur-3xl" />
            <Image
              src="/images/hero-banner.png"
              alt="ISACA ESU Kandy hero banner"
              width={900}
              height={600}
              className="relative rounded-3xl border border-cyan-400/30 shadow-2xl transition duration-500 hover:scale-[1.02]"
              priority
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto max-w-6xl text-center">
          <h2 className="mb-6 text-4xl font-bold text-cyan-400">
            Building Digital Trust Leaders
          </h2>

          <p className="mx-auto max-w-3xl text-lg leading-8 text-gray-300">
            ISACA ESU Kandy Student Group creates opportunities for students to
            learn cybersecurity, IT audit, governance, risk management, and
            professional digital skills through workshops, events, and community
            collaboration.
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {focusAreas.map((item) => (
              <div key={item} className="rounded-2xl border border-cyan-400/20 bg-white/5 p-6 transition hover:scale-105 hover:border-cyan-400">
                <h3 className="text-xl font-bold">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campus */}
      <section id="campus" className="px-6 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Image
            src="/images/esu-campus.png"
            alt="ESU Kandy Campus"
            width={900}
            height={650}
            className="rounded-3xl border border-cyan-400/30 shadow-2xl"
          />

          <div>
            <p className="mb-4 text-sm tracking-[0.25em] text-cyan-400">OUR CAMPUS</p>
            <h2 className="mb-6 text-4xl font-bold text-white">
              ESU Kandy Campus
            </h2>

            <p className="text-lg leading-8 text-gray-300">
              A modern learning environment for technology, business,
              cybersecurity, and innovation-focused students.
            </p>
          </div>
        </div>
      </section>

      {/* Events */}
      <section id="events" className="bg-black/30 px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-14 text-center text-4xl font-bold text-cyan-400">
            Upcoming Activities
          </h2>

          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event) => (
              <div key={event} className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-blue-900/20 p-8 transition hover:scale-105">
                <h3 className="mb-4 text-2xl font-bold">{event}</h3>
                <p className="text-gray-400">
                  Practical learning sessions designed to improve student skills
                  and professional readiness.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committee */}
      <section id="committee" className="px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <h2 className="mb-6 text-4xl font-bold text-cyan-400">Committee</h2>
          <p className="mx-auto mb-14 max-w-2xl text-gray-300">
            Meet the student leadership team supporting events, workshops, and community activities.
          </p>

          <div className="grid gap-8 md:grid-cols-4">
            {committee.map((role) => (
              <div key={role} className="rounded-3xl border border-cyan-400/20 bg-white/5 p-8 transition hover:-translate-y-2 hover:border-cyan-400">
                <div className="mx-auto mb-5 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-700 shadow-[0_0_30px_rgba(34,211,238,0.4)]" />
                <h3 className="text-xl font-bold">{role}</h3>
                <p className="mt-2 text-sm text-gray-400">ISACA ESU Kandy</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership */}
      <section id="membership" className="px-6 py-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-10 text-center shadow-[0_0_50px_rgba(34,211,238,0.15)]">
          <h2 className="mb-5 text-4xl font-bold text-white">
            Become a Member
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-gray-300">
            Join workshops, events, cybersecurity activities, and professional development sessions with ISACA ESU Kandy.
          </p>

          <a href="#contact" className="inline-block rounded-xl bg-cyan-400 px-8 py-3 font-bold text-black transition hover:scale-105 hover:bg-cyan-300">
            Register Interest
          </a>
        </div>
      </section>

      {/* Gallery Preview */}
      <section id="gallery" className="px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-14 text-center text-4xl font-bold text-cyan-400">
            Campus & Community
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {["/images/esu-campus.png", "/images/hero-banner.png", "/images/esu-campus.png"].map((src, index) => (
              <Image
                key={index}
                src={src}
                alt="ISACA ESU Kandy gallery image"
                width={600}
                height={400}
                className="h-72 rounded-3xl border border-cyan-400/20 object-cover shadow-2xl transition hover:scale-105"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="border-t border-cyan-400/20 bg-black/40 px-6 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
          <div>
            <Image src="/images/logo.png" alt="ISACA ESU Kandy Logo" width={150} height={60} />
            <p className="mt-4 text-gray-400">
              Empowering students through cybersecurity, governance, and digital trust.
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-cyan-400">Quick Links</h3>
            <div className="flex flex-col gap-2 text-gray-400">
              <a href="#about" className="hover:text-cyan-300">About</a>
              <a href="#events" className="hover:text-cyan-300">Events</a>
              <a href="#membership" className="hover:text-cyan-300">Membership</a>
            </div>
          </div>

          <div>
            <h3 className="mb-4 font-bold text-cyan-400">Contact</h3>
            <p className="text-gray-400">ESU Kandy Campus</p>
            <p className="text-gray-400">ISACA Student Group</p>
            <p className="text-gray-400">Email: info@example.com</p>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-gray-500">
          © 2026 ISACA ESU Kandy Student Group. All rights reserved.
        </p>
      </footer>
    </main>
  );
}