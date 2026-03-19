import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Corporate Credit Rating Classification",
      date: "October 2024",
      description: "Developed a quantum-enhanced classification model using Quantum K-Nearest Neighbors (QKNN) and amplitude encoding to improve data processing speed and accuracy for 150 companies. Applied SWAP test for 80% accuracy.",
      tags: ["Quantum Computing", "QKNN", "Machine Learning"]
    },
    {
      title: "News Article Sentiment Analysis",
      date: "February 2025",
      description: "Conducted sentiment analysis on Reddit WorldNews headlines using machine learning (Random Forest, LSTM, BERT) to classify market sentiment. Applied NLP techniques like bi-grams and word embeddings.",
      tags: ["NLP", "Random Forest", "LSTM", "BERT"]
    },
    {
      title: "Deep Learning for Surface Identification",
      date: "March 2024",
      description: "Designed deep learning architectures with inductive biases using CNNs to improve accuracy in normal surface identification from images. Handled data preprocessing and hyperparameter tuning.",
      tags: ["Computer Vision", "CNNs", "Deep Learning", "Python"]
    },
    {
      title: "Glitch Identification in Gravitational Waves",
      date: "Aug-Nov 2023",
      description: "Developed and implemented machine learning models to classify and identify glitches in gravitational wave datasets. Conducted extensive data preprocessing and feature engineering.",
      tags: ["Machine Learning", "Data Analysis", "Python"]
    }
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="heading-secondary">Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card glass-card">
              <div className="project-top">
                <div className="project-date">{project.date}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
              </div>
              <div className="project-bottom">
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="pill">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
