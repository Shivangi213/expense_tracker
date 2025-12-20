

import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import img from "./background_image.png";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>Smart Expense Tracker</h1>
          <p>
            Track your income and expenses with ease. Stay organized and in
            control of your finances.
          </p>
          <button onClick={() => navigate("/register")}>Get Started</button>
        </div>
        <div className="hero-image">
          <img
            src={img}
            alt="Expense Illustration"
          />
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="features-section">
        <h2>Features</h2>
        <div className="features-container">
          <div className="feature-card">
            <h3>💰 Add Income</h3>
            <p>Enter your total income and manage your balance easily.</p>
          </div>
          <div className="feature-card">
            <h3>📉 Track Expenses</h3>
            <p>Keep a detailed record of your daily spending habits.</p>
          </div>
          <div className="feature-card">
            <h3>📊 Visualize Data</h3>
            <p>Understand your spending through charts and summaries.</p>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-preview">
        <h2>About</h2>
        <p>
          Smart Expense Tracker helps you monitor and manage your financial
          activities in one place — simple, clear, and efficient.
        </p>
        <button onClick={() => navigate("/about")}>Learn More</button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Smart Expense Tracker</p>
      </footer>
    </div>
  );
};

export default Home;
