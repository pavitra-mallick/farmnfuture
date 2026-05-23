import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ArrowRight, Leaf, Heart, Activity } from 'lucide-react';
import './Home.css';

const Home = () => {
  // Select a few products for featured sections
  const featuredProducts = products.slice(0, 3);
  const newProducts = products.slice(3, 6);

  return (
    <div className="home-page">
      <HeroSection />

      {/* Features Section */}
      <section className="features-section">
        <div className="container features-container">
          <div className="feature-box">
            <div className="feature-icon"><Leaf size={32} /></div>
            <h3>100% Natural</h3>
            <p>Sourced directly from farmers, ensuring purity in every grain.</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon"><Heart size={32} /></div>
            <h3>Health Focused</h3>
            <p>Specialized blends for diverse health needs and dietary goals.</p>
          </div>
          <div className="feature-box">
            <div className="feature-icon"><Activity size={32} /></div>
            <h3>Nutrient Rich</h3>
            <p>Preserving natural vitamins and minerals through careful milling.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="products-section">
        <div className="container">
          <h2 className="section-title">Our Best Sellers</h2>
          <div className="product-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="view-all-container">
            <Link to="/shop" className="btn btn-outline">
              View All Products <ArrowRight size={20} style={{ marginLeft: '8px' }} />
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="container promo-container">
          <div className="promo-content">
            <h2>Experience the Purity of Traditional Milling</h2>
            <p>Our stone-milled process ensures that all the natural nutrients, fibers, and vitamins are retained in every grain. Discover the difference of real, unadulterated flour.</p>
            <Link to="/about" className="btn btn-outline">Learn Our Story</Link>
          </div>
          <div className="promo-image">
            <img src="/images/promo.png" alt="Traditional stone milling" />
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="products-section bg-beige">
        <div className="container">
          <h2 className="section-title">New Arrivals</h2>
          <div className="product-grid">
            {newProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
