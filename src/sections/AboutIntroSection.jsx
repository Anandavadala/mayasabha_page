import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useRef } from "react";

const AboutIntroSection = () => {
  const sectionRef = useRef(null);
  
  useGSAP(() => {
    // 1. Reveal "ABOUT US" tag
    gsap.from(".about-tag", {
      opacity: 0,
      x: -50,
      duration: 1,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      }
    });

    // 2. Cinematic Word Reveal for main heading
    const headingSplit = new SplitText(".about-heading", { type: "words, lines" });
    gsap.from(headingSplit.words, {
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".about-heading",
        start: "top 80%",
      }
    });

    // 3. Paragraphs fade in
    gsap.from(".about-paragraph", {
      opacity: 0,
      y: 30,
      stagger: 0.2,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".about-heading",
        start: "top 80%",
      }
    });

    // 4. Parallax for the "5+" Box
    gsap.to(".experience-box", {
      yPercent: -20,
      ease: "none",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });

    // 5. Image scale reveal
    gsap.from(".about-image-overlay", {
      height: "100%",
      duration: 1.5,
      ease: "power3.inOut",
      scrollTrigger: {
        trigger: ".about-image-container",
        start: "top 70%",
      }
    });
    
    // Scale image slightly for parallax effect
    gsap.to(".about-image", {
      scale: 1.1,
      ease: "none",
      scrollTrigger: {
        trigger: ".about-image-container",
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      }
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative bg-[#111111] py-24 md:py-32 lg:py-40 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 xl:px-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Visuals */}
          <div className="relative order-2 lg:order-1 mt-12 lg:mt-0 px-4 sm:px-12 lg:px-0">
            {/* The Image Container */}
            <div className="about-image-container relative w-full h-[400px] sm:h-[500px] lg:h-[600px] rounded-2xl overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-[#1A1A1A]">
                {/* Fallback stylish gradient if no image */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#2a2a2a] to-[#111111] opacity-50"></div>
                {/* Real Image Placeholder */}
                <img 
                  src={`${import.meta.env.BASE_URL}images/about-photo.png`}
                  alt="About Mayasabha" 
                  className="about-image w-full h-full object-cover md:object-contain p-4 opacity-90"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = `${import.meta.env.BASE_URL}images/hero-bg.jpg`; // fallback
                    e.target.className = "about-image w-full h-full object-cover opacity-20 grayscale";
                  }}
                />
              </div>
              {/* Overlay for reveal animation */}
              <div className="about-image-overlay absolute inset-x-0 bottom-0 bg-[#111111] z-10"></div>
            </div>

            {/* The Golden 5+ Box */}
            <div className="experience-box absolute top-4 left-0 sm:top-8 sm:left-4 lg:-top-10 lg:-left-12 bg-[#FFC107] text-[#111111] w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-xl shadow-[0_10px_30px_rgba(255,193,7,0.3)] flex flex-col justify-center items-center p-4 z-20 border-4 border-[#111111]">
              <span className="text-5xl sm:text-6xl md:text-7xl font-black leading-none tracking-tighter">5+</span>
              <span className="text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest mt-2 text-center leading-tight">
                Years of<br/>Experience
              </span>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="flex flex-col items-start order-1 lg:order-2">
            <h3 className="about-tag text-[#FFC107] text-lg md:text-xl font-bold uppercase tracking-[0.3em] mb-6 flex items-center gap-4">
              <span className="w-12 h-[2px] bg-[#FFC107]"></span>
              About Us
            </h3>
            
            <h2 className="about-heading text-white text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-[1.1] tracking-tight mb-10">
              We are a team of dedicated individuals who work hard together to achieve great things
            </h2>

            <div className="space-y-6 border-l-2 border-[#333333] pl-6 md:pl-8 ml-2">
              <p className="about-paragraph text-[#B0B0B0] text-lg sm:text-xl font-paragraph leading-relaxed">
                <span className="text-white font-semibold">Mayasabha Studios</span> is a premier film production and post-production studio based in Hyderabad, India.
              </p>
              
              <p className="about-paragraph text-[#B0B0B0] text-lg sm:text-xl font-paragraph leading-relaxed">
                We specialize in end-to-end film production, from ideation and scriptwriting to shooting, editing, and final delivery.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutIntroSection;
