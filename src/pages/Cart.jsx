import { Link } from 'react-router-dom';
import { Trash2, ArrowRight, ArrowLeft, Plus, Minus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateCount, cartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="cart-page empty-cart">
        <div className="container">
          <h2>Your cart is empty</h2>
          <p>Looks like you haven't added any products to your cart yet.</p>
          <Link to="/shop" className="btn btn-primary mt-4">
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        
        <div className="cart-container">
          <div className="cart-items">
            <div className="cart-header">
              <span className="col-product">Product</span>
              <span className="col-price">Price</span>
              <span className="col-qty">Quantity</span>
              <span className="col-total">Total</span>
              <span className="col-action"></span>
            </div>
            
            <div className="cart-body">
              {cartItems.map((item, index) => (
                <div key={index} className="cart-row">
                  <div className="col-product">
                    <img src={item.product.image} alt={item.product.name} />
                    <div className="product-details">
                      <Link to={`/product/${item.product.id}`}>{item.product.name}</Link>
                      <span className="pack-size">Pack: {item.quantityStr}</span>
                    </div>
                  </div>
                  
                  <div className="col-price">
                    ₹{item.price.toFixed(2)}
                  </div>
                  
                  <div className="col-qty">
                    <div className="qty-control">
                      <button onClick={() => updateCount(item.product.id, item.quantityStr, item.count - 1)}><Minus size={14}/></button>
                      <span>{item.count}</span>
                      <button onClick={() => updateCount(item.product.id, item.quantityStr, item.count + 1)}><Plus size={14}/></button>
                    </div>
                  </div>
                  
                  <div className="col-total">
                    ₹{(item.price * item.count).toFixed(2)}
                  </div>
                  
                  <div className="col-action">
                    <button 
                      className="remove-btn"
                      onClick={() => removeFromCart(item.product.id, item.quantityStr)}
                      aria-label="Remove item"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="cart-actions">
              <Link to="/shop" className="back-to-shop">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
            </div>
          </div>
          
          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <div className="summary-row">
              <span>Shipping</span>
              <span>{cartTotal > 500 ? 'Free' : '₹50.00'}</span>
            </div>
            
            <div className="summary-row total">
              <span>Total</span>
              <span>₹{(cartTotal + (cartTotal > 500 ? 0 : 50)).toFixed(2)}</span>
            </div>
            
            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Proceed to Checkout <ArrowRight size={20} />
            </Link>
            
            <div className="secure-checkout">
              <p>Secure checkout guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
