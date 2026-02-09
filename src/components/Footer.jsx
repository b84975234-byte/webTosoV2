import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Footer.css";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const footerRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(
    () => {
      const text = textRef.current;
      const chars = text.textContent.split("");
      text.innerHTML = "";

      chars.forEach((char, i) => {
        const span = document.createElement("span");
        span.textContent = char;
        span.className = "char";
        span.style.setProperty("--char-index", i);
        text.appendChild(span);
      });

      const charElements = text.querySelectorAll(".char");

      gsap.fromTo(
        charElements,
        {
          opacity: 0,
          y: 100,
          rotationX: -90,
          scale: 0.5,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          scale: 1,
          duration: 1,
          stagger: 0.05,
          ease: "back.out(2)",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );

      gsap.to(charElements, {
        y: -20,
        duration: 2,
        stagger: {
          each: 0.1,
          repeat: -1,
          yoyo: true,
        },
        ease: "sine.inOut",
        delay: 1,
      });

      gsap.to(textRef.current, {
        textShadow: `
        0 0 40px rgba(99, 102, 241, 1),
        0 0 80px rgba(99, 102, 241, 0.8),
        0 0 120px rgba(99, 102, 241, 0.6),
        0 10px 30px rgba(0, 0, 0, 0.8)
      `,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: footerRef },
  );

  return (
    <footer className="footer-section" ref={footerRef}>
      <div className="footer-content">
        <h1 className="footer-logo" ref={textRef}>
          WebTosoV2
        </h1>
        <div className="footer-tagline">
          <p>Built with React & GSAP</p>
          <p className="footer-year">© 2026</p>
        </div>
      </div>

      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          ></div>
        ))}
      </div>
    </footer>
  );
}
