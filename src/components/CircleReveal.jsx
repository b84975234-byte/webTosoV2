import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./CircleReveal.css";

gsap.registerPlugin(ScrollTrigger);

export default function CircleReveal() {
  const sectionRef = useRef(null);
  const circleRef = useRef(null);
  const textRef = useRef(null);
  const glowRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
          pin: true,
        },
      });

      tl.fromTo(
        circleRef.current,
        { scale: 0.1, opacity: 0.3 },
        { scale: 15, opacity: 1, duration: 1, ease: "power2.inOut" },
      );

      tl.fromTo(
        glowRef.current,
        { opacity: 0.5, scale: 1 },
        { opacity: 1, scale: 2, duration: 1 },
        0,
      );

      tl.fromTo(
        textRef.current,
        { opacity: 0, scale: 0.5, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(2)" },
        0.6,
      );

      tl.to(
        sectionRef.current,
        { backdropFilter: "blur(20px)", duration: 1 },
        0,
      );
    },
    { scope: sectionRef },
  );

  return (
    <div className="circle-reveal-section" ref={sectionRef}>
      <div className="circle-container">
        <div className="circle-glow" ref={glowRef}></div>

        {/* Main circle */}
        <div className="reveal-circle" ref={circleRef}></div>

        <div className="circle-text" ref={textRef}>
          <h2>Welcome Inside</h2>
          <p>Discover What's Next</p>
        </div>
      </div>
    </div>
  );
}
