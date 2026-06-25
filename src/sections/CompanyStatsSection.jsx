import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/all";
import gsap from "gsap";

const CompanyStatsSection = () => {
  useGSAP(() => {
    const titleSplit = SplitText.create(".nutrition-title", { type: "chars" });

    gsap.from(titleSplit.chars, {
      yPercent: 100,
      stagger: 0.02,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top center",
      },
    });

    gsap.to(".nutrition-text-scroll", {
      duration: 1,
      opacity: 1,
      clipPath: "polygon(100% 0, 0 0, 0 100%, 100% 100%)",
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top 80%",
      },
    });

    // Stagger the detail items
    gsap.from(".detail-item", {
      opacity: 0,
      y: 30,
      stagger: 0.1,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: ".nutrition-section",
        start: "top 50%",
      },
    });
  });

  const details = [
    { label: "Script to Screen", value: "100%" },
    { label: "In-house Editing", value: "4K" },
    { label: "Dolby Audio", value: "7.1" },
    { label: "VFX Shots", value: "250+" },
    { label: "Color Grading", value: "HDR" },
  ];

  return (
    <section className="nutrition-section bg-[#0a0a0a] overflow-hidden">

      {/* Big background film strip decoration */}
      <div className="w-full overflow-hidden opacity-10 pointer-events-none select-none">
        <div className="flex gap-0">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="flex-none w-16 h-8 border border-[#FFC107] mx-1 rounded-sm" />
          ))}
        </div>
      </div>

      <div className="flex md:flex-row flex-col justify-between md:px-10 px-5 mt-14 md:mt-0 pb-20">
        {/* Left: Heading */}
        <div className="relative inline-block md:translate-y-20">
          <div className="relative flex flex-col justify-center items-start gap-8">
            <div className="overflow-hidden">
              <h1 className="nutrition-title text-white text-5xl md:text-7xl xl:text-8xl font-black uppercase leading-none tracking-tight">
                Crafted
              </h1>
            </div>

            <div
              style={{ clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)" }}
              className="nutrition-text-scroll opacity-0"
            >
              <div className="bg-[#FFC107] py-3 px-6 md:px-8 rounded shadow-[0_0_20px_rgba(255,193,7,0.3)]">
                <h2 className="text-[#111111] text-4xl md:text-6xl xl:text-7xl font-black uppercase leading-none tracking-tight whitespace-nowrap">
                  with Passion
                </h2>
              </div>
            </div>

            <p className="nutrition-title text-[#888] text-base md:text-lg font-paragraph max-w-sm leading-relaxed">
              Every frame is meticulously crafted using industry-grade tools, 
              passionate storytellers, and cutting-edge technology.
            </p>
          </div>
        </div>

        {/* Right: Technical Details */}
        <div className="nutrition-box flex items-end mt-16 md:mt-0">
          <div className="list-wrapper bg-[#111111] border border-[#222] rounded-2xl mx-auto px-8 py-8 flex flex-wrap md:flex-nowrap gap-6 md:gap-0 justify-between items-center shadow-[0_10px_40px_rgba(0,0,0,0.6)]">
            {details.map((d, i) => (
              <div key={i} className="detail-item relative flex-1 min-w-[100px] flex flex-col items-center text-center">
                <p className="text-[#888] text-xs md:text-sm font-bold uppercase tracking-[0.2em]">{d.label}</p>
                <p className="text-[#FFC107] text-xs mt-1 uppercase tracking-wider">standard</p>
                <p className="text-white text-3xl md:text-4xl font-black tracking-tighter mt-1">
                  {d.value}
                </p>

                {/* Divider */}
                {i !== details.length - 1 && (
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 h-16 w-px bg-[#333] hidden md:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyStatsSection;
