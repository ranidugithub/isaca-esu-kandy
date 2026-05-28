import Image from "next/image";

export default function GalleryPage() {
  const images = ["/images/esu-campus.png", "/images/hero-banner.png", "/images/esu-campus.png"];

  return (
    <main className="min-h-screen bg-[#020617] text-white px-6 py-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black text-cyan-400 mb-12">Gallery</h1>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((src, index) => (
            <Image
              key={index}
              src={src}
              alt="Gallery image"
              width={600}
              height={400}
              className="rounded-3xl border border-cyan-400/20 object-cover h-72"
            />
          ))}
        </div>
      </div>
    </main>
  );
}