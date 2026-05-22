import React, { useState } from "react";
import "./Form.css";

function Form() {
  // ✅ State variables for form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // ✅ Form validation logic
  const validate = () => {
    const validationErrors = {};

    // Name validation
    if (!name.trim()) {
      validationErrors.name = "Name is required";
    } else if (name.trim().length < 2) {
      validationErrors.name = "Name must be at least 2 characters";
    }

    // Email validation
    if (!email.trim()) {
      validationErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      validationErrors.email = "Invalid email format";
    }

    // Message validation
    if (!message.trim()) {
      validationErrors.message = "Message is required";
    } else if (message.trim().length < 10) {
      validationErrors.message = "Message must be at least 10 characters";
    }

    return validationErrors;
  };

  // ✅ Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      // Form is valid
      console.log("Form submitted", { name, email, message });
      setSubmitted(true);
    }
  };

  // ✅ Handle reset
  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrors({});
    setSubmitted(false);
  };

  // ✅ Show success message after submission
  if (submitted) {
    return (
      <div className="form-container">
        <div className="success-card">
          <span className="success-icon">✅</span>
          <h2>Form Submitted Successfully!</h2>
          <div className="submitted-data">
            <p>
              <strong>Name:</strong> {name}
            </p>
            <p>
              <strong>Email:</strong> {email}
            </p>
            <p>
              <strong>Message:</strong> {message}
            </p>
          </div>
          <button className="reset-btn" onClick={handleReset}>
            📝 Submit Another Response
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="form-container">
      <div className="form-card">
        <span className="form-icon">📋</span>
        <h1>Contact Form</h1>
        <p className="form-desc">
          Fill out the form below and we'll get back to you.
        </p>

        <form onSubmit={handleSubmit} noValidate>
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">
              👤 Full Name <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: "" });
              }}
              placeholder="Enter your full name"
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && <p className="error-msg">⚠️ {errors.name}</p>}
          </div>

          {/* Email Field */}
          <div className="form-group">
            <label htmlFor="email">
              📧 Email Address <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors({ ...errors, email: "" });
              }}
              placeholder="Enter your email address"
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && <p className="error-msg">⚠️ {errors.email}</p>}
          </div>

          {/* Message Field */}
          <div className="form-group">
            <label htmlFor="message">
              💬 Message <span className="required">*</span>
            </label>
            <textarea
              id="message"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message) setErrors({ ...errors, message: "" });
              }}
              placeholder="Enter your message (min. 10 characters)"
              rows={5}
              className={errors.message ? "input-error" : ""}
            />
            <p className="char-count">{message.length} characters</p>
            {errors.message && <p className="error-msg">⚠️ {errors.message}</p>}
          </div>

          {/* Buttons */}
          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              🚀 Submit Form
            </button>
            <button type="button" className="clear-btn" onClick={handleReset}>
              🗑️ Clear
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Form;
