"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function ComingSoon() {
  const [email, setEmail] = useState("");

  return (
    <div className="min-h-screen bg-[#FFFBF5] font-sans selection:bg-orange-200 text-zinc-900 overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-200/40 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-rose-200/40 blur-[120px] rounded-full animate-pulse delay-700" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-12 text-center lg:px-20">
        
        {/* Logo/Brand Name */}
        <div className="mb-8 animate-fade-in">
          <span className="text-sm font-bold tracking-[0.3em] uppercase text-rose-500">
            Arriving Summer 2026
          </span>
          <h1 className="mt-4 text-5xl md:text-7xl font-serif font-extrabold tracking-tight text-zinc-900">
            Prem Artistry<span className="text-orange-500">.</span>
          </h1>
        </div>

        {/* Hero Section / Curiosity Gap */}
        <div className="max-w-2xl mx-auto space-y-6">
          <p className="text-lg md:text-xl leading-relaxed text-zinc-600 font-medium">
            Where every brushstroke tells a story. We’re hand-curating an exclusive collection 
            of original oil paintings and modern masterpieces designed to breathe soul into your space.
          </p>
          
          <div className="inline-block px-4 py-2 bg-orange-100 rounded-full border border-orange-200 text-orange-700 text-sm font-semibold">
            ✨ Only 50 Limited-Edition Prints available on Launch Day
          </div>
        </div>

        {/* Teaser Gallery Section */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-16 mb-12 w-full max-w-4xl">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`relative h-48 md:h-64 rounded-2xl overflow-hidden shadow-xl transform transition-transform hover:scale-105 duration-500 ${
                i === 2 ? "mt-8" : ""
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center backdrop-blur-[2px]">
                <span className="text-white font-serif italic text-sm md:text-lg">Preview 0{i}</span>
              </div>
              {/* Note: Replace with your actual painting images in public/ folder */}
              <div className={`w-full h-full bg-gradient-to-br ${
                i === 1 ? "from-orange-300 to-rose-300" : 
                i === 2 ? "from-blue-300 to-emerald-300" : 
                "from-purple-300 to-pink-300"
              }`} />
            </div>
          ))}
        </div>

        {/* Waitlist Form */}
        <div className="w-full max-w-md p-1 bg-gradient-to-r from-orange-400 via-rose-400 to-purple-400 rounded-2xl shadow-2xl">
          <form 
            onSubmit={(e) => e.preventDefault()}
            className="flex flex-col sm:flex-row gap-2 p-2 bg-white rounded-[14px]"
          >
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-3 text-zinc-900 placeholder:text-zinc-400 focus:outline-none bg-transparent"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button className="px-8 py-3 bg-zinc-900 text-white font-bold rounded-xl hover:bg-orange-500 transition-all duration-300 active:scale-95">
              Get Early Access
            </button>
          </form>
        </div>

        <p className="mt-6 text-sm text-zinc-400 italic">
          Join 400+ art lovers already on the private list.
        </p>

        {/* Footer Socials */}
        <footer className="mt-auto pt-16 flex gap-8 text-zinc-400 font-medium">
          <a href="#" className="hover:text-orange-500 transition-colors">Instagram</a>
          <a href="#" className="hover:text-rose-500 transition-colors">Pinterest</a>
          <a href="#" className="hover:text-zinc-900 transition-colors">Contact</a>
        </footer>
      </main>

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </div>
  );
}