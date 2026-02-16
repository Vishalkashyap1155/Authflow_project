// src/pages/About.jsx
import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">
      
      <section className="about-hero">
        <h1>About AuthFlow Project</h1>
        <p>
          AuthFlow is a fully functional authentication system built with React.
          It supports user login, admin login, profile management, and role-based access control.
        </p>
      </section>

      <section className="about-details">
        <h2>Project Purpose</h2>
        <p>
          The main goal of this project is to demonstrate a complete authentication flow,
          including signup, login, profile update, and admin user management.
        </p>

        <h2>Key Features</h2>
        <ul>
          <li><strong>User Authentication:</strong> Secure signup, login, and profile management.</li>
          <li><strong>Admin Dashboard:</strong> Admins can manage all users, update roles, and monitor activities.</li>
          <li><strong>Profile Management:</strong> Users can update their information and upload a profile photo.</li>
          <li><strong>Role-Based Access:</strong> Different access levels for Admin and User accounts.</li>
          <li><strong>Persistent Storage:</strong> All data is stored in browser localStorage for demonstration.</li>
        </ul>

        <h2>Technology Stack</h2>
        <ul>
          <li>React.js (Frontend)</li>
          <li>React Router (Navigation)</li>
          <li>React Hook Form (Form Handling)</li>
          <li>LocalStorage (Data Storage)</li>
          <li>UUID (Unique User IDs)</li>
        </ul>

        <h2>How It Works</h2>
        <p>
          Users can sign up and login. Admins have special privileges to edit or manage users.
          Each user can update their profile, including personal information and profile photo.
        </p>

      </section>
    </div>
  );
};

export default About;
