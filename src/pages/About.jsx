import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-header">
        <div className="container">
          <h1 className="about-title">About Farm & Future</h1>
          <p className="about-subtitle">Nourishing families, empowering farmers, and redefining everyday wellness.</p>
        </div>
      </div>
      
      <div className="container about-container">
        <section className="about-section">
          <div className="about-content">
            <h2>Our Story</h2>
            <p>
              Farm & Future was born out of a simple idea: that everyday nutrition should be pure, unadulterated, and tailored to specific health needs. We realized that traditional milling processes often stripped grains of their essential nutrients, and standard atta didn't cater to the diverse dietary goals of modern families.
            </p>
            <p>
              We decided to bridge the gap between traditional farming and modern nutritional science. By partnering directly with local farmers who practice sustainable agriculture, we source the highest quality grains. Our state-of-the-art, minimal-processing facilities ensure that every pinch of our atta retains its natural goodness, fiber, and vitamins.
            </p>
          </div>
          <div className="about-image">
            <img src="/images/about1.png" alt="Farmer in wheat field" />
          </div>
        </section>

        <section className="about-section reverse">
          <div className="about-content">
            <h2>Our Mission</h2>
            <p>
              Our mission is to bring 100% natural, health-focused agricultural products directly from farms to your home. We are committed to transparency, sustainability, and creating products that genuinely improve your lifestyle—whether you are managing weight, controlling blood sugar, or building muscle.
            </p>
            <p>
              At Farm & Future, we believe that a healthier tomorrow starts with the food we consume today.
            </p>
          </div>
          <div className="about-image">
            <img src="/images/about2.png" alt="Beautiful green field" />
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
