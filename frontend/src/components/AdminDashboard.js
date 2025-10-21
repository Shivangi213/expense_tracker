import React, {useState} from "react";
import "./AdminDashboard.css";
const AdminDashboard = () => {
  return (
    <div className="admin-dashboard">
      <h1>Welcome, Admin 👩‍💼</h1>
      <div className="stats">
        <div className="card">
            <h2>Total Users:</h2> 
            <p>120</p>
        </div>
        <div className="card">
            <h2>Total Expenses:</h2>
            <p> ₹2,45,000</p>
        </div>
        <div className="card">
            <h2>Monthly Budget Used: </h2>
            <p>82%</p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

/*<div className="admin-dashboard">
  <h1>Welcome, Admin 👩‍💼</h1>
  <div className="stats">
    <div className="card">
      <h2>Total Users:</h2>
      <p>120</p>
    </div>
    <div className="card">
      <h2>Total Expenses:</h2>
      <p>₹2,45,000</p>
    </div>
    <div className="card">
      <h2>Monthly Budget Used:</h2>
      <p>82%</p>
    </div>
  </div>
</div>
export default AdminDashboard;*/
