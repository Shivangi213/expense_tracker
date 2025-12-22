

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SplashScreen from "./components/SplashScreen";
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import Home from "./components/Home.js";
import Navbar from "./components/Navbar.js"
import AddExpense from "./pages/AddExpense.js"
import AboutUs from "./pages/AboutUs.js"
import RegisterForm from "./components/RegisterForm.js"
import Loginform from "./components/loginform.js"
import AdminDashboard from "./components/AdminDashboard.js";
import GenerateReport from "./components/GenerateReport.js";
import Logout from "./components/Logout.js";
import ForgotPassword from "./components/ForgotPassword.jsx";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <><Navbar /><Home/></>
    },
    {
      path: "/dashboard",
      element: <><Navbar/><AddExpense/></>

    },
    {
      path:"/about",
      element: <><Navbar/><AboutUs/></>
    },
    {
      path:"/register",
      element: <><Navbar/><RegisterForm/></>
    },
    {
      path:"/login",
      element:<><Navbar/><Loginform/></>
    },
    {

      path:"/admindashboard",
      element:<><Navbar/><AdminDashboard/></>
    },
    {
      path:"/report",
      element:<><Navbar/><GenerateReport/></>
    },
    {
      path:"/logout",
      element:<><Navbar/><Logout/></>
    },
    {
      path:"/forgot-password",
      element:<><Navbar/><ForgotPassword/></>
    }
    






  ])
  return (
    <>
       <RouterProvider router={router}/>
    </>
    
    /*<div>
      <SplashScreen/>
      <Navbar/>
      <Home/>
      <AddExpense/>
    </div>*/

    




      
      
  );
}











export default App;
