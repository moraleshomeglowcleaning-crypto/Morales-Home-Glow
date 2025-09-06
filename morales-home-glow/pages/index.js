import Head from "next/head";
import { Star } from "lucide-react";

function Ratings() {
  const reviews = [
    { name: "Maria G.", text: "Julia’s team was amazing! My home sparkled after their visit." },
    { name: "David L.", text: "Professional, friendly, and very detail-oriented. Highly recommend!" },
    { name: "Sofia R.", text: "Best cleaning service I’ve ever hired. Five stars every time." },
  ];
  return (
    <section id="ratings" className="py-16 bg-[#F9FBFD]">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-semibold text-slate-900">Our Ratings</h2>
        <p className="text-slate-600 mt-2">See what our clients say about us.</p>
        <div className="grid md:grid-cols-3 gap-6 mt-8">
          {reviews.map((r, i) => (
            <div key={i} className="bg-white shadow rounded-2xl p-6">
              <div className="flex gap-1 text-[#FFD700]">
                {[...Array(5)].map((_, idx) => <Star key={idx} className="w-5 h-5 fill-current" />)}
              </div>
              <p className="mt-3 text-slate-700 italic">“{r.text}”</p>
              <div className="mt-3 text-sm text-slate-500">— {r.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Morales Home Glow Cleaning</title>
        <meta name="description" content="Because everyone deserves a glowing house. Professional cleaning in Durham, Carrboro, Chapel Hill, and Raleigh." />
      </Head>
      <main>
        <section className="py-20 text-center">
          <h1 className="text-4xl font-bold text-slate-900">Morales Home Glow Cleaning</h1>
          <p className="mt-4 text-slate-600">Because everyone deserves a glowing house ✨</p>
        </section>
        <Ratings />
      </main>
    </>
  );
}
