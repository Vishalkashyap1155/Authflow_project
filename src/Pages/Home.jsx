// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./Home.css"; // optional styling

const Home = () => {
  return (
    <div className="home-container">

      {/* Hero Section */}
      <section className="hero">
        <h1>Welcome to AuthFlow Project</h1>
        <p>
          A complete authentication & user management system built with React.
        </p>
        <div className="hero-buttons">
          <Link to="/login" className="btn">Login</Link>
          <Link to="/signup" className="btn primary">Sign Up</Link>
          <Link to="/about" className="btn secondary">About</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Features Overview</h2>

        <div className="feature-cards">

          <div className="feature-card">
            <h3>User Login</h3>
            <p>
              Users can sign up, login, and manage their profile including name, 
              email, phone, address, and profile photo.
            </p>
          </div>

          <div className="feature-card">
            <h3>Admin Login</h3>
            <p>
              Admins can log in, view all registered users, update roles, and 
              monitor the system.
            </p>
          </div>

          <div className="feature-card">
            <h3>Profile Management</h3>
            <p>
              Edit personal information, update profile photo, and view login 
              history. Changes are saved securely in localStorage for demo purposes.
            </p>
          </div>

        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <h2>Get Started Now!</h2>
        <p>Sign up and explore your dashboard, or login to manage your profile.</p>
        <Link to="/signup" className="btn btn-primary">Sign Up</Link>
      </section>

    </div>
  );
};

export default Home;
