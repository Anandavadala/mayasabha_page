import { useGSAP } from "@gsap/react";
import { flavorlists } from "../constants";
import gsap from "gsap";
import { useRef } from "react";

const FilmPostersSlider = () => {
  const deckRef = useRef();

  useGSAP(() => {
    const cards = gsap.utils.toArray(".film-card");

    // Make the deck invisible at first (revealed in phase 2)
    gsap.set(deckRef.current, { opacity: 0, scale: 0.8 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top top",
        end: "+=5000",
        scrub: 1.5,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
      },
    });

    // ── PHASE 1: Title exits completely (all at same time, duration 1.5) ──
    tl.to(".first-text-split",   { xPercent: -200, opacity: 0, ease: "power2.in", duration: 1.5 }, "phase1")
      .to(".flavor-text-scroll", { xPercent: -180, opacity: 0, ease: "power2.in", duration: 1.5 }, "phase1")
      .to(".second-text-split",  { xPercent: -160, opacity: 0, ease: "power2.in", duration: 1.5 }, "phase1");

    // ── PHASE 2: Deck fades in at center — starts EXACTLY when phase 1 ends ──
    tl.addLabel("phase2", "+=0")   // right after phase 1 finishes
      .to(deckRef.current, {
        opacity: 1,
        scale: 1,
        ease: "power2.out",
        duration: 1,
      }, "phase2");

    // ── PHASE 3: Cards fan diagonally — starts EXACTLY when phase 2 ends ──
    const positions = [
      { x: -560, y: -260, rotation: -24 },
      { x: -260, y: -140, rotation: -12 },
      { x:    0, y:   -20, rotation:   0 },
      { x:  260, y:  100, rotation:  12 },
      { x:  520, y:  220, rotation:  24 },
    ];

    tl.addLabel("phase3", "+=0");  // right after phase 2 finishes
    cards.forEach((card, i) => {
      const pos = positions[i];
      tl.to(
        card,
        { x: pos.x, y: pos.y, rotation: pos.rotation, ease: "power3.out", duration: 2 },
        "phase3"  // all cards fan simultaneously
      );
    });
  });

  return (
    <div className="w-full h-full flex items-center justify-center">
      {/* The stacked deck — centered on screen */}
      <div
        ref={deckRef}
        className="relative w-[300px] h-[420px] md:w-[340px] md:h-[480px]"
      >
        {flavorlists.map((film, i) => {
          // Initial stack: cards offset slightly behind each other
          const stackX = (i - 2) * 6;
          const stackY = (i - 2) * 5;
          const stackRot = (i - 2) * 3;

          return (
            <div
              key={film.name}
              className="film-card absolute inset-0 rounded-2xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.9)] border border-[#333] group cursor-pointer"
              style={{
                transform: `translate(${stackX}px, ${stackY}px) rotate(${stackRot}deg)`,
                zIndex: i,
              }}
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1c1c1c] to-[#0a0a0a]">
                <img
                  src={`${import.meta.env.BASE_URL}${film.img}`}
                  alt={film.name}
                  className="w-full h-full object-cover opacity-50 scale-105 group-hover:opacity-70 group-hover:scale-100 transition-all duration-700"
                  onError={(e) => { e.target.style.display = "none"; }}
                />
              </div>

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

              {/* Gold top line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFC107] to-transparent z-20" />

              {/* Year badge */}
              <div className="absolute top-4 right-4 z-20 bg-[#FFC107] text-black text-xs font-black px-3 py-1 rounded-full uppercase tracking-widest">
                {film.year}
              </div>

              {/* Bottom info */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-5">
                <p className="text-[#FFC107] text-xs font-bold uppercase tracking-[0.3em] mb-1">
                  {film.genre}
                </p>
                <h3 className="text-white text-2xl font-black uppercase tracking-wide leading-tight">
                  {film.name}
                </h3>
                <div className="mt-2 w-10 h-[3px] bg-[#FFC107] rounded-full group-hover:w-20 transition-all duration-500" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FilmPostersSlider;
