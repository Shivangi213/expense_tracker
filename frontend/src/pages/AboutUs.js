
import React from "react";
import "./AboutUs.css";
import dash from "./dashss.png"
import report from "./report.png"

const AboutUs = () => {
  return (
    <div className="about-container">
      <h1 className="about-title">Your Finances at Glance!</h1>

      <div className="about-section">
        <p>
          Managing money shouldn't be complicated. Our Expense Tracker is designed to help individuals easily 
          monitor their spending, understanding their financial habits, and make smarter financial decisions-
          all in one simple and secure platform.
        </p>
        <br/>
          <div className="dashss">
            <img
              src={dash}
              alt="Expense Tracker Logo"
            />
          </div>


        <h2>Traces Your Income</h2>
        <p>
          To empower individuals to manage their finances efficiently by
          providing a clean, intuitive, and insightful expense tracking
          platform.Unlike spreadsheets or notebooks, our Expense Tracker organizes your data automatically, 
          gives you quick insights, and helps you stay within your budget — all in a modern and friendly interface
        </p>
        <br/>
        <div className="report">
            <img
              src={report}
              alt="Expense Tracker Logo"
            />
        </div>

        {/*<h2>Key Features</h2>
        <ul>
          <li>Add and categorize expenses easily</li><br/>
          <li>View interactive charts and summaries</li><br/>
          <li>Track income and remaining balance</li><br/>
          <li>Securely store your data locally or in the cloud</li><br/>
          <li>Analyze your spending trends over time</li>
        </ul>
        <br/>        
        <h2>Why Choose Us</h2>
        <p>
          Unlike spreadsheets or notebooks, our Expense Tracker organizes your
          data automatically, gives you quick insights, and helps you stay
          within your budget — all in a modern and friendly interface.
        </p>
        <br/>
        <h2>Our Team</h2>
        <ul>
          <li>Shivangi Karn & Riya Singh – Frontend Developer</li><br/>
          <li>Saurabh Jha– Backend Developer</li><br/>
          <li>Shreya – UI/UX Designer</li><br/>
          <li>Nidhi Singh – Database Manager</li>
        </ul>*/}
        <br/>
        <h2>Our Vision</h2>
        <p>
          To make financial awareness simple, accessible, and empowering for
          everyone. Start tracking your finances today and build a better
          tomorrow!
        </p>

        <p className="thanks">Thank you for visiting 💙</p>
      </div>
    </div>
  );
};

export default AboutUs;
