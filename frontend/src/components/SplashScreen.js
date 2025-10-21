// src/components/SplashScreen.js
import React, { useState, useEffect } from 'react';
import { useNavigate} from "react-router-dom";
import Home from './Home';
import './SplashScreen.css'; 






const SplashScreen = () => {
  const [ShowSplashScreen, setShowSplashScreen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplashScreen(false); // after 2 seconds, hide intro
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div>
      {ShowSplashScreen ? (
        <div className="intro-container">
           <div className="icon card-icon">💳</div>
           <div className="icon home-icon">🏠</div>
           <div className="icon tool-icon">🛠️</div>
           <div className="icon file-icon">📄</div>

      
           <div className="rupee-symbol">₹</div>

      
           <h1 className="title">EXPENSE</h1>
           <h2 className="subtitle">TRACKER</h2>
           <p className="tagline">Track Your Money Smartly</p>
        </div>   
          
        
      ) : (
        <Home />
      )}
    </div>
  );
};

export default SplashScreen;



  




























