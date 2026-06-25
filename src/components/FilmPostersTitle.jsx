import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { SplitText } from "gsap/all";

const FilmPostersTitle = () => {
  useGSAP(() => {
    const firstTextSplit = SplitText.create(".first-text-split h1", {
      type: "chars",
    });
    const secondTextSplit = SplitText.create(".second-text-split h1", {
      type: "chars",
    });

    gsap.from(firstTextSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 30%",
      },
    });

    gsap.to(".flavor-text-scroll", {
      duration: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 10%",
      },
    });

    gsap.from(secondTextSplit.chars, {
      yPercent: 200,
      stagger: 0.02,
      ease: "power1.inOut",
      scrollTrigger: {
        trigger: ".flavor-section",
        start: "top 1%",
      },
    });
  });

  return (
    <div className="general-title flex flex-col justify-center items-center h-full gap-1 px-4 md:px-12 w-full">
      <div className="overflow-hidden py-2 first-text-split w-full flex justify-center">
        <h1 className="text-white font-bold uppercase tracking-normal leading-tight whitespace-nowrap" style={{fontSize: "clamp(2rem, 5vw, 5rem)"}}>
          The featured
        </h1>
      </div>

      <div
        style={{
          clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)",
        }}
        className="flavor-text-scroll"
      >
        <div className="bg-[#FFC107] py-2 md:py-3 px-6 md:px-8 rounded shadow-[0_0_20px_rgba(255,193,7,0.4)]">
          <h2 className="text-[#111111] font-black uppercase tracking-normal leading-none whitespace-nowrap" style={{fontSize: "clamp(2.2rem, 5.5vw, 5.5rem)"}}>
            production
          </h2>
        </div>
      </div>

      <div className="overflow-hidden py-2 second-text-split w-full flex justify-center">
        <h1 className="text-white font-bold uppercase tracking-normal leading-tight whitespace-nowrap" style={{fontSize: "clamp(1.5rem, 3.8vw, 4rem)"}}>
          we created proudly
        </h1>
      </div>
    </div>
  );
};

export default FilmPostersTitle;
