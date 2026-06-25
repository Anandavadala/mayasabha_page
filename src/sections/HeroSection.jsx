const HeroSection = () => {
  return (
    <section className="bg-main-bg">
      <div className="hero-container">
        <video
          src={`${import.meta.env.BASE_URL}videos/hero-bg2.mp4`}
          autoPlay
          muted
          playsInline
          loop
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default HeroSection;
