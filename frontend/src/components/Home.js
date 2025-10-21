/*import React from 'react'
//import './Home.css'
//import React, { useState, useMemo } from "react";

function Home() {
  return (
    <div>
            
      
          This is home page


           
    </div>
  )
}

export default Home;


import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/dashboard"); // 👈 redirect to your expense tracker main page
  };

  return (
    <div className="home-container">
      
      <section className="hero-section">
        <div className="hero-text">
          <h1>
            💸 Manage Your <span>Expenses</span> Smartly
          </h1>
          <p>
            Take control of your finances with our simple, secure, and stylish
            Expense Tracker.
          </p>
          <button onClick={handleGetStarted}>Get Started</button>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/870/870381.png"
            alt="Expense Illustration"
          />
        </div>
      </section>

      
      <section className="features-section">
        <h2>✨ Features You’ll Love</h2>
        <div className="features-container">
          <div className="feature-card income">
            <h3>💰 Track Income</h3>
            <p>Record your total income and monitor your cash flow easily.</p>
          </div>
          <div className="feature-card expense">
            <h3>📊 Analyze Expenses</h3>
            <p>View beautiful charts and reports to understand your spending.</p>
          </div>
          <div className="feature-card save">
            <h3>🧾 Stay Organized</h3>
            <p>
              Categorize expenses and never lose track of your financial goals.
            </p>
          </div>
        </div>
      </section>

      
      <section className="about-preview">
        <h2>About Smart Expense Tracker</h2>
        <p>
          Our Expense Tracker helps you build healthy financial habits by giving
          you insights into your income and expenses. It’s simple, secure, and
          designed to make your life easier.
        </p>
        <button onClick={() => navigate("/about")}>Learn More</button>
      </section>

      
      <footer className="footer">
        <p>© {new Date().getFullYear()} Smart Expense Tracker | All Rights Reserved</p>
      </footer>
    </div>
  );
};

export default Home;*/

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
