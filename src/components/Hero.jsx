import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { SplitText } from "gsap/SplitText";

import BackpackImg from "/src/assets/Backpack (no shadow).webp";
import CoinImg from "/src/assets/Coin.webp";
import PineappleImg from "/src/assets/Pineapple.webp";

gsap.registerPlugin(Draggable, SplitText);

export default function Hero() {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const backpackRef = useRef(null);
  const coinRef = useRef(null);
  const pineappleRef = useRef(null);

  useGSAP(() => {
    const splitTitle = new SplitText(titleRef.current, { type: "chars,words" });

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.from(splitTitle.chars, {
      opacity: 0,
      y: 50,
      rotationX: -90,
      stagger: 0.03,
      duration: 0.8,
      ease: "back.out(1.7)",
    })

      .from(
        paragraphRef.current,
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.4",
      );

    gsap.set([backpackRef.current, coinRef.current, pineappleRef.current], {
      scale: 1,
      opacity: 1,
    });

    gsap.from([backpackRef.current, coinRef.current, pineappleRef.current], {
      scale: 0.1,
      rotation: 360,
      opacity: 0,
      stagger: 0.15,
      duration: 1,
      ease: "elastic.out(1, 0.5)",
      delay: 0.5,
    });

    Draggable.create(backpackRef.current, {
      type: "x,y",
      bounds: heroRef.current,
      inertia: true,
      onDragStart: function () {
        gsap.to(this.target, {
          scale: 1.2,
          rotation: "+=15",
          duration: 0.3,
          ease: "power2.out",
        });
      },
      onDragEnd: function () {
        gsap.to(this.target, {
          scale: 1,
          rotation: "-=15",
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      },
    });

    Draggable.create(coinRef.current, {
      type: "x,y",
      bounds: heroRef.current,
      inertia: true,
      onDragStart: function () {
        gsap.to(this.target, {
          scale: 1.2,
          rotation: "+=15",
          duration: 0.3,
          ease: "power2.out",
        });
      },
      onDragEnd: function () {
        gsap.to(this.target, {
          scale: 1,
          rotation: "-=15",
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      },
    });

    Draggable.create(pineappleRef.current, {
      type: "x,y",
      bounds: heroRef.current,
      inertia: true,
      onDragStart: function () {
        gsap.to(this.target, {
          scale: 1.2,
          rotation: "+=15",
          duration: 0.3,
          ease: "power2.out",
        });
      },
      onDragEnd: function () {
        gsap.to(this.target, {
          scale: 1,
          rotation: "-=15",
          duration: 0.5,
          ease: "elastic.out(1, 0.3)",
        });
      },
    });

    gsap.to(backpackRef.current, {
      y: "+=20",
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    gsap.to(coinRef.current, {
      y: "+=25",
      duration: 2.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 0.3,
    });

    gsap.to(pineappleRef.current, {
      y: "+=15",
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      delay: 0.6,
    });
  }, []);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-900 via-black to-cyan-900 py-20 px-4"
    >
      <img
        ref={backpackRef}
        src={BackpackImg}
        alt="Backpack"
        className="absolute top-20 left-10 md:left-20 w-32 md:w-48 cursor-grab active:cursor-grabbing"
        style={{ zIndex: 10 }}
      />

      <img
        ref={coinRef}
        src={CoinImg}
        alt="Coin"
        className="absolute top-40 right-10 md:right-20 w-24 md:w-36 cursor-grab active:cursor-grabbing"
        style={{ zIndex: 10 }}
      />

      <img
        ref={pineappleRef}
        src={PineappleImg}
        alt="Pineapple"
        className="absolute bottom-20 left-1/4 w-28 md:w-40 cursor-grab active:cursor-grabbing"
        style={{ zIndex: 10 }}
      />

      <div className="relative z-20 text-center max-w-4xl mx-auto px-6">
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight text-white"
        >
          Welcome to WebToso V2
        </h1>

        <p
          ref={paragraphRef}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed text-center"
        >
          Drag the objects around and explore the magic of GSAP animations.
          Every element is interactive and alive!
        </p>

        <div className="mt-8 text-sm text-gray-500 mono text-center">
          Tip: Try dragging the Backpack, Coin, and Pineapple!
        </div>
      </div>
    </section>
  );
}
