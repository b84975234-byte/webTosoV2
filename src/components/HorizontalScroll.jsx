import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./HorizontalScroll.css";

gsap.registerPlugin(ScrollTrigger);

export default function HorizontalScroll() {
  const wrapperRef = useRef(null);
  const scrollerRef = useRef(null);

  useGSAP(
    () => {
      const sections = scrollerRef.current.querySelectorAll(".scroll-section");
      const totalWidth = scrollerRef.current.scrollWidth - window.innerWidth;

      gsap.to(scrollerRef.current, {
        x: -totalWidth,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: "top top",
          end: () => `+=${totalWidth}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
        },
      });

      sections.forEach((section, index) => {
        const title = section.querySelector(".section-title");
        const subtitle = section.querySelector(".section-subtitle");
        const motionCircle = section.querySelector(".motion-circle");

        gsap.from([title, subtitle], {
          opacity: 0,
          y: 50,
          duration: 1,
          stagger: 0.2,
          force3D: true,
          scrollTrigger: {
            trigger: section,
            containerAnimation: gsap.getById("horizontal-scroll"),
            start: "left center",
            toggleActions: "play none none reverse",
            once: false,
          },
        });
      });
    },
    { scope: wrapperRef },
  );

  const sections = [
    {
      id: 1,
      title: "Dream Big",
      subtitle: "Transform Your Vision",
      color: "#8B5CF6",
      pathId: "path1",
    },
    {
      id: 2,
      title: "Create Magic",
      subtitle: "Every Pixel Matters",
      color: "#EC4899",
      pathId: "path2",
    },
    {
      id: 3,
      title: "Think Different",
      subtitle: "Innovation Starts Here",
      color: "#06B6D4",
      pathId: "path3",
    },
    {
      id: 4,
      title: "Build Tomorrow",
      subtitle: "Shape The Future",
      color: "#10B981",
      pathId: "path4",
    },
    {
      id: 5,
      title: "Break Limits",
      subtitle: "Push Beyond Boundaries",
      color: "#F97316",
      pathId: "path5",
    },
    {
      id: 6,
      title: "Inspire Change",
      subtitle: "Make It Happen",
      color: "#FBBF24",
      pathId: "path6",
    },
    {
      id: 7,
      title: "Live Bold",
      subtitle: "Embrace The Journey",
      color: "#EF4444",
      pathId: "path7",
    },
  ];

  return (
    <div className="horizontal-scroll-wrapper" ref={wrapperRef}>
      <div className="scroll-indicator">
        <span>Scroll Down ↓</span>
      </div>

      <div className="horizontal-scroll-container" ref={scrollerRef}>
        {sections.map((section, index) => (
          <div
            key={section.id}
            className="scroll-section"
            style={{ backgroundColor: section.color }}
          >
            <div className="section-content">
              <div className="section-number">
                {String(section.id).padStart(2, "0")}
              </div>
              <h2 className="section-title">{section.title}</h2>
              <p className="section-subtitle">{section.subtitle}</p>

              <svg
                className="motion-path-svg"
                viewBox="0 0 800 600"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <path
                    id={section.pathId}
                    d={
                      index === 0
                        ? "M 100,300 Q 250,100 400,300 T 700,300"
                        : index === 1
                          ? "M 100,200 C 200,400 300,100 400,300 S 600,200 700,400"
                          : index === 2
                            ? "M 100,300 L 250,150 L 400,300 L 550,150 L 700,300"
                            : index === 3
                              ? "M 100,400 Q 200,200 300,400 Q 400,200 500,400 Q 600,200 700,400"
                              : index === 4
                                ? "M 100,300 C 150,100 250,500 400,300 C 550,100 650,500 700,300"
                                : index === 5
                                  ? "M 100,500 Q 250,100 400,300 Q 550,500 700,100"
                                  : "M 100,100 C 200,300 300,100 400,300 C 500,500 600,100 700,300"
                    }
                    fill="none"
                    stroke="rgba(255,255,255,0.2)"
                    strokeWidth="3"
                  />
                </defs>

                <use href={`#${section.pathId}`} />

                <circle
                  className="motion-circle"
                  r="20"
                  fill="rgba(255,255,255,0.9)"
                  style={{ cursor: "grab" }}
                >
                  <animateMotion
                    dur={`${8 + index}s`}
                    repeatCount="indefinite"
                    path={
                      index === 0
                        ? "M 100,300 Q 250,100 400,300 T 700,300"
                        : index === 1
                          ? "M 100,200 C 200,400 300,100 400,300 S 600,200 700,400"
                          : index === 2
                            ? "M 100,300 L 250,150 L 400,300 L 550,150 L 700,300"
                            : index === 3
                              ? "M 100,400 Q 200,200 300,400 Q 400,200 500,400 Q 600,200 700,400"
                              : index === 4
                                ? "M 100,300 C 150,100 250,500 400,300 C 550,100 650,500 700,300"
                                : index === 5
                                  ? "M 100,500 Q 250,100 400,300 Q 550,500 700,100"
                                  : "M 100,100 C 200,300 300,100 400,300 C 500,500 600,100 700,300"
                    }
                  />
                </circle>

                <circle
                  className="deco-circle-1"
                  cx="150"
                  cy="150"
                  r="40"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="2"
                >
                  <animate
                    attributeName="r"
                    values="40;60;40"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </circle>
                <circle
                  className="deco-circle-2"
                  cx="650"
                  cy="450"
                  r="50"
                  fill="none"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth="2"
                >
                  <animate
                    attributeName="r"
                    values="50;70;50"
                    dur="4s"
                    repeatCount="indefinite"
                  />
                </circle>

                <polygon
                  className="deco-polygon"
                  points="400,50 450,100 400,150 350,100"
                  fill="none"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="2"
                >
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 400 100"
                    to="360 400 100"
                    dur="10s"
                    repeatCount="indefinite"
                  />
                </polygon>
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
