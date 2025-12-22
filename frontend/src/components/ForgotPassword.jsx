import React, { useState } from "react";
import "./ForgotPassword.css";
import logo from "./logoss1.png";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setMessage("Please enter your email.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Password reset link sent to your email 📧");
      } else {
        setMessage(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Forgot password error:", error);
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="forgot-wrapper">
      <form className="forgot-form" onSubmit={handleSubmit}>

        <div className="logoimg">
          <img src={logo} alt="Expense Tracker Logo" />
        </div>

        <h2>Forgot Password</h2>
        <p className="info-text">
          Enter your registered email. We will send you a reset link.
        </p>

        {message && <p className="message">{message}</p>}

        <label>Email*</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p className="redirect">
          Remember your password? <a href="/login">Login</a>
        </p>

      </form>
    </div>
  );
};

export default ForgotPassword;
