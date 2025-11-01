import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Logout = () => {
  const navigate = useNavigate();
  const[message, setMessage]=useState("");

  useEffect(() => {
    // Clear stored login user
    localStorage.removeItem("userEmail");

    setMessage("✅ Logout Successfully!");

    // Redirect to Login Page after logout
    const timer=setTimeout(()=>{
    navigate("/login");
  }, 1500);
  return()=> clearTimeout(timer);
},[navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Logging out...</h2>
    </div>
  );
};

export default Logout;
