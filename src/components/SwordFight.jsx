import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./SwordFight.css";

gsap.registerPlugin(ScrollTrigger);

export default function SwordFight() {
  const [showWinner, setShowWinner] = useState(false);
  const sectionRef = useRef(null);
  const fighter1Ref = useRef(null);
  const fighter2Ref = useRef(null);
  const impactRef = useRef(null);
  const sword1Ref = useRef(null);
  const sword2Ref = useRef(null);
  const labelRef = useRef(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top center",
          onEnter: () => {
            gsap.to(labelRef.current, {
              opacity: 0,
              y: -50,
              duration: 0.5,
              delay: 0.5,
            });
          },
        },
      });

      tl.to(
        sword1Ref.current,
        {
          rotation: 15,
          transformOrigin: "left center",
          duration: 0.3,
          repeat: 7,
          yoyo: true,
          ease: "power2.inOut",
        },
        0,
      );

      tl.to(
        sword2Ref.current,
        {
          rotation: -15,
          transformOrigin: "right center",
          duration: 0.3,
          repeat: 7,
          yoyo: true,
          ease: "power2.inOut",
        },
        0,
      );

      for (let i = 0; i < 5; i++) {
        tl.fromTo(
          `.spark-${i}`,
          { scale: 0, opacity: 1 },
          {
            scale: 1.5,
            opacity: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          i * 0.8,
        );
      }

      tl.to(
        fighter1Ref.current,
        {
          x: 150,
          duration: 0.5,
          ease: "power3.out",
        },
        4,
      );

      tl.to(
        sword1Ref.current,
        {
          scaleX: 1.3,
          rotation: -30,
          duration: 0.5,
          ease: "power3.out",
        },
        4,
      );

      tl.to(
        fighter2Ref.current,
        {
          x: -30,
          duration: 0.2,
          ease: "power2.out",
        },
        5,
      );

      tl.fromTo(
        impactRef.current,
        { scale: 0, opacity: 1 },
        {
          scale: 3,
          opacity: 0,
          duration: 0.6,
          ease: "power2.out",
        },
        5,
      );

      tl.to(
        sectionRef.current,
        {
          x: -5,
          duration: 0.05,
          repeat: 5,
          yoyo: true,
          ease: "none",
        },
        5,
      );

      tl.to(
        fighter2Ref.current,
        {
          y: 80,
          rotation: 90,
          duration: 0.8,
          ease: "bounce.out",
          onComplete: () => setShowWinner(true),
        },
        5.2,
      );

      tl.to(
        sword2Ref.current,
        {
          y: 60,
          rotation: 180,
          opacity: 0.5,
          duration: 0.8,
          ease: "power2.in",
        },
        5.2,
      );

      tl.to(
        fighter1Ref.current,
        {
          y: -10,
          duration: 0.3,
          repeat: 1,
          yoyo: true,
          ease: "power2.out",
        },
        6,
      );

      tl.to(
        sword1Ref.current,
        {
          rotation: 45,
          duration: 0.5,
          ease: "back.out(2)",
        },
        6,
      );
    },
    { scope: sectionRef },
  );

  return (
    <div className="sword-fight-section" ref={sectionRef}>
      <div className="fight-label" ref={labelRef}>
        <h2>⚔️ FIGHT</h2>
        <p>Wait to watch the battle</p>
      </div>

      <svg
        className="fight-svg"
        viewBox="0 0 1000 600"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="groundGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              style={{ stopColor: "#2a2a2a", stopOpacity: 1 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "#1a1a1a", stopOpacity: 1 }}
            />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect
          x="0"
          y="500"
          width="1000"
          height="100"
          fill="url(#groundGradient)"
        />
        <line
          x1="0"
          y1="500"
          x2="1000"
          y2="500"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="2"
        />

        <g id="fighter1" className="fighter fighter-1" ref={fighter1Ref}>
          <ellipse
            cx="300"
            cy="400"
            rx="25"
            ry="40"
            fill="#3B82F6"
            filter="url(#glow)"
          />

          <circle cx="300" cy="350" r="20" fill="#60A5FA" />

          <line
            x1="300"
            y1="440"
            x2="290"
            y2="490"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="300"
            y1="440"
            x2="310"
            y2="490"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <line
            x1="300"
            y1="380"
            x2="350"
            y2="370"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <line
            x1="300"
            y1="380"
            x2="270"
            y2="390"
            stroke="#3B82F6"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <g ref={sword1Ref}>
            <line
              x1="350"
              y1="370"
              x2="450"
              y2="340"
              stroke="#E0E7FF"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#glow)"
            />
            <rect
              x="345"
              y="365"
              width="15"
              height="10"
              fill="#F59E0B"
              rx="2"
            />
          </g>
        </g>

        <g id="fighter2" className="fighter fighter-2" ref={fighter2Ref}>
          <ellipse
            cx="700"
            cy="400"
            rx="25"
            ry="40"
            fill="#EF4444"
            filter="url(#glow)"
          />

          <circle cx="700" cy="350" r="20" fill="#F87171" />

          <line
            x1="700"
            y1="440"
            x2="710"
            y2="490"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <line
            x1="700"
            y1="440"
            x2="690"
            y2="490"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <line
            x1="700"
            y1="380"
            x2="650"
            y2="370"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <line
            x1="700"
            y1="380"
            x2="730"
            y2="390"
            stroke="#EF4444"
            strokeWidth="8"
            strokeLinecap="round"
          />

          <g ref={sword2Ref}>
            <line
              x1="650"
              y1="370"
              x2="550"
              y2="340"
              stroke="#E0E7FF"
              strokeWidth="5"
              strokeLinecap="round"
              filter="url(#glow)"
            />
            <rect
              x="640"
              y="365"
              width="15"
              height="10"
              fill="#F59E0B"
              rx="2"
            />
          </g>
        </g>

        <circle
          ref={impactRef}
          cx="500"
          cy="380"
          r="40"
          fill="#FBBF24"
          opacity="0"
          filter="url(#glow)"
        />

        {[...Array(5)].map((_, i) => (
          <circle
            key={i}
            className={`spark-${i}`}
            cx="500"
            cy="370"
            r="8"
            fill="#FCD34D"
            opacity="0"
            filter="url(#glow)"
          />
        ))}
      </svg>

      {showWinner && (
        <div className="winner-text">
          <h1>WINNER!</h1>
          <p className="winner-name">Blue Fighter</p>
        </div>
      )}
    </div>
  );
}
