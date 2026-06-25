import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const BASE = import.meta.env.BASE_URL;

const teamMembers = [
  {
    name: "Arjun Dev",
    role: "Director",
    img: `${BASE}images/team-director.png`,
  },
  {
    name: "Sneha Kapoor",
    role: "Cinematographer",
    img: `${BASE}images/team-cinematographer.png`,
  },
  {
    name: "Rahul Menon",
    role: "Editor",
    img: `${BASE}images/team-editor.png`,
  },
  {
    name: "Priya Joshi",
    role: "Sound Designer",
    img: `${BASE}images/team-sound-designer.png`,
  },
];

// Utility for material gold text
const goldTextGradient = {
  background: "linear-gradient(120deg, #fff3c4 0%, #d4a94d 40%, #8c6b2a 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

const TeamSection = () => {
  const sectionRef = useRef(null);
  const bgVisualsRef = useRef(null);
  const contentRef = useRef(null);
  const cardRefs = useRef([]);
  const maskWrapperRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(
    () => {
      // 1. Initial Setup
      cardRefs.current.forEach((card) => {
        if (!card) return;
        gsap.set(card, {
          y: 300,
          z: -80, // Depth separation
          rotateX: 10,
          scale: 0.9,
          opacity: 0,
          transformPerspective: 1000,
          transformOrigin: "center bottom",
          force3D: true, 
        });
      });

      // Background visuals start state (separated from cards to allow glitch-free blur)
      gsap.set(bgVisualsRef.current, {
        scale: 0.92, 
        opacity: 0.3,
        filter: "blur(0px)",
        transformOrigin: "center center",
      });

      // Background heading start state (hidden)
      gsap.set(headingRef.current, {
        y: 30,
        opacity: 0,
        scale: 0.98,
      });

      // Mask wrapper start state
      gsap.set(maskWrapperRef.current, {
        transformOrigin: "center center",
      });

      // 2. Timeline
      const mainTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=600%", 
          scrub: true, // Absolute 1:1 sync with scrollbar prevents next section revealing before settle
          pin: true,
          anticipatePin: 1,
        },
      });

      // PHASE 1: The Cinematic Mask Dive
      mainTl.to(
        maskWrapperRef.current,
        {
          scale: 45, 
          ease: "power3.in",
          duration: 1.6,
          force3D: true, 
        },
        0
      );

      // Dissolve mask
      mainTl.to(
        maskWrapperRef.current,
        {
          opacity: 0,
          ease: "power2.inOut",
          duration: 0.5,
          force3D: true,
        },
        1.1 
      );

      // Background visuals push forward
      mainTl.to(
        bgVisualsRef.current,
        {
          scale: 1,
          opacity: 1,
          ease: "power2.inOut",
          duration: 1.6,
        },
        0
      );

      // PHASE 2: Background Heading Reveal
      mainTl.to(
        headingRef.current,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          ease: "power2.out",
          duration: 1.0,
        },
        0.9 
      );

      // PHASE 3: 3D Cards Swoop with Cinematic Character
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        // Motion imperfection: Add random delay variation (0 to 0.08s)
        const randomDelay = Math.random() * 0.08;
        
        // Mask fully dissolves at 1.6s. We start cards at 1.7s (0.1s delay AFTER mask completes)
        mainTl.to(
          card,
          {
            keyframes: {
              "0%": { y: 300, z: -80, rotateX: 10, scale: 0.9, opacity: 0 },
              "70%": { y: -10, z: 0, rotateX: -2, scale: 1.02, opacity: 1, ease: "power2.out" },
              "100%": { y: 0, z: 0, rotateX: 0, scale: 1, opacity: 1, ease: "power2.inOut" }
            },
            duration: 1.5,
          },
          1.7 + (i * 0.12) + randomDelay 
        );
      });

      // Cinematic Depth of Field: Background visuals ONLY blur slightly as cards enter
      mainTl.to(
        bgVisualsRef.current,
        {
          filter: "blur(4px)",
          ease: "power2.inOut",
          duration: 1.0,
        },
        1.7
      );

      // Hold to let users enjoy the scene before closing
      mainTl.to({}, { duration: 1.0 });

      // PHASE 4: The Cinematic Zoom Out (Bookend) - Smooth Close
      // Fade mask back in
      mainTl.to(
        maskWrapperRef.current,
        {
          opacity: 1,
          ease: "power2.inOut",
          duration: 0.3,
        }
      );

      // Scale mask back down to its original size (Smooth ease)
      mainTl.to(
        maskWrapperRef.current,
        {
          scale: 1,
          ease: "power2.inOut",
          duration: 1.2,
        },
        "<" 
      );

      // Fade out and push back background visuals
      mainTl.to(
        bgVisualsRef.current,
        {
          scale: 0.85,
          opacity: 0,
          ease: "power2.inOut",
          duration: 1.0,
        },
        "<"
      );

      // Fade out heading
      mainTl.to(
        headingRef.current,
        {
          y: -40,
          opacity: 0,
          scale: 0.9,
          ease: "power2.inOut",
          duration: 1.0,
        },
        "<"
      );

      // Fade out and push back the entire 3D content container
      mainTl.to(
        contentRef.current,
        {
          scale: 0.8,
          opacity: 0,
          ease: "power2.inOut",
          duration: 1.0,
        },
        "<"
      );

      // Very brief pause before unpinning
      mainTl.to({}, { duration: 0.2 });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#000000] overflow-hidden"
    >
      {/* ══════════════════════════════════════════
          BACKGROUND LAYER: Visuals Only (Safe for Blur)
      ══════════════════════════════════════════ */}
      <div
        ref={bgVisualsRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0 opacity-0"
        style={{ willChange: "transform, opacity, filter" }}
      >
        {/* Warm Dark Background Gradient (10% Darker for depth) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, #110d06 0%, #000000 80%)",
          }}
        />

        {/* Organic Noise/Grain (Imperfection) */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Cinematic Heading */}
        <div ref={headingRef} className="absolute top-[8%] left-0 w-full text-center z-20 opacity-0">
          <p 
            className="text-[0.65rem] font-black uppercase tracking-[0.6em] mb-3 opacity-80"
            style={goldTextGradient}
          >
            The Visionaries
          </p>
          <h2 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tight leading-none drop-shadow-[0_0_15px_rgba(212,169,77,0.08)]">
            Our Team
          </h2>
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#8c6b2a] to-transparent mx-auto mt-6 opacity-40" />
        </div>

        {/* Cinematic Scroll Indicator */}
        <div className="absolute bottom-8 flex flex-col items-center opacity-30">
          <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#d4a94d] to-transparent animate-pulse" />
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FOREGROUND LAYER: 3D Cards (No Filter applied here to prevent Webkit panic)
      ══════════════════════════════════════════ */}
      <div
        ref={contentRef}
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 mt-10"
        style={{ willChange: "transform, opacity" }}
      >
        <div
          className="relative flex flex-row items-center justify-center gap-6 md:gap-8 px-4 md:px-0 w-full max-w-6xl"
          style={{ perspective: "1500px" }}
        >
          {/* Stationary Glassmorphic Slots */}
          <div className="absolute inset-0 flex flex-row items-center justify-center gap-6 md:gap-8 z-0">
            {teamMembers.map((member, i) => (
              <div
                key={`slot-${i}`}
                className="relative flex-shrink-0 flex items-center justify-center"
                style={{
                  width: "clamp(150px, 18vw, 240px)",
                  height: "clamp(210px, 26vw, 340px)",
                  border: "1px solid rgba(212, 169, 77, 0.08)", // Luxury subtle gold border
                  background: "rgba(8, 6, 4, 0.4)",
                  backdropFilter: "blur(12px)",
                  borderRadius: "1rem",
                }}
              >
                {/* Cinematic Crosshair Corners (Highlight Gold) */}
                <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#fff3c4] opacity-30 rounded-tl-sm -translate-x-1 -translate-y-1" />
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#fff3c4] opacity-30 rounded-tr-sm translate-x-1 -translate-y-1" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#fff3c4] opacity-30 rounded-bl-sm -translate-x-1 translate-y-1" />
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#fff3c4] opacity-30 rounded-br-sm translate-x-1 translate-y-1" />

                {/* Elegant Ghost Number (Material Gold Illusion) */}
                <span
                  className="font-black select-none opacity-[0.1]"
                  style={{
                    fontSize: "clamp(4rem, 6vw, 5.5rem)",
                    background: "linear-gradient(120deg, rgba(255,243,196,0.3) 0%, rgba(212,169,77,0.3) 40%, rgba(140,107,42,0.3) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                >
                  0{i + 1}
                </span>
              </div>
            ))}
          </div>

          {/* Flying 3D Profile Cards */}
          <div className="flex flex-row items-center justify-center gap-6 md:gap-8 z-10 w-full pointer-events-none">
            {teamMembers.map((member, i) => (
              <div
                key={`card-${i}`}
                ref={(el) => (cardRefs.current[i] = el)}
                className="team-profile-card group relative flex-shrink-0 overflow-hidden pointer-events-auto cursor-pointer opacity-0"
                style={{
                  width: "clamp(150px, 18vw, 240px)",
                  height: "clamp(210px, 26vw, 340px)",
                  borderRadius: "1rem",
                  border: "1px solid rgba(255, 215, 120, 0.25)", // Edge sharpness
                  // True directional light illusion: brighter top, darker bottom
                  background: "linear-gradient(170deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.9) 100%)",
                  // Inner highlight on top edge, shadow on bottom edge, deep outer shadow
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -2px 10px rgba(0,0,0,0.8), 0 30px 60px rgba(0,0,0,0.95)",
                  willChange: "transform, opacity",
                  transition: "box-shadow 0.6s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)", 
                }}
              >
                {/* Felt, not seen, glow */}
                <div className="absolute inset-0 rounded-[1rem] shadow-[0_0_0px_rgba(212,169,77,0)] group-hover:shadow-[0_0_20px_rgba(212,169,77,0.15)] transition-shadow duration-700 pointer-events-none z-30" />

                {/* Profile image */}
                <img
                  src={member.img}
                  alt={member.name}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-1000 ease-out group-hover:scale-[1.03] opacity-95"
                  style={{ borderRadius: "0.95rem" }}
                />

                {/* Deep Gold Gradient Overlay for Text */}
                <div
                  className="absolute inset-0 z-10 transition-opacity duration-700 opacity-90 group-hover:opacity-100"
                  style={{
                    background:
                      "linear-gradient(to top, #0f0b06 0%, rgba(15,11,6,0.4) 40%, transparent 100%)",
                  }}
                />

                {/* Hover Interaction Layer */}
                <div className="absolute inset-0 z-20 transition-transform duration-600 group-hover:-translate-y-[6px]" />

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 w-full z-20 p-5 transform transition-transform duration-600 group-hover:-translate-y-[6px]">
                  {/* Subtle Top Divider Line (Base Gold) */}
                  <div className="w-5 h-[1px] bg-[#d4a94d] mb-3 opacity-40 group-hover:w-8 group-hover:opacity-80 transition-all duration-700" />
                  
                  {/* Name (Material Gold Gradient Illusion) */}
                  <p 
                    className="font-black text-lg leading-none uppercase tracking-wide"
                    style={goldTextGradient}
                  >
                    {member.name}
                  </p>
                  {/* Role */}
                  <p
                    className="text-[#d4a94d] font-bold uppercase mt-1.5 opacity-60"
                    style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}
                  >
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════
          FOREGROUND LAYER: Cinematic Text Mask
      ══════════════════════════════════════════ */}
      <div 
        ref={maskWrapperRef} 
        className="team-mask-overlay absolute inset-0 z-50 pointer-events-none flex items-center justify-center"
        style={{ willChange: "transform, opacity" }}
      >
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <mask id="ourTeamMaskCinematic">
              <rect width="100%" height="100%" fill="white" />
              <text
                x="50%"
                y="52%"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="18vw"
                fontFamily="'Antonio', sans-serif"
                fontWeight="900"
                fill="black"
                letterSpacing="-0.02em"
              >
                OUR TEAM
              </text>
            </mask>

            {/* Material Gold SVG Gradient for the Mask Stroke */}
            <linearGradient id="maskGoldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fff3c4" />
              <stop offset="40%" stopColor="#d4a94d" />
              <stop offset="100%" stopColor="#8c6b2a" />
            </linearGradient>
          </defs>

          {/* Solid Black Overlay */}
          <rect
            width="100%"
            height="100%"
            fill="#080808"
            mask="url(#ourTeamMaskCinematic)"
          />

          {/* Glowing cinematic stroke (Material Gold Border with frosted white fill) */}
          <text
            x="50%"
            y="52%"
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize="18vw"
            fontFamily="'Antonio', sans-serif"
            fontWeight="900"
            fill="rgba(255,255,255,0.12)"
            stroke="url(#maskGoldGradient)"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
            letterSpacing="-0.02em"
            className="drop-shadow-[0_0_10px_rgba(212,169,77,0.2)]"
          >
            OUR TEAM
          </text>
        </svg>
      </div>
    </section>
  );
};

export default TeamSection;
