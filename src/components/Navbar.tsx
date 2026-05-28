import Image from "next/image";

export default function Navbar() {
  return (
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

        {/* Navigation */}
        <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">

          {[
            ["About", "/about"],
            ["Events", "/events"],
            ["Committee", "/committee"],
            ["Membership", "/membership"],
            ["Gallery", "/gallery"],
            ["Contact", "/contact"],
          ].map(([name, link]) => (
            <a
              key={name}
              href={link}
              className="group relative transition hover:text-cyan-300"
            >
              {name}

              <span className="absolute -bottom-2 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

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
  );
}