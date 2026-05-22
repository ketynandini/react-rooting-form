import React from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  Link,
  useLocation,
} from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Form from "./components/Form";
import "./App.css";

// Active link component
function NavLink({ to, children }) {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <li>
      <Link to={to} className={isActive ? "active" : ""}>
        {children}
      </Link>
    </li>
  );
}

function AppContent() {
  return (
    <div className="app">
      {/* Navigation */}
      <nav>
        <div className="nav-brand">⚛️ React App</div>
        <ul>
          <NavLink to="/">🏠 Home</NavLink>
          <NavLink to="/about">ℹ️ About</NavLink>
          <NavLink to="/contact">📞 Contact</NavLink>
          <NavLink to="/form">📝 Form</NavLink>
        </ul>
      </nav>

      {/* Routes */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/form" element={<Form />} />
          {/* 404 Route */}
          <Route
            path="*"
            element={
              <div style={{ textAlign: "center", padding: "60px" }}>
                <h1 style={{ fontSize: "64px" }}>404</h1>
                <p>Page not found</p>
                <Link to="/" style={{ color: "#3498db" }}>
                  Go Home
                </Link>
              </div>
            }
          />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>React Routing & Forms Lab © 2026</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
