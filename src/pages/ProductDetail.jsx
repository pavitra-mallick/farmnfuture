import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Check, Truck, ArrowLeft, Plus, Minus, ShoppingCart } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState('2kg');
  const [count, setCount] = useState(1);
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const foundProduct = products.find(p => p.id === id);
    setProduct(foundProduct);
    setCurrentImageIndex(0);
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>;
  }

  const currentVariant = product.variants?.find(v => v.weight === selectedQuantity) || product.variants?.[0] || { price: 0 };
  const currentPrice = currentVariant.price.toFixed(2);

  const handleAddToCart = () => {
    addToCart(product, selectedQuantity, parseFloat(currentPrice), count);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        <Link to="/shop" className="back-link">
          <ArrowLeft size={16} /> Back to Shop
        </Link>
        
        <div className="product-detail-container">
          {/* Image Gallery */}
          <div className="product-gallery">
            <div className="main-image-container" style={{ backgroundColor: `${product.colorCode}20` }}>
              <img src={(product.images && product.images.length > 0) ? product.images[currentImageIndex] : product.image} alt={product.name} className="main-image" />
            </div>
            {product.images && product.images.length > 1 && (
              <div className="thumbnail-strip">
                {product.images.map((img, idx) => (
                  <button 
                    key={idx} 
                    className={`thumbnail-btn ${currentImageIndex === idx ? 'active' : ''}`}
                    onClick={() => setCurrentImageIndex(idx)}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          {/* Product Info */}
          <div className="product-info-detail">
            <p className="category-label">Premium Atta</p>
            <h1 className="product-title">{product.name}</h1>
            <p className="product-tagline-lg">{product.tagline}</p>
            
            <div className="price-section">
              <span className="currency">₹</span>
              <span className="amount">{currentPrice}</span>
            </div>
            
            <p className="product-description-lg">{product.description}</p>
            
            <div className="features-list">
              {product.features.map((feature, idx) => (
                <div key={idx} className="feature-item">
                  <Check size={16} className="check-icon" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
            
            <div className="ideal-for">
              <strong>Ideal for:</strong> {product.idealFor}
            </div>
            
            <div className="lab-tested-badge" style={{ marginTop: '1rem', color: 'var(--primary-green)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Check size={18} />
              <span>100% lab tested products</span>
            </div>
            
            <hr className="divider" />
            
            {/* Quantity Selector */}
            <div className="selector-section">
              <h4 className="selector-title">Select Pack Size</h4>
              <div className="quantity-options">
                {product.variants?.map(variant => (
                  <button 
                    key={variant.weight}
                    className={`size-btn ${selectedQuantity === variant.weight ? 'active' : ''}`}
                    onClick={() => setSelectedQuantity(variant.weight)}
                  >
                    {variant.weight}
                  </button>
                ))}
              </div>
            </div>
            
            {/* Count & Add to Cart */}
            <div className="action-section">
              <div className="count-selector">
                <button onClick={() => setCount(prev => Math.max(1, prev - 1))}><Minus size={16} /></button>
                <span>{count}</span>
                <button onClick={() => setCount(prev => prev + 1)}><Plus size={16} /></button>
              </div>
              
              <button 
                className={`btn btn-primary add-to-cart-lg ${added ? 'added' : ''}`}
                onClick={handleAddToCart}
              >
                {added ? 'Added to Cart!' : <><ShoppingCart size={20} style={{ marginRight: '8px' }}/> Add to Cart</>}
              </button>
            </div>
            
            <div className="delivery-info">
              <Truck size={20} className="delivery-icon" />
              <span>Free delivery on orders over ₹500. Usually dispatches in 24 hours.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
