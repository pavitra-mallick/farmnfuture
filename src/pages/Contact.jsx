import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="container">
          <h1 className="contact-title">Contact Us</h1>
          <p className="contact-subtitle">We would love to hear from you. Reach out to us for any queries or support.</p>
        </div>
      </div>
      
      <div className="container contact-container">
        <div className="contact-info-panel">
          <h2>Get In Touch</h2>
          <p className="info-desc">Our dedicated customer service team is here to help you with your orders, product questions, and more.</p>
          
          <div className="info-item">
            <div className="info-icon"><MapPin size={24} /></div>
            <div>
              <h3>Head Office</h3>
              <p>H.No-31/2, Vijay Nagar, Rewari,<br/>Haryana, PIN 123401</p>
            </div>
          </div>
          
          <div className="info-item">
            <div className="info-icon"><Phone size={24} /></div>
            <div>
              <h3>Phone</h3>
              <p>+91 9992334438<br/>+91 9992908205</p>
            </div>
          </div>
          

        </div>
        
        <div className="contact-form-panel">
          <h2>Send us a Message</h2>
          <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert("Message sent successfully!"); }}>
            <div className="form-group-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" required placeholder="First Name" />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" required placeholder="Last Name" />
              </div>
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required placeholder="Email" />
            </div>
            
            <div className="form-group">
              <label>Subject</label>
              <input type="text" required placeholder="How can we help?" />
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" required placeholder="Write your message here..."></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
