import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#020617] text-white px-6 py-32">

        <div className="max-w-5xl mx-auto">

          <h1 className="text-5xl font-black text-cyan-400 mb-6">
            About ISACA ESU Kandy
          </h1>

          <p className="text-gray-300 text-lg leading-8">
            ISACA ESU Kandy Student Group is a student-led community focused on
            cybersecurity, IT governance, risk management, digital trust,
            and professional development.
          </p>

        </div>

      </main>

      <Footer />
    </>
  );
}