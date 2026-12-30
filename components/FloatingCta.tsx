"use client";

import { useEffect, useState } from "react";

const LINE_URL = "https://utage-system.com/p/eX5DUD1rEaJW";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full pointer-events-none"
      }`}
    >
      <div className="relative bg-black/80 backdrop-blur-sm px-5 py-4">
        <button
          onClick={() => setDismissed(true)}
          className="absolute top-2 right-3 text-offwhite/40 hover:text-offwhite transition-colors text-xl leading-none"
          aria-label="閉じる"
        >
          ×
        </button>
        <a
          href={LINE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="pulse-gold block w-full bg-gold hover:bg-gold/90 text-bg font-noto text-sm tracking-widest text-center py-3.5 transition-colors duration-300"
        >
          体験入学（無料・個別コーチング）を予約する →
        </a>
      </div>
    </div>
  );
}
