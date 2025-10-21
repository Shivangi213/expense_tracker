import React from 'react'
import {Link} from 'react-router-dom';
import  './Navbar.css'
import './image.png'

const Navbar = ({user}) => {
  return (
    <div className='navbar'>
       
       <h3>Expense Tracker</h3>
       <ul>
        <Link to="/"><li>Home</li></Link>
        <Link to="/dashboard"><li>Dashboard</li></Link>
        <Link to="/about"><li>About</li></Link>
        <Link to="/login"><li>Login</li></Link>
        <Link to="/register"><li>Register</li></Link>
        <Link to="/admindashboard"><li>AdminDashboard</li></Link>
        
       </ul>
       
    </div>
  )
}

export default Navbar;
