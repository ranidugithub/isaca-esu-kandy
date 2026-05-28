import Image from "next/image";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-400/20 bg-black/40 px-6 py-12 mt-20">

      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">

        {/* Logo */}
        <div>
          <Image
            src="/images/logo.png"
            alt="ISACA ESU Kandy Logo"
            width={150}
            height={60}
          />

          <p className="mt-4 text-gray-400">
            Empowering students through cybersecurity,
            governance, and digital trust.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="mb-4 font-bold text-cyan-400">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-gray-400">
            <a href="/about" className="hover:text-cyan-300">
              About
            </a>

            <a href="/events" className="hover:text-cyan-300">
              Events
            </a>

            <a href="/membership" className="hover:text-cyan-300">
              Membership
            </a>

            <a href="/gallery" className="hover:text-cyan-300">
              Gallery
            </a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-bold text-cyan-400">
            Contact
          </h3>

          <p className="text-gray-400">
            ESU Kandy Campus
          </p>

          <p className="text-gray-400">
            ISACA Student Group
          </p>

          <p className="text-gray-400">
            info@example.com
          </p>
        </div>

      </div>

      <p className="mt-10 text-center text-sm text-gray-500">
        © 2026 ISACA ESU Kandy Student Group.
        All rights reserved.
      </p>

    </footer>
  );
}