import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, User } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-section brand-section">
          <Link to="/" className="footer-logo">
            <span className="logo-text">Farm<span className="logo-amp">&</span>Future</span>
          </Link>
          <p className="brand-description">
            Premium quality agricultural products directly from farms to your home. Dedicated to health, wellness, and purity.
          </p>
          <div className="social-links">
            <a href="#" className="social-link-text">Facebook</a>
            <a href="#" className="social-link-text">Instagram</a>
            <a href="#" className="social-link-text">Twitter</a>
          </div>
        </div>

        <div className="footer-section links-section">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop Atta</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-section links-section">
          <h4 className="footer-heading">Customer Service</h4>
          <ul className="footer-links">
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/shipping">Shipping Policy</Link></li>
            <li><Link to="/returns">Returns & Refunds</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>

        <div className="footer-section contact-section">
          <h4 className="footer-heading">Contact Us</h4>
          <div className="contact-info">
            <div className="contact-item">
              <MapPin size={18} className="contact-icon" />
              <span>H.No-31/2, Vijay Nagar, Rewari, Haryana 123401</span>
            </div>
            <div className="contact-item">
              <Phone size={18} className="contact-icon" />
              <span>+91 9992334438, 9992908205</span>
            </div>
            <div className="contact-item" style={{alignItems: 'flex-start'}}>
              <User size={18} className="contact-icon" />
              <span>Proprietor: Kamal Kumar<br/><span style={{fontSize: '0.8rem', opacity: 0.8}}>(MBA, MA, B.ed, CA- Inter, B.com)</span></span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} Farm & Future. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
