
function Hero() {

  const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  };

  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <h1>
          BUILD YOUR <span>BEST BODY</span>
        </h1>

        <p>
          Transform your body and build a healthier lifestyle.
          Start your fitness journey with us today.
        </p>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => scrollToSection("workouts")}
          >
            Explore Workouts
          </button>

          <button
            className="secondary-btn"
            onClick={() => scrollToSection("registration")}
          >
            Get Started
          </button>

        </div>

      </div>

    </section>
  );
}

export default Hero;
