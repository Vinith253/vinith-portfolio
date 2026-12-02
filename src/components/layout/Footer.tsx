"use client";

import {
  ArrowUpRight,
  Heart,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaMedium,
} from "react-icons/fa";

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 h-[320px] w-[700px] -translate-x-1/2 rounded-full bg-violet-500/[0.025] blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 md:px-8">
        {/* Bottom */}
        <div className="flex flex-col gap-4 border-t border-white/[0.06] py-6 text-xs text-neutral-700 sm:gap-3 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Vinith S. All rights reserved.</p>

          <div className="flex items-center gap-1.5">
            <span>Built with</span>
            <span className="text-neutral-500">Next.js</span>
            <span>and</span>
            <span className="text-neutral-500">React</span>

            <Heart
              size={12}
              className="mx-1 text-violet-400/50"
              fill="currentColor"
            />
          </div>

          <button
            type="button"
            onClick={handleBackToTop}
            className="group inline-flex items-center gap-2 self-start transition-colors duration-300 hover:text-neutral-400 md:self-auto"
          >
            Back to top

            <ArrowUpRight
              size={13}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}