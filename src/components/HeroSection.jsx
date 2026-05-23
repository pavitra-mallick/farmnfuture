import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-background"></div>
      <div className="container hero-container">
        <div className="hero-content">
          <span className="hero-subtitle">100% Pure & Natural</span>
          <h1 className="hero-title">Nourish Your Body, <br />Elevate Your Life</h1>
          <p className="hero-description">
            Discover our premium range of health-focused atta, crafted to support your wellness journey from our farms to your home.
          </p>
          <div className="hero-buttons">
            <Link to="/shop" className="btn btn-primary">
              Shop Now <ArrowRight size={20} style={{ marginLeft: '8px' }} />
            </Link>
            <Link to="/about" className="btn btn-outline" style={{ color: 'var(--white)', borderColor: 'var(--white)' }}>
              Our Story
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
