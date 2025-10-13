
import React, { useState, useEffect } from "react";
//import { useNavigate } from "react-router-dom";
import "./Entry.css";
import Home from './Home'
import { FaRupeeSign, FaHome, FaCreditCard, FaTools, FaFileAlt } from "react-icons/fa";

const Entry= () => {
  const [showEntry, setshowEntry] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setshowEntry(false);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
   <div>
     {showEntry ? (

      <div className="container">
        <div className="icon-circle">
          <FaRupeeSign className="rupee-icon" />
          <div className="mini-icons">
            <FaCreditCard className="mini-icon top-left" />
            <FaHome className="mini-icon top-right" />
            <FaTools className="mini-icon bottom-left" />
            <FaFileAlt className="mini-icon bottom-right" />
          </div>
        </div>
        <h1 className="main-title">EXPENSE</h1>
        <h2 className="sub-title">TRACKER</h2>
        <p className="tagline">Track Your Money Smartly</p>
      </div>
     ):(
        <Home/>
     )}
    </div>
    
  );
};




export default Entry;
