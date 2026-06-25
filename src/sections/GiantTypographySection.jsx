import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef } from "react";
import { Link } from "react-router-dom";

const stats = [
  { number: "10+", label: "Films Produced", color: "#FFC107" },
  { number: "50+", label: "Happy Clients",  color: "#FFFFFF" },
  { number: "5+",  label: "Years of Experience", color: "#FFC107" },
  { number: "3",   label: "Industry Awards", color: "#FFFFFF" },
];

const GiantTypographySection = () => {
  const sectionRef = useRef();

  useGSAP(() => {
    // Stats count-up animation
    gsap.from(".stat-item", {
      opacity: 0,
      y: 60,
      stagger: 0.15,
      duration: 1,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
      },
    });

    // Horizontal marquee ticker
    gsap.to(".marquee-track", {
      xPercent: -50,
      duration: 18,
      ease: "none",
      repeat: -1,
    });

    // Clip-path reveal for each service title
    gsap.utils.toArray(".service-bar").forEach((bar, i) => {
      gsap.fromTo(
        bar,
        { clipPath: "polygon(0 0, 0 0, 0 100%, 0% 100%)", opacity: 0 },
        {
          clipPath: "polygon(0% 0%, 100% 0, 100% 100%, 0% 100%)",
          opacity: 1,
          duration: 1,
          delay: i * 0.12,
          ease: "circ.out",
          scrollTrigger: {
            trigger: ".services-block",
            start: "top 70%",
          },
        }
      );
    });
  }, { scope: sectionRef });

  const services = [
    { label: "Film Production",      bg: "#FFC107", color: "#111111" },
    { label: "Post Production",       bg: "#1a1a1a", color: "#FFFFFF" },
    { label: "Script Writing",        bg: "#FFC107", color: "#111111" },
    { label: "VFX & Color Grading",  bg: "#1a1a1a", color: "#FFFFFF" },
  ];

  return (
    <section ref={sectionRef} className="benefit-section bg-[#111111] overflow-hidden">

      {/* ── Stats Row ── */}
      <div className="container mx-auto px-6 md:px-16 py-24">
        <p className="text-[#FFC107] text-sm font-bold uppercase tracking-[0.3em] mb-4 text-center">
          By The Numbers
        </p>
        <h2 className="text-white text-3xl md:text-5xl font-bold text-center mb-16 leading-tight">
          Trusted by filmmakers,<br/> loved by audiences.
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="stat-item flex flex-col items-center text-center group">
              {/* Number */}
              <span
                className="text-6xl md:text-7xl xl:text-8xl font-black leading-none tracking-tighter"
                style={{ color: stat.color }}
              >
                {stat.number}
              </span>
              {/* Divider */}
              <div className="w-10 h-[2px] bg-[#FFC107] my-3 group-hover:w-16 transition-all duration-300" />
              {/* Label */}
              <span className="text-[#888888] text-sm md:text-base font-bold uppercase tracking-[0.2em]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scrolling Ticker ── */}
      <div className="overflow-hidden border-y border-[#222222] py-5 bg-[#0a0a0a]">
        <div className="marquee-track flex gap-16 whitespace-nowrap w-[200%]">
          {[...Array(2)].map((_, dupIdx) => (
            <div key={dupIdx} className="flex gap-16 items-center flex-none">
              {["Film Production", "Post Production", "VFX", "Color Grading", "Scriptwriting", "Direction", "Cinematography", "Sound Design"].map((item, i) => (
                <span key={i} className="flex items-center gap-6 text-white text-xl font-bold uppercase tracking-widest">
                  {item}
                  <span className="text-[#FFC107] text-2xl">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ── Services Block ── */}
      <div className="services-block container mx-auto px-6 md:px-16 py-24">
        <p className="text-[#FFC107] text-sm font-bold uppercase tracking-[0.3em] mb-4 text-center">
          What We Do
        </p>
        <h2 className="text-white text-3xl md:text-5xl font-bold text-center mb-16 leading-tight">
          Our Best Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {[
            {
              num: "01",
              label: "Data Management",
              desc: "Structured data pipelines, digital archiving and asset management for your productions.",
              slug: "data-management",
              img: `${import.meta.env.BASE_URL}images/svc-data.png`,
            },
            {
              num: "02",
              label: "Post Production",
              desc: "Precision editing, seamless sound design and professional color grading.",
              slug: "post-production",
              img: `${import.meta.env.BASE_URL}images/svc-post.png`,
            },
            {
              num: "03",
              label: "Publicity Design",
              desc: "Striking visuals, posters and campaign designs that make your film unforgettable.",
              slug: "publicity-design",
              img: `${import.meta.env.BASE_URL}images/svc-publicity.png`,
            },
          ].map((svc, i) => (
            <Link
              key={i}
              to={`/service/${svc.slug}`}
              className="service-bar group relative overflow-hidden rounded-2xl cursor-pointer block no-underline"
              style={{ height: "420px" }}
            >
              {/* Background Image */}
              <div className="absolute inset-0 bg-[#1a1a1a]">
                <img
                  src={svc.img}
                  alt={svc.label}
                  className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />

              {/* Gold top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFC107] to-transparent z-20" />

              {/* Number badge */}
              <div className="absolute top-5 left-5 z-20 text-[#FFC107] text-xs font-black tracking-widest uppercase border border-[#FFC107] px-3 py-1 rounded-full">
                {svc.num}
              </div>

              {/* Bottom content */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-6">
                <h3 className="text-white text-2xl md:text-3xl font-black uppercase tracking-wide leading-tight mb-2 group-hover:text-[#FFC107] transition-colors duration-300">
                  {svc.label}
                </h3>
                <p className="text-[#aaaaaa] text-sm font-paragraph leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 max-h-0 group-hover:max-h-20 overflow-hidden transition-all">
                  {svc.desc}
                </p>
                <div className="mt-3 w-10 h-[3px] bg-[#FFC107] rounded-full group-hover:w-20 transition-all duration-500" />
              </div>
            </Link>
          ))}
        </div>
      </div>

    </section>
  );
};

export default GiantTypographySection;
