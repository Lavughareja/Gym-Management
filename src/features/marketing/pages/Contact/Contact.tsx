import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle, Navigation } from 'lucide-react';
export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all required fields.");
      return;
    }
    setIsSubmitting(true);

    // Simulate submission API call with loading spinner
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'General Inquiry',
        message: ''
      });

      // Auto close banner after 4 seconds
      setTimeout(() => {
        setFormSubmitted(false);
      }, 4000);
    }, 1200);
  };
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  return <div className="page-container">
      {/* Toast Notification */}
      {formSubmitted && <div className="alert-success fixed top-5 right-5 z-9999 [box-shadow:var(--shadow-lg)]">
          <CheckCircle size={18} />
          <span>Message sent successfully! Our team will reply within 24 hours.</span>
        </div>}

      {/* Header */}
      <header className="page-header">
        <h2 className="page-title">Contact Us</h2>
        <p className="page-subtitle">Get in touch with our team. Submit feedback, request membership options, or send inquiries.</p>
      </header>

      {/* Grid Layout */}
      <div className="contact-grid">
        {/* Left Column: Contact details & Map */}
        <div className="flex flex-col gap-6">
          {/* Details Card */}
          <div className="gym-card">
            <h3 className="text-[1.1rem] font-semibold">Get In Touch</h3>
            <div className="contact-info-list">
              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin />
                </div>
                <div>
                  <span className="contact-info-title">Facility Location</span>
                  <p className="contact-info-text">128 Steel Avenue, Gymtown, NY 10001</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Phone />
                </div>
                <div>
                  <span className="contact-info-title">Phone Number</span>
                  <p className="contact-info-text">+1 (555) 321-IRON (4766)</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail />
                </div>
                <div>
                  <span className="contact-info-title">Email Address</span>
                  <p className="contact-info-text">support@GymInvite.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Operating Hours Card */}
          <div className="gym-card">
            <div className="flex items-center gap-2.5">
              <Clock size={20} className="text-[color:var(--primary)]" />
              <h3 className="text-[1.1rem] font-semibold">Operating Hours</h3>
            </div>
            
            <table className="hours-table">
              <tbody>
                <tr>
                  <td className="day">Monday - Friday</td>
                  <td className="time">24 Hours Open</td>
                </tr>
                <tr>
                  <td className="day">Saturday</td>
                  <td className="time">6:00 AM - 10:00 PM</td>
                </tr>
                <tr>
                  <td className="day">Sunday</td>
                  <td className="time">8:00 AM - 8:00 PM</td>
                </tr>
                <tr>
                  <td className="day">Holidays</td>
                  <td className="time">8:00 AM - 4:00 PM</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Location Map Mock */}
          <div className="gym-card p-3">
            <h3 className="text-[1rem] font-semibold pl-3 pt-1.5">Location Map</h3>
            <div className="map-container">
              <div className="map-mock">
                {/* SVG representing location nodes */}
                <div className="flex gap-1.5 items-center mt-0 mr-auto mb-2 ml-auto">
                  <Navigation size={18} className="text-[color:var(--primary)] [transform:rotate(45deg)] [animation:pulse_2s_infinite]" />
                  <span className="map-badge">GymInvite Gym Headquarters</span>
                </div>
                <span className="text-[0.8rem] text-[color:var(--text-secondary)]">Intersection of Core St & Calbell Ave</span>
                <span className="text-[0.75rem] text-[color:var(--text-muted)]">GPS: 40.7128° N, 74.0060° W</span>
                
                {/* Styled decorative elements representing streets in the map */}
                <div className="w-[80%] h-[4px] bg-[color:var(--border-color)] mt-3 mr-auto mb-0 ml-auto relative rounded-xs">
                  <div className="w-[4px] h-[30px] bg-[color:var(--border-color)] absolute left-[40%] -top-3.25"></div>
                  <div className="w-[4px] h-[30px] bg-[color:var(--border-color)] absolute left-[70%] -top-3.25"></div>
                  <div className="w-[8px] h-[8px] bg-[color:var(--primary)] rounded-[50%] absolute left-[55%] -top-0.5"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Inquiry feedback form */}
        <div className="gym-card">
          <h3 className="text-[1.1rem] font-semibold mb-2">Send Inquiry Form</h3>
          <p className="text-[0.85rem] text-[color:var(--text-secondary)] mb-5">Have questions or want to leave a review? Fill out this portal form.</p>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">Full Name <span className="text-[color:var(--danger)]">*</span></label>
              <input id="contact-name" name="name" type="text" className="form-input" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Email Address <span className="text-[color:var(--danger)]">*</span></label>
              <input id="contact-email" name="email" type="email" className="form-input" placeholder="you@example.com" value={formData.email} onChange={handleChange} required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-subject">Inquiry Subject</label>
              <select id="contact-subject" name="subject" className="form-input" value={formData.subject} onChange={handleChange}>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Membership Billing">Membership Billing</option>
                <option value="Trainer Request">Trainer Request</option>
                <option value="Feedback / Complaints">Feedback / Complaints</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="contact-message">Detailed Message <span className="text-[color:var(--danger)]">*</span></label>
              <textarea id="contact-message" name="message" className="form-input" placeholder="Type your message details here..." value={formData.message} onChange={handleChange} required></textarea>
            </div>

            <button type="submit" className="btn-blue w-full justify-center mt-2" disabled={isSubmitting}>
              {isSubmitting ? <>
                  <span className="[border:2px_solid_rgba(255,255,255,0.3)] [border-top:2px_solid_white]! rounded-[50%] w-[14px] h-[14px] [animation:spin_0.8s_linear_infinite] inline-block" />
                  <span>Sending Message...</span>
                </> : <>
                  <Send size={16} />
                  <span>Send Message</span>
                </>}
            </button>
          </form>
        </div>
      </div>

      {/* Spin animation styles */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
          0% { transform: scale(1) rotate(45deg); opacity: 1; }
          50% { transform: scale(1.15) rotate(45deg); opacity: 0.8; }
          100% { transform: scale(1) rotate(45deg); opacity: 1; }
        }
      `}</style>
    </div>;
};