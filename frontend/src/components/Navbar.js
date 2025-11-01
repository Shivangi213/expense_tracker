import React, {useState} from 'react';
import {Link} from 'react-router-dom';
import  './Navbar.css'
import './image.png'

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const [showDropdown, setShowDropdown] = useState(false);


  return (
    <div className='navbar'>
       
       <h3>Expense Tracker</h3>
       <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/dashboard"><li>Dashboard</li></Link>
        <Link to="/about"><li>About</li></Link>
        <Link to="/login"><li>Login</li></Link>
        <Link to="/register"><li>Register</li></Link>
        
        
        <div
            className="dropdown"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="dropbtn">Admin Panel ▾</button>

            {showDropdown && (
              <div className="dropdown-content">
                <Link to="/admindashboard">AdminDashboard</Link>
                <Link to="/report">GenerateReport</Link>
                <Link to="/logout">Logout</Link>
              </div>
            )}
          </div>
        
       </ul>
       
    </div>
  )
}

export default Navbar;
