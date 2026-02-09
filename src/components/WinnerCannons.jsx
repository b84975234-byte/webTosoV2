import { useRef, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function WinnerCannons() {
  const containerRef = useRef(null);
  const { contextSafe } = useGSAP({ scope: containerRef });

  const fire = contextSafe((side) => {
    if (!containerRef.current) return;


    const element = document.createElement("div");
    element.textContent = "Winner";
    element.className = `absolute text-2xl font-bold ${side === "left" ? "text-yellow-400" : "text-cyan-400"} pointer-events-none select-none`;


    const startX = side === "left" ? 50 : containerRef.current.clientWidth - 50;
    const startY = containerRef.current.clientHeight - 80; 

    gsap.set(element, {
      x: startX,
      y: startY,
      opacity: 1,
      scale: 0.5,
    });

    containerRef.current.appendChild(element);

    const angle =
      side === "left" ? -60 + Math.random() * 30 : -120 - Math.random() * 30; 
    const velocity = 800 + Math.random() * 400; 
    const duration = 2 + Math.random();

    const endX =
      side === "left"
        ? startX + (Math.random() * 600 + 200)
        : startX - (Math.random() * 600 + 200);

    gsap.to(element, {
      x: endX,
      duration: duration,
      ease: "power1.out",
    });


    const peakHeight = startY - (Math.random() * 400 + 300);


    gsap.to(element, {
      y: peakHeight,
      duration: duration * 0.4,
      ease: "power2.out",
      onComplete: () => {
        gsap.to(element, {
          y: window.innerHeight + 100,
          duration: duration * 0.6,
          ease: "power2.in",
          onComplete: () => {
            if (element.parentNode) element.parentNode.removeChild(element);
          },
        });
      },
    });

    gsap.to(element, {
      rotation: Math.random() * 360 * 2,
      scale: 1 + Math.random(),
      duration: duration,
      ease: "none",
    });
  });


  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.5) fire("left");
      else fire("right");
    }, 800); 
    return () => clearInterval(interval);
  }, [fire]);

  const handleCannonClick = (side) => {
    
    for (let i = 0; i < 5; i++) {
      setTimeout(() => fire(side), i * 100);
    }
  };

  return (
    <section
      ref={containerRef}
      className="relative w-full h-screen  overflow-hidden "
    >
      <h2 className="absolute top-10 w-full text-center text-4xl font-black text-white/20 select-none">
        GRAVITY CANNONS
      </h2>

      <div
        className="absolute bottom-10 left-10 w-24 h-24 flex items-center justify-center bg-gray-800 rounded-full border-4 border-yellow-500 cursor-pointer shadow-[0_0_30px_rgba(234,179,8,0.5)] transition-transform active:scale-95 hover:scale-105 z-20 group"
        onClick={() => handleCannonClick("left")}
      >
        <span className="text-4xl group-hover:animate-bounce">🚀</span>
        <div className="absolute -bottom-8 text-yellow-500 font-mono text-sm">
          CLICK ME
        </div>
      </div>


      <div
        className="absolute bottom-10 right-10 w-24 h-24 flex items-center justify-center bg-gray-800 rounded-full border-4 border-cyan-500 cursor-pointer shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-transform active:scale-95 hover:scale-105 z-20 group"
        onClick={() => handleCannonClick("right")}
      >
        <span className="text-4xl transform scale-x-[-1] group-hover:animate-bounce">
          🚀
        </span>
        <div className="absolute -bottom-8 text-cyan-500 font-mono text-sm">
          CLICK ME
        </div>
      </div>
    </section>
  );
}
