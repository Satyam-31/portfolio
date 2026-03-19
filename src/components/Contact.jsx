import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-container">
        <h2 className="heading-secondary">Get In Touch</h2>
        <p className="contact-desc">
          I'm currently looking for new opportunities in research and industry. Whether you have a question about quantum computing, data science, or just want to say hi, my inbox is always open!
        </p>
        
        <div className="contact-details glass-card">
          <div className="contact-item">
            <span className="contact-label">Email:</span>
            <a href="mailto:dpsatyam12@gmail.com" className="contact-value">dpsatyam12@gmail.com</a>
          </div>
          <div className="contact-item">
            <span className="contact-label">Phone:</span>
            <span className="contact-value">+91-8235075629</span>
          </div>
          <div className="contact-item">
            <span className="contact-label">Location:</span>
            <span className="contact-value">IISER Bhopal, India</span>
          </div>
        </div>

        <div className="contact-footer">
          <p>Designed and Built with React & Vanilla CSS</p>
          <p>&copy; {new Date().getFullYear()} Pandey Satyam Dhiraj</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
