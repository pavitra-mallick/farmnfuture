import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { insforge } from '../lib/insforge';
import { useEffect } from 'react';
import './Checkout.css';

const Checkout = () => {
  const { cartTotal, cartItems, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    paymentMethod: 'card'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const shipping = cartTotal > 500 ? 0 : 50;
  const total = cartTotal + shipping;

  useEffect(() => {
    if (!user && cartItems.length > 0) {
      navigate('/auth', { state: { from: { pathname: '/checkout' } } });
    }
  }, [user, cartItems.length, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;
    
    try {
      const { error } = await insforge.database.from('orders').insert([{
        user_id: user.id,
        items: cartItems,
        total: total,
        contact_info: {
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: formData.phone
        },
        shipping_address: {
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode
        },
        payment_method: formData.paymentMethod
      }]);
      
      if (error) throw error;
      
      setIsSuccess(true);
      clearCart();
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (err) {
      alert("Failed to place order: " + err.message);
    }
  };

  if (cartItems.length === 0 && !isSuccess) {
    navigate('/shop');
    return null;
  }

  if (isSuccess) {
    return (
      <div className="checkout-success">
        <div className="container">
          <CheckCircle size={80} className="success-icon" />
          <h1>Order Confirmed!</h1>
          <p>Thank you for shopping with Farm & Future. Your order has been placed successfully.</p>
          <p className="redirect-text">Redirecting to homepage...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="page-title">Checkout</h1>
        
        <div className="checkout-container">
          <div className="checkout-form-section">
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h2>Contact Information</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name</label>
                    <input type="text" name="firstName" required onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>Last Name</label>
                    <input type="text" name="lastName" required onChange={handleChange} />
                  </div>
                  <div className="form-group full-width">
                    <label>Email Address</label>
                    <input type="email" name="email" required onChange={handleChange} />
                  </div>
                  <div className="form-group full-width">
                    <label>Phone Number</label>
                    <input type="tel" name="phone" required onChange={handleChange} />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>Shipping Address</h2>
                <div className="form-grid">
                  <div className="form-group full-width">
                    <label>Street Address</label>
                    <input type="text" name="address" required onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>City</label>
                    <input type="text" name="city" required onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input type="text" name="state" required onChange={handleChange} />
                  </div>
                  <div className="form-group">
                    <label>PIN Code</label>
                    <input type="text" name="zipCode" required onChange={handleChange} />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h2>Payment Method</h2>
                <div className="payment-options">
                  <label className={`payment-option ${formData.paymentMethod === 'card' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="card" 
                      checked={formData.paymentMethod === 'card'}
                      onChange={handleChange} 
                    />
                    <span>Credit / Debit Card</span>
                  </label>
                  <label className={`payment-option ${formData.paymentMethod === 'upi' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="upi" 
                      checked={formData.paymentMethod === 'upi'}
                      onChange={handleChange} 
                    />
                    <span>UPI / QR</span>
                  </label>
                  <label className={`payment-option ${formData.paymentMethod === 'cod' ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value="cod" 
                      checked={formData.paymentMethod === 'cod'}
                      onChange={handleChange} 
                    />
                    <span>Cash on Delivery</span>
                  </label>
                </div>
              </div>

              <button type="submit" className="btn btn-primary place-order-btn">
                Place Order (₹{total.toFixed(2)})
              </button>
            </form>
          </div>
          
          <div className="checkout-summary-section">
            <div className="checkout-summary">
              <h3>Order Summary</h3>
              
              <div className="summary-items">
                {cartItems.map((item, index) => (
                  <div key={index} className="summary-item">
                    <div className="item-image-wrap">
                      <img src={item.product.image} alt={item.product.name} />
                      <span className="item-qty-badge">{item.count}</span>
                    </div>
                    <div className="item-details">
                      <h4>{item.product.name}</h4>
                      <p>{item.quantityStr}</p>
                    </div>
                    <div className="item-price">
                      ₹{(item.price * item.count).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="summary-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `₹${shipping.toFixed(2)}`}</span>
                </div>
                <div className="total-row final-total">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
