import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";

export default function Stripes() {
  const containerRef = useRef(null);

  const text = "WEB TOSO V2 CHALLENG";
  const repeatCount = 8;

  useGSAP(
    () => {
      const duration = 15;
      gsap.to(".strip-1-move", {
        xPercent: -50,
        ease: "none",
        duration: duration,
        repeat: -1,
      });

      gsap.fromTo(
        ".strip-2-move",
        { xPercent: -50 },
        {
          xPercent: 0,
          ease: "none",
          duration: duration,
          repeat: -1,
        },
      );
    },
    { scope: containerRef },
  );

  const MarqueeLine = () => (
    <div className="flex gap-4">
      {Array(repeatCount)
        .fill(null)
        .map((_, i) => (
          <span key={`1-${i}`} className="shrink-0">
            {text}
          </span>
        ))}

      {Array(repeatCount)
        .fill(null)
        .map((_, i) => (
          <span key={`2-${i}`} className="shrink-0">
            {text}
          </span>
        ))}
    </div>
  );

  return (
    <section
      ref={containerRef}
      className={`relative w-full h-[60vh] bg-white overflow-hidden flex items-center justify-center z-10`}
    >
      <div className="absolute inset-0 pointer-events-none z-20"></div>

      <div className="absolute -translate-y-12 rotate-6 w-[120%] bg-[#06B6D4] text-black py-4 shadow-2xl border-y-4 border-white transform origin-center z-10 transition-transform hover:scale-105 duration-300">
        <div className="strip-1-move flex whitespace-nowrap text-5xl font-black tracking-tighter">
          <MarqueeLine />
        </div>
      </div>

      <div className="absolute translate-y-12 -rotate-6 w-[120%] bg-[#EC4899] text-black py-4 shadow-2xl border-y-4 border-white transform origin-center z-0 mix-blend-normal transition-transform hover:scale-105 duration-300">
        <div className="strip-2-move flex whitespace-nowrap text-5xl font-black tracking-tighter">
          <MarqueeLine />
        </div>
      </div>
    </section>
  );
}
