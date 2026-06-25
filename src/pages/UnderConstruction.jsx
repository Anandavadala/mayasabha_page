import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const serviceDetails = {
  "data-management": {
    title: "Data Management",
    icon: "🗄️",
  },
  "post-production": {
    title: "Post Production",
    icon: "🎬",
  },
  "publicity-design": {
    title: "Publicity Design",
    icon: "🎨",
  },
};

const UnderConstruction = () => {
  const { service } = useParams();
  const details = serviceDetails[service] || { title: "Service", icon: "🎬" };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background film grain texture */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Gold top bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#FFC107] to-transparent" />

      {/* Back button */}
      <Link
        to="/"
        className="absolute top-8 left-8 text-[#FFC107] text-sm font-bold uppercase tracking-widest flex items-center gap-2 hover:gap-4 transition-all duration-300"
      >
        ← Back to Home
      </Link>

      {/* Logo */}
      <p className="text-[#FFC107] text-xs font-bold uppercase tracking-[0.4em] mb-8">
        Māyasabha Studios
      </p>

      {/* Icon */}
      <div className="text-7xl mb-8">{details.icon}</div>

      {/* Service Title */}
      <h1 className="text-white text-5xl md:text-7xl font-black uppercase tracking-tight text-center mb-4 leading-none">
        {details.title}
      </h1>

      {/* Gold divider */}
      <div className="w-24 h-1 bg-[#FFC107] rounded-full my-8" />

      {/* Under Construction message */}
      <div className="text-center max-w-xl">
        <p className="text-[#FFC107] text-xl md:text-2xl font-bold uppercase tracking-[0.3em] mb-4">
          🚧 Under Construction
        </p>
        <p className="text-[#888888] text-base md:text-lg font-paragraph leading-relaxed">
          We're working hard to bring you something amazing. 
          This page will be ready soon. Stay tuned for updates!
        </p>
      </div>

      {/* Film strip decoration */}
      <div className="absolute bottom-0 left-0 right-0 flex gap-0 opacity-10 pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <div key={i} className="flex-none w-12 h-6 border border-[#FFC107] mx-[2px] rounded-sm" />
        ))}
      </div>
    </div>
  );
};

export default UnderConstruction;
