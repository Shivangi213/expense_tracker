import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();

  const loadUser = () => {
    const userData = localStorage.getItem("user");
    if (userData) {
      try {
        setUser(JSON.parse(userData));
      } catch (e) {
        setUser(null);
        localStorage.removeItem("user");
      }
    } else {
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();

    const handleAuthChange = () => loadUser();
    window.addEventListener('authChange', handleAuthChange);

    return () => {
      window.removeEventListener('authChange', handleAuthChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    window.dispatchEvent(new Event('authChange')); 
    navigate("/login");
  };

  // first time visitor
  if (!user) {
    return (
      <div className="navbar">
        <h3>Expense Tracker</h3>
        <ul>
          <Link to="/"><li>Home</li></Link>
          <Link to="/about"><li>About</li></Link>
          <Link to="/login"><li>Login</li></Link>
          <Link to="/register"><li>Register</li></Link>
        </ul>
      </div>
    );
  }

  // Normal User
  if (user.role !== 'admin') {
    return (
      <div className="navbar">
        <h3>Expense Tracker</h3>
        <ul>
          <Link to="/"><li>Home</li></Link>
          <Link to="/dashboard"><li>Dashboard</li></Link>
          <Link to="/about"><li>About</li></Link>
          <Link to="/report"><li>Generate Report</li></Link>
          <li
            onClick={handleLogout}
            style={{ cursor: 'pointer', color: '#007bff' }}
          >
            Logout
          </li>
        </ul>
      </div>
    );
  }

  // Admin
  return (
    <div className="navbar">
      <h3>Expense Tracker</h3>
      <ul>
        <Link to="/"><li>Home</li></Link>
        <div
          className="dropdown"
          onMouseEnter={() => setShowDropdown(true)}
          onMouseLeave={() => setShowDropdown(false)}
        >
          <button className="dropbtn">Admin Panel ▾</button>
          {showDropdown && (
            <div className="dropdown-content">
              <Link to="/admindashboard">Admin Dashboard</Link>
              <button
                onClick={handleLogout}
                style={{
                  background: 'none',
                  border: 'none',
                  width: '100%',
                  textAlign: 'left',
                  padding: '8px 16px',
                  cursor: 'pointer',
                  color: '#007bff',
                }}
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </ul>
    </div>
  );
};

export default Navbar;