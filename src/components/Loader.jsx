import { useRef, useEffect } from "react";
import gsap from "gsap";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(DrawSVGPlugin);

export default function Loader({ onComplete }) {
  const loaderRef = useRef(null);
  const textPathsRef = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(loaderRef.current, {
          opacity: 0,
          duration: 0.5,
          onComplete: () => {
            if (onComplete) onComplete();
          },
        });
      },
    });

    tl.fromTo(
      textPathsRef.current,
      {
        drawSVG: "0%",
      },
      {
        drawSVG: "100%",
        duration: 2,
        stagger: 0.1,
        ease: "power2.inOut",
      },
    );
  }, [onComplete]);

  return (
    <div
      ref={loaderRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >
      <div className="w-full max-w-4xl px-4 sm:px-6 md:px-8">
        <svg
          viewBox="0 0 890 200"
          className="w-full h-auto"
          preserveAspectRatio="xMidYMid meet"
        >
          <path
            ref={(el) => (textPathsRef.current[0] = el)}
            d="M 30 30 L 50 180 L 85 60 L 120 180 L 140 30"
            stroke="#10B981"
            strokeWidth="9"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[1] = el)}
            d="M 180 90 Q 180 50, 220 50 Q 260 50, 260 90 Q 260 130, 220 130 Q 180 130, 180 90 M 180 90 L 260 90"
            stroke="#06B6D4"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[2] = el)}
            d="M 300 30 L 300 180 M 300 90 Q 300 50, 340 50 Q 380 50, 380 90 Q 380 130, 340 130 Q 300 130, 300 90"
            stroke="#EC4899"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[3] = el)}
            d="M 420 50 L 520 50 M 470 50 L 470 180"
            stroke="#8B5CF6"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[4] = el)}
            d="M 560 90 Q 560 50, 600 50 Q 640 50, 640 90 Q 640 130, 600 130 Q 560 130, 560 90 Z"
            stroke="#F97316"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[5] = el)}
            d="M 700 65 Q 700 50, 715 50 Q 730 50, 730 65 Q 730 85, 700 85 Q 670 85, 670 105 Q 670 120, 685 120 Q 700 120, 700 105"
            stroke="#FBBF24"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            ref={(el) => (textPathsRef.current[6] = el)}
            d="M 750 90 Q 750 50, 790 50 Q 830 50, 830 90 Q 830 130, 790 130 Q 750 130, 750 90 Z"
            stroke="#10B981"
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="absolute bottom-10 sm:bottom-16 md:bottom-20 text-gray-500 text-xs sm:text-sm md:text-base mono">
        Loading...
      </div>
    </div>
  );
}
