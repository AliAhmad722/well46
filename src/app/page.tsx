"use client";

import { useEffect, useRef, useState } from "react";

// Typewriter effect hook
function useTypewriter(words: string[], speed = 120, pause = 1200) {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    let timeout: any;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length + 1)),
        speed
      );
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(
        () => setText(current.slice(0, text.length - 1)),
        speed / 2
      );
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => i + 1);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

export default function MagicalPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const typewriter = useTypewriter([
    "Welcome to the Magical World",
    "Scroll to Unlock Secrets",
    "Experience the Impossible",
  ]);

  // Horizontal scroll with mouse wheel
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaY) > 0) {
        el.scrollBy({ left: e.deltaY, behavior: "smooth" });
        e.preventDefault();
      }
    }
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const sections = [
    {
      title: "✨ Magical Landing",
      desc: "A cinematic beginning with glowing gradients and typewriter text.",
      color: "from-purple-600 via-pink-500 to-red-500",
    },
    {
      title: "🌌 The Cosmic Path",
      desc: "Journey through galaxies of imagination and creativity.",
      color: "from-indigo-700 via-blue-600 to-cyan-400",
    },
    {
      title: "🔥 Power Unleashed",
      desc: "Scroll reveals energy waves and glowing vibes of power.",
      color: "from-orange-600 via-red-500 to-yellow-500",
    },
    {
      title: "🌿 Peaceful Ending",
      desc: "Calm gradients, soft glows — magic fades into serenity.",
      color: "from-emerald-600 via-green-500 to-teal-400",
    },
  ];

  return (
    <main className="h-screen w-full overflow-hidden bg-black text-white">
      <div
        ref={containerRef}
        className="flex h-full w-full overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar"
      >
        {/* Sections */}
        {sections.map((s, i) => (
          <section
            key={i}
            className={`snap-start min-w-[100vw] h-full flex items-center justify-center relative bg-gradient-to-br ${s.color}`}
          >
            {/* Floating glow orbs */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute w-72 h-72 bg-white/10 rounded-full blur-3xl top-10 left-10 animate-pulse"></div>
              <div className="absolute w-96 h-96 bg-white/5 rounded-full blur-3xl bottom-20 right-20 animate-ping"></div>
            </div>

            <div className="relative text-center max-w-2xl px-6">
              {i === 0 ? (
                <h1 className="text-4xl md:text-6xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-pink-300">
                  {typewriter}
                  <span className="animate-pulse">|</span>
                </h1>
              ) : (
                <h1 className="text-4xl md:text-6xl font-extrabold">
                  {s.title}
                </h1>
              )}
              <p className="mt-6 text-lg text-white/90">{s.desc}</p>
              <button className="mt-8 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:scale-105 transition shadow-lg">
                Explore →
              </button>
            </div>
          </section>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        {sections.map((_, i) => (
          <span
            key={i}
            className="w-4 h-4 bg-white/40 rounded-full hover:bg-white transition"
          />
        ))}
      </div>

      {/* Hide scrollbar */}
      <style>{`
        .no-scrollbar { scrollbar-width: none; -ms-overflow-style: none; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </main>
  );
}
