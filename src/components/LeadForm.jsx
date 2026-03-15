import { useState } from 'react';
import './LeadForm.css';

const LeadForm = () => {
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('loading');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
    }, 1500);
  };

  return (
    <section id="join" className="section lead-section">
      <div className="lead-container">
        <div className="lead-text">
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
            Start Your <span>Journey</span>
          </h2>
          <p>
            Join the Maidaan MMA family today. Get a 7-day free trial, meet our world-class instructors, and see why we are Pune's Ultimate MMA Academy.
          </p>
          <ul className="lead-benefits">
            <li>✓ Unlimited Classes (BJJ, Muay Thai, Boxing)</li>
            <li>✓ Free Loaner Gear for Beginners</li>
            <li>✓ Access to Member Open Mats</li>
          </ul>
        </div>
        
        <div className="lead-form-box">
          {status === 'success' ? (
            <div className="success-message animate-fade-in">
              <h3>You're In!</h3>
              <p>We've sent your 7-Day Free Trial pass to your email. See you on the mats.</p>
              <button className="btn" onClick={() => setStatus('idle')} style={{marginTop: '1rem'}}>Reset Form</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-content">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="Your Name" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="fighter@example.com" required />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input type="tel" placeholder="+91 98765 43210" required />
              </div>
              <div className="form-group">
                <label>Experience Level</label>
                <select required defaultValue="">
                  <option value="" disabled>Select your level</option>
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced (Pro/Amateur)</option>
                </select>
              </div>
              <button type="submit" className="btn btn-primary form-btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Processing...' : 'Claim 7-Day Trial'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
