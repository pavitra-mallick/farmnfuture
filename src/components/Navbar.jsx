import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Search, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, signOut } = useAuth();
  
  const searchRef = useRef(null);

  // Close dropdowns on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      alert(`Searching for: ${e.target.value}`);
      setIsSearchOpen(false);
      e.target.value = '';
    }
  };

  return (
    <header className="navbar">
      <div className="container nav-container">
        {/* Mobile Menu Toggle */}
        <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <Link to="/" className="nav-logo">
          <img src="/logo.png" alt="Farm & Future logo" className="navbar-logo-img" />
          <span className="logo-text">Farm and Future</span>
        </Link>

        {/* Navigation Links */}
        <nav className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/shop" onClick={() => setIsMenuOpen(false)}>Shop</Link>
          <Link to="/about" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </nav>

        {/* Icons */}
        <div className="nav-icons">
          <div className="icon-wrapper" ref={searchRef}>
            <button className="icon-btn" onClick={() => setIsSearchOpen(!isSearchOpen)}>
              <Search size={20} />
            </button>
            {isSearchOpen && (
              <div className="search-dropdown">
                <input 
                  type="text" 
                  placeholder="Search products... (Press Enter)" 
                  autoFocus 
                  onKeyDown={handleSearch}
                />
              </div>
            )}
          </div>
          
          {user ? (
            <div className="nav-user-menu" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold' }}>{user.email?.split('@')[0] || 'User'}</span>
              <Link to="/dashboard" className="icon-btn nav-avatar-link" title="Dashboard" style={{ border: 'none', background: 'transparent', padding: 0 }}>
                <img 
                  src={user.profile?.avatar_url || user.metadata?.avatar_url || user.metadata?.picture || `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.email}`} 
                  alt="User Avatar" 
                  style={{ width: '28px', height: '28px', borderRadius: '50%', objectFit: 'cover', backgroundColor: '#e0e0e0' }} 
                />
              </Link>
            </div>
          ) : (
            <Link to="/auth" className="icon-btn" title="Sign In">
              <User size={20} />
            </Link>
          )}
          
          <Link to="/cart" className="icon-btn cart-icon-wrapper">
            <ShoppingCart size={20} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
