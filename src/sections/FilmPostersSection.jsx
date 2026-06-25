import FilmPostersTitle from "../components/FilmPostersTitle";
import FilmPostersSlider from "../components/FilmPostersSlider";

const FilmPostersSection = () => {
  return (
    <section className="flavor-section relative bg-[#0f0f0f] overflow-hidden z-10">
      {/* Full width container */}
      <div className="relative w-full h-full flex items-center justify-center">
        
        {/* Title — absolute on the left, exits via GSAP */}
        <div className="absolute left-0 top-0 h-full w-[55%] flex items-center justify-start pl-10 lg:pl-20 z-20">
          <FilmPostersTitle />
        </div>

        {/* Card deck — starts centered, fans out via GSAP */}
        <div className="w-full h-full flex items-center justify-center">
          <FilmPostersSlider />
        </div>

      </div>
    </section>
  );
};

export default FilmPostersSection;
