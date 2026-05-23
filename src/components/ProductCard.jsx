import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const defaultQuantity = '1kg';
  
  const handleAddToCart = (e) => {
    e.preventDefault(); // Prevent navigating to product detail
    addToCart(product, defaultQuantity, product.basePrice, 1);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-image-container">
        <div 
          className="product-color-backdrop" 
          style={{ backgroundColor: product.colorCode }}
        ></div>
        <img src={product.image} alt={product.name} className="product-image" />
        <span className="product-badge">100% Natural</span>
      </div>
      
      <div className="product-info">
        <p className="product-category">Premium Atta</p>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-tagline">{product.tagline}</p>
        
        <div className="product-bottom">
          <div className="product-price">
            <span className="currency">₹</span>
            <span className="amount">{product.basePrice}</span>
            <span className="unit">/ {defaultQuantity}</span>
          </div>
          
          <button 
            className="add-to-cart-btn" 
            onClick={handleAddToCart}
            aria-label="Add to cart"
          >
            <ShoppingBag size={20} />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
