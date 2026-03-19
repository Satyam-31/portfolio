import React from 'react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      title: "Modeling Cyanobacteria as Active Matter (Thesis)",
      company: "IISER Bhopal - Dr. Sunil Singh",
      date: "July 2025 - Present",
      points: [
        "Developed coarse-grained molecular dynamics models to simulate collective behavior of cyanobacteria.",
        "Implemented Langevin dynamics for simulating active matter systems with tunable propulsion forces.",
        "Conducted large-scale simulations to study emergent collective patterns and motility-induced phenomena."
      ]
    },
    {
      title: "Multimodal Hate Speech Classification (Research Intern)",
      company: "Dr. Akshay Agarwal",
      date: "July 2025 - Present",
      points: [
        "Created end to end pipeline for hate speech dataset generation in audio, text and image modalities.",
        "Baseline analysis on multiple SOTA hate speech identification models.",
        "Model development for efficient hate speech classification using all three modalities."
      ]
    },
    {
      title: "Exploring Nitrogen Vacancy Sensing through Simulations",
      company: "TCS Innovation Lab",
      date: "May 2024 - July 2025",
      points: [
        "Developed and refined a theoretical model for Nitrogen Vacancy (NV) center transitions in diamond.",
        "Implemented Python-based simulations for ODMR signal analysis and quantum sensing applications.",
        "Collaborated with research team to analyze NV center properties and implement various noise sources."
      ]
    },
    {
      title: "Research Internship on Quantum Computing",
      company: "IISER Bhopal",
      date: "May 2023 - July 2023",
      points: [
        "Developed and implemented quantum circuits using Qiskit for IBM Quantum hardware.",
        "Studied and implemented Shor's, Simon's Algorithm, QFT, and QPE.",
        "Explored quantum error correction methodologies."
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section">
      <div className="container">
        <h2 className="heading-secondary">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item glass-card">
              <div className="timeline-header">
                <h3>{exp.title}</h3>
                <span className="date">{exp.date}</span>
              </div>
              <h4 className="company">{exp.company}</h4>
              <ul className="points">
                {exp.points.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
