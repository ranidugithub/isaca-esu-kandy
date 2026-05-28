export default function MembershipPage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-5xl font-black text-cyan-400 mb-6">
          Membership
        </h1>

        <p className="text-gray-300 text-lg leading-8 mb-8">
          Join ISACA ESU Kandy to participate in cybersecurity workshops,
          industry talks, CTF events, and student networking activities.
        </p>

        <button className="bg-cyan-400 text-black px-8 py-3 rounded-xl font-bold">
          Register Interest
        </button>
      </div>
    </main>
  );
}