export default function EventsPage() {
  const events = ["Cybersecurity Workshop", "CTF Competition", "Industry Talk"];

  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-black text-cyan-400 mb-12">Events</h1>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map((event) => (
            <div key={event} className="p-8 rounded-3xl bg-white/5 border border-cyan-400/20">
              <h2 className="text-2xl font-bold mb-4">{event}</h2>
              <p className="text-gray-400">
                Practical student activity by ISACA ESU Kandy.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}