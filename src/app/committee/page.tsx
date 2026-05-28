export default function CommitteePage() {
  const roles = ["President", "Vice President", "Secretary", "Treasurer"];

  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-5xl font-black text-cyan-400 mb-12">Committee</h1>

        <div className="grid md:grid-cols-4 gap-8">
          {roles.map((role) => (
            <div key={role} className="p-8 rounded-3xl bg-white/5 border border-cyan-400/20">
              <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-cyan-400/30" />
              <h2 className="text-xl font-bold">{role}</h2>
              <p className="text-gray-400">ISACA ESU Kandy</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}