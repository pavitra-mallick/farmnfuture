import { useEffect, useState, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { insforge } from '../lib/insforge';
import { LogOut, Package, ShoppingBag, Clock } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { user, signOut, updateAvatar, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const fileInputRef = useRef(null);

  const handleAvatarClick = () => {
    if (!uploadingAvatar) fileInputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingAvatar(true);
      await updateAvatar(file);
    } catch (err) {
      alert("Failed to update avatar: " + err.message);
    } finally {
      setUploadingAvatar(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth', { state: { from: { pathname: '/dashboard' } } });
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      
      try {
        const { data, error } = await insforge.database
          .from('orders')
          .select('*')
          .eq('user_id', user.id)
          .order('created_at', { ascending: false });
          
        if (error) throw error;
        setOrders(data || []);
      } catch (err) {
        console.error("Error fetching orders:", err);
      } finally {
        setLoading(false);
      }
    };
    
    if (user) {
      fetchOrders();
    }
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  if (authLoading || (loading && user)) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="dashboard-page">
      <div className="container">
        
        <div className="dashboard-header">
          <div className="user-info">
            <div className={`avatar-circle ${uploadingAvatar ? 'uploading' : ''}`} onClick={handleAvatarClick} title="Update Profile Picture">
              {uploadingAvatar ? (
                <div className="spinner-small"></div>
              ) : (
                <img 
                  src={user.profile?.avatar_url || user.metadata?.avatar_url || user.metadata?.picture || `https://api.dicebear.com/8.x/avataaars/svg?seed=${user.email}`} 
                  alt="Profile" 
                  className="avatar-img" 
                  style={{ backgroundColor: '#e0e0e0' }}
                />
              )}
              {!uploadingAvatar && (
                <div className="avatar-overlay">
                  <span>Edit</span>
                </div>
              )}
            </div>
            <input 
              type="file" 
              accept="image/*" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              style={{ display: 'none' }} 
            />
            <div>
              <h1 className="page-title">My Account</h1>
              <p className="user-email-display">{user.email}</p>
            </div>
          </div>
          <button className="btn btn-outline signout-btn" onClick={handleSignOut}>
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>

        <div className="dashboard-content">
          <div className="dashboard-sidebar">
            <nav className="dashboard-nav">
              <a href="#orders" className="active">
                <Package size={20} />
                Order History
              </a>
              {/* Future dashboard tabs can go here */}
            </nav>
          </div>
          
          <div className="dashboard-main">
            <h2>Order History</h2>
            
            {orders.length === 0 ? (
              <div className="empty-state">
                <ShoppingBag size={48} className="empty-icon" />
                <h3>No orders yet</h3>
                <p>Looks like you haven't made any purchases yet.</p>
                <Link to="/shop" className="btn btn-primary">Start Shopping</Link>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order) => (
                  <div key={order.id} className="order-card">
                    <div className="order-card-header">
                      <div className="order-meta">
                        <span className="order-id">Order #{order.id.slice(0, 8).toUpperCase()}</span>
                        <span className="order-date">
                          <Clock size={14} />
                          {new Date(order.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="order-total">
                        Total: <strong>₹{parseFloat(order.total).toFixed(2)}</strong>
                      </div>
                    </div>
                    
                    <div className="order-items">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="order-item-row">
                          <div className="item-image-sm">
                            <img src={item.product.image} alt={item.product.name} />
                          </div>
                          <div className="item-details-sm">
                            <h4>{item.product.name}</h4>
                            <p>Qty: {item.count} &times; ₹{item.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="order-footer">
                      <span className="order-status completed">Completed</span>
                      <span className="payment-method">Paid via: {order.payment_method?.toUpperCase()}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
