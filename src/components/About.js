import React from "react";
import "./Pages.css";

function About() {
  return (
    <div className="page-container">
      <div className="page-card">
        <span className="page-icon">ℹ️</span>
        <h1>About</h1>
        <p>Learn more about us here.</p>
        <p className="page-desc">
          This lab demonstrates how to implement client-side routing using React
          Router and form handling with validation in React applications.
        </p>
        <div className="about-info">
          <div className="info-item">
            <strong>Lab:</strong> React Routing & Forms
          </div>
          <div className="info-item">
            <strong>Tech Stack:</strong> React, React Router DOM
          </div>
          <div className="info-item">
            <strong>Purpose:</strong> Learn routing and form handling
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
