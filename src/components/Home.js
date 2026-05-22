import React from "react";
import "./Pages.css";

function Home() {
  return (
    <div className="page-container">
      <div className="page-card">
        <span className="page-icon">🏠</span>
        <h1>Home</h1>
        <p>Welcome to the Home page!</p>
        <p className="page-desc">
          This is a multi-page React application built with React Router. Use
          the navigation above to explore different pages.
        </p>
        <div className="feature-list">
          <div className="feature-item">⚛️ React Components</div>
          <div className="feature-item">🔀 React Router</div>
          <div className="feature-item">📝 Form Handling</div>
          <div className="feature-item">✅ Form Validation</div>
        </div>
      </div>
    </div>
  );
}

export default Home;
