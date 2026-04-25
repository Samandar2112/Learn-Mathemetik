import React from "react";

export default function Top() {
  return (
    <div className="w-full h-[70px] overflow-hidden bg-gradient-to-r from-blue-400 to-blue-800 py-2">
      <div className="marquee text-white font-semibold text-4xl flex items-center">
      🌟 Mathematics is the king of sciences — be aware of its secrets 🌟
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(150%); }
          100% { transform: translateX(-100%); }
        }
        .marquee {
          display: inline-block;
          white-space: nowrap;
          animation: marquee 10s linear infinite;
        }
      `}</style>
    </div>
  );
}


