"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function ComingSoon() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#000000] text-[#FFFFFF] font-sans selection:bg-[#34D399] selection:text-[#000000]">
      <main className="grid min-h-screen grid-cols-1 md:grid-cols-2">
        {/* Left Section: Content */}
        <div className="flex flex-col justify-center gap-10 p-12 lg:p-24 md:p-16 animate-fadeIn">
          <div className="w-fit animate-slideDown">
            <Image
              src="/logo.svg"
              alt="Logo"
              width={64}
              height={64}
              className="dark:invert"
            />
          </div>

          <div className="flex flex-col gap-6 animate-slideUp">
            <h1 className="text-5xl lg:text-7xl font-light leading-tight tracking-tight">
              Discover the Art of Creation with{" "}
              <span className="font-semibold text-[#10B981]">CanvasCraft</span>
            </h1>

            <p className="max-w-xl text-lg lg:text-xl font-light leading-relaxed text-[#D1D5DB]">
              A space where creativity meets expression. CanvasCraft is your
              upcoming hub for paintings, tutorials, and artistic inspiration.
              Whether you're a beginner or a pro, get ready to explore colors
              like never before.
            </p>
          </div>

          <button className="flex w-fit items-center gap-3 rounded-full border border-[#D1D5DB]/30 bg-white/5 p-4 py-3 text-sm font-medium backdrop-blur-sm transition-all hover:bg-white/10 active:scale-95 animate-pulseSlow">
            Coming Soon{dots}
            <svg
              className="h-4 w-4 text-[#D1D5DB]/60"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </button>
        </div>

        {/* Right Section: Animated Object */}
        <div className="relative flex min-h-[50vh] flex-col items-center justify-center p-12 md:min-h-screen">
          <div className="relative h-full w-full">
            <div className="absolute inset-0 z-10 scale-[1.2] opacity-80 mix-blend-screen animate-flow">
              <Image
                src="/animated-object.webp"
                alt="Animated Object"
                fill
                className="object-contain animate-zoom"
                priority
              />
            </div>
          </div>
        </div>
      </main>

      <style jsx global>{`
        @keyframes flow {
          0%, 100% {
            transform: scale(1.15) translateY(-2%) rotate(0deg);
            filter: hue-rotate(0deg);
          }
          50% {
            transform: scale(1.2) translateY(2%) rotate(5deg);
            filter: hue-rotate(15deg);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes slideDown {
          from { transform: translateY(-40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes zoom {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }

        @keyframes pulseSlow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }

        .animate-flow {
          animation: flow 15s ease-in-out infinite;
        }

        .animate-fadeIn {
          animation: fadeIn 1.2s ease-in-out;
        }

        .animate-slideUp {
          animation: slideUp 1s ease-out;
        }

        .animate-slideDown {
          animation: slideDown 1s ease-out;
        }

        .animate-zoom {
          animation: zoom 6s ease-in-out infinite;
        }

        .animate-pulseSlow {
          animation: pulseSlow 2s ease-in-out infinite;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}