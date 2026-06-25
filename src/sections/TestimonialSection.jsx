import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { testimonials } from "../constants";

gsap.registerPlugin(ScrollTrigger);

// Utility for material gold text
const goldTextGradient = {
  background: "linear-gradient(120deg, #fff3c4 0%, #d4a94d 40%, #8c6b2a 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

const TestimonialSection = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cardRefs = useRef([]);
  const bgParallaxRef = useRef(null);
  const headingRef = useRef(null);

  useGSAP(
    () => {
      const cards = cardRefs.current.filter(Boolean);
      if (cards.length === 0) return;

      // ══════════════════════════════════════════
      // 1. Signature Entrance (Lens Blur Reveal) 
      // ══════════════════════════════════════════
      // This is an autonomous entry animation that fires once when the section enters the viewport.
      const entryTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%", // Triggers when top of section hits 75% down the screen
          toggleActions: "play none none reverse", // Reverses if they scroll back up fast
        },
      });

      // Background powers on from black (Starts instantly at 0)
      entryTl.fromTo(
        bgParallaxRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 2, ease: "power2.inOut" },
        0
      );

      // Pre-Delay: Wait 0.15s before the text animates (Anticipation -> Focus)
      const focusTime = 0.15;

      // Select individual elements inside the heading to stagger them organically
      const revealItems = gsap.utils.toArray(".reveal-item", headingRef.current);

      // Camera physically "searches" then "locks"
      // Keyframes handle the Searching (Mid-state) -> Locking (Snap) sequence
      entryTl.fromTo(
        revealItems,
        { opacity: 0, filter: "blur(6px)", scale: 1.05, y: 20 },
        {
          keyframes: [
            // Phase 1: Searching (Slowly coming into focus, mid-state)
            { opacity: 0.8, filter: "blur(2px)", scale: 1.02, y: 5, duration: 0.6, ease: "power2.out" },
            // Phase 2: Locking (Snaps to sharp, overshoots slightly)
            { opacity: 1, filter: "blur(0px)", scale: 0.99, y: -2, duration: 0.5, ease: "power3.out" },
            // Phase 3: Holding (Micro snap recovery)
            { scale: 1, y: 0, duration: 0.25, ease: "power1.inOut" }
          ],
          stagger: () => 0.05 + Math.random() * 0.08 // Organic imperfect timing
        },
        focusTime
      );

      // Subtle Breathing: Makes the typography feel "alive" while holding focus
      entryTl.to(
        revealItems,
        { scale: 1.01, duration: 3, ease: "sine.inOut", yoyo: true, repeat: 1 },
        focusTime + 1.1
      );

      // Track (first card subject) follows the same search->lock physics
      entryTl.fromTo(
        trackRef.current,
        { opacity: 0, filter: "blur(6px)", x: 80, scale: 1.02 },
        {
          keyframes: [
            { opacity: 0.8, filter: "blur(2px)", x: 15, scale: 1.01, duration: 0.6, ease: "power2.out" },
            { opacity: 1, filter: "blur(0px)", x: -2, scale: 0.99, duration: 0.5, ease: "power3.out" },
            { x: 0, scale: 1, duration: 0.25, ease: "power1.inOut" }
          ]
        },
        focusTime + 0.2
      );

      // ══════════════════════════════════════════
      // 2. Background Depth Parallax
      // ══════════════════════════════════════════
      // This is scrubbed continuously to create depth while horizontal scrolling
      gsap.to(bgParallaxRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // ══════════════════════════════════════════
      // 3. Horizontal Scroll Timeline (Pinned)
      // ══════════════════════════════════════════
      const getScrollAmount = () => -(trackRef.current.scrollWidth - window.innerWidth + window.innerWidth * 0.2);

      const scrollTl = gsap.to(trackRef.current, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${trackRef.current.scrollWidth}`, // Scroll distance based on track width
          pin: true,
          scrub: 1, // Smooth catch-up
          invalidateOnRefresh: true, // Recalculate on resize
          anticipatePin: 1,
        },
      });

      // ══════════════════════════════════════════
      // 4. Parabolic Focus Effect using containerAnimation
      // ══════════════════════════════════════════
      // We must use a unified timeline for each card to prevent GSAP property conflicts
      // between the IN and OUT animations.
      cards.forEach((card) => {
        // Initial state for all cards before they enter the screen (Redundant but safe for GSAP)
        gsap.set(card, { scale: 0.85, opacity: 0.3, filter: "blur(6px)" });

        const cardTl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            containerAnimation: scrollTl,
            start: "left right", // Animation begins when card's left edge enters the right side of the screen
            end: "right left",   // Animation ends when card's right edge leaves the left side of the screen
            scrub: true,
          },
        });

        cardTl
          // Phase 1: Animate IN (from blurry/small to sharp/full)
          // Takes up ~28% of the scroll distance across the screen
          .to(card, {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            ease: "power2.out",
            duration: 1,
          })
          // Phase 2: HOLD (stay perfectly sharp while sliding across the middle)
          // Takes up ~44% of the scroll distance
          .to(card, {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.5,
          })
          // Phase 3: Animate OUT (from sharp back to blurry/small)
          // Takes up ~28% of the scroll distance
          .to(card, {
            scale: 0.85,
            opacity: 0.3,
            filter: "blur(6px)",
            ease: "power2.in",
            duration: 1,
          });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#000000] overflow-hidden flex items-center"
    >
      {/* ══════════════════════════════════════════
          BACKGROUND LAYER: Cinematic Base with Parallax
      ══════════════════════════════════════════ */}
      <div ref={bgParallaxRef} className="absolute inset-0 z-0 h-[120%] -top-[10%] opacity-0">
        {/* Warm Dark Background Gradient */}
        <div
          className="absolute inset-0"
          style={{
            background: "radial-gradient(circle at center, #110d06 0%, #000000 80%)",
          }}
        />

        {/* Organic Noise/Grain Layer */}
        <div
          className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* ══════════════════════════════════════════
          FOREGROUND LAYER: Content
      ══════════════════════════════════════════ */}
      {/* Sticky Header with Editorial Typography */}
      <div ref={headingRef} className="absolute top-[12%] left-[5%] md:left-[10%] z-20 pointer-events-none">
        <p
          className="reveal-item text-[0.65rem] font-black uppercase tracking-[0.6em] mb-3"
          style={{ ...goldTextGradient, opacity: 0, filter: "blur(6px)", transform: "scale(1.05) translateY(20px)" }}
        >
          The Verdict
        </p>
        <h2 className="text-white text-5xl md:text-7xl uppercase tracking-tighter leading-none drop-shadow-[0_0_15px_rgba(212,169,77,0.08)] flex gap-3 md:gap-5">
          <span className="reveal-item font-black inline-block" style={{ opacity: 0, filter: "blur(6px)", transform: "scale(1.05) translateY(20px)" }}>CLIENT</span>
          <span className="reveal-item font-light text-transparent bg-clip-text bg-gradient-to-r from-[#e5e5e5] to-[#737373] inline-block" style={{ opacity: 0, filter: "blur(6px)", transform: "scale(1.05) translateY(20px)" }}>
            FEEDBACK
          </span>
        </h2>
        <div className="reveal-item w-12 h-[1px] bg-gradient-to-r from-[#8c6b2a] to-transparent mt-6" style={{ opacity: 0, filter: "blur(6px)", transform: "scale(1.05) translateY(20px)" }} />
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="flex flex-row items-center gap-12 md:gap-24 px-[50vw] z-10 w-max"
        style={{ willChange: "transform, opacity, filter", opacity: 0, filter: "blur(6px)", transform: "translateX(80px) scale(1.02)" }}
      >
        {testimonials.map((testi, i) => (
          <div
            key={`testimonial-${i}`}
            ref={(el) => (cardRefs.current[i] = el)}
            className="group relative w-[85vw] md:w-[60vw] lg:w-[45vw] flex-shrink-0 p-10 md:p-16 rounded-2xl flex flex-col justify-between min-h-[400px] cursor-grab active:cursor-grabbing transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-3 hover:bg-[rgba(15,12,8,0.65)]"
            style={{
              // Glassmorphism base
              background: "rgba(10, 8, 5, 0.4)",
              backdropFilter: "blur(24px)",
              // Milled edge sharpness
              border: "1px solid rgba(255, 215, 120, 0.15)",
              // Directional top-light illusion
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 30px 60px rgba(0,0,0,0.6)",
              willChange: "transform, opacity, filter",
              
              // INITIAL STATE (PREVENTS FOUC)
              opacity: 0.3,
              transform: "scale(0.85)",
              filter: "blur(6px)",
            }}
          >
            {/* Ambient Hover Glow */}
            <div className="absolute inset-0 rounded-2xl shadow-[0_0_0px_rgba(212,169,77,0)] group-hover:shadow-[0_0_40px_rgba(212,169,77,0.12)] transition-shadow duration-700 pointer-events-none z-0" />

            {/* Giant Background Quote Watermark */}
            <span
              className="absolute top-4 left-6 text-[10rem] md:text-[14rem] leading-none font-serif opacity-[0.04] pointer-events-none select-none z-0 transition-opacity duration-700 group-hover:opacity-[0.08]"
              style={goldTextGradient}
            >
              "
            </span>

            {/* The Feedback Text */}
            <p className="relative z-10 text-xl md:text-2xl lg:text-[1.75rem] font-medium text-[#e5e5e5] leading-relaxed md:leading-loose group-hover:text-white transition-colors duration-700">
              {testi.text}
            </p>

            {/* Client Info Block */}
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pt-10 mt-10 border-t border-[rgba(212,169,77,0.15)] group-hover:border-[rgba(212,169,77,0.3)] transition-colors duration-700">
              <p
                className="font-black text-xl uppercase tracking-wider"
                style={goldTextGradient}
              >
                {testi.name}
              </p>
              
              <div className="flex items-center opacity-50 group-hover:opacity-80 transition-opacity duration-700">
                <p className="text-white font-bold uppercase text-xs tracking-[0.3em]">
                  {testi.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;
