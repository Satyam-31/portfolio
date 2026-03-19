import React from 'react';
import './Skills.css';

const Skills = () => {
  const categories = [
    {
      title: "Languages",
      skills: ["C/C++", "Python", "Mathematica", "Matlab", "Qiskit", "Fortran"]
    },
    {
      title: "Libraries & ML Tools",
      skills: ["Pandas", "Numpy", "Sci-kit learn", "SciPy", "Seaborn", "Pytorch", "Jupyter"]
    },
    {
      title: "Frameworks & Web",
      skills: ["ReactJs", "VScode", "Github"]
    },
    {
      title: "Cloud & Databases",
      skills: ["MongoDB", "Firebase", "MySQL"]
    },
    {
      title: "Areas of Interest",
      skills: ["Quantum Optics", "Quantum Computation", "Data Science", "Machine Learning"]
    }
  ];

  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="heading-secondary">Technical Skills</h2>
        <div className="skills-container">
          {categories.map((cat, index) => (
            <div key={index} className="skill-category">
              <h3 className="category-title">{cat.title}</h3>
              <div className="skills-list">
                {cat.skills.map((skill, idx) => (
                  <span key={idx} className="skill-pill pill">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
