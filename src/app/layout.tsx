import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ISACA ESU Kandy",
  description: "ISACA ESU Kandy Student Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#020617] text-white overflow-x-hidden">

        {/* Global Cyber Background */}
        <div className="fixed inset-0 -z-10 overflow-hidden">

          <div className="absolute inset-0 bg-[#020617]" />

          <div className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-500/20 blur-[120px] animate-pulse" />

          <div className="absolute top-1/3 -right-40 h-[500px] w-[500px] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />

          <div className="absolute bottom-0 left-1/3 h-[450px] w-[450px] rounded-full bg-emerald-400/10 blur-[120px] animate-pulse" />

          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.08)_1px,transparent_1px)] bg-[size:45px_45px]" />

          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#020617_75%)]" />

        </div>

        {children}

      </body>
    </html>
  );
}