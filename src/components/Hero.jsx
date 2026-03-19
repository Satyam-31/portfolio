import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <p className="greeting">Hi, my name is</p>
          <h1 className="name">Satyam Pandey.</h1>
          <h2 className="title">I bridge the gap between Physics & Data.</h2>
          
          <p className="summary">
            Final-year BS-MS Physics student at IISER Bhopal with a minor in Data Science. 
            Passionate about Quantum Mechanics, Quantum Computing, Quantum Optics, and Machine Learning. 
            I aim to contribute to cutting-edge research that expands our understanding of the universe 
            and fosters technological advancements.
          </p>

          <div className="cta-buttons">
            <a href="#projects" className="btn btn-primary">Check out my work</a>
            <a href="#contact" className="btn btn-outline">Get in touch</a>
          </div>
        </div>
        <div className="hero-image-container">
          <img src="/portfolio/profile.png" alt="Satyam Pandey" className="hero-image" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
