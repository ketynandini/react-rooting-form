import React from "react";
import "./Pages.css";

function Contact() {
  return (
    <div className="page-container">
      <div className="page-card">
        <span className="page-icon">📞</span>
        <h1>Contact</h1>
        <p>Contact us for any inquiries.</p>
        <p className="page-desc">
          Have questions? Reach out to us through any of the channels below.
        </p>
        <div className="contact-info">
          <div className="contact-item">
            <span>📧</span>
            <span>contact@example.com</span>
          </div>
          <div className="contact-item">
            <span>📞</span>
            <span>+62 123 456 7890</span>
          </div>
          <div className="contact-item">
            <span>📍</span>
            <span>Jakarta, Indonesia</span>
          </div>
          <div className="contact-item">
            <span>🌐</span>
            <span>www.example.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
