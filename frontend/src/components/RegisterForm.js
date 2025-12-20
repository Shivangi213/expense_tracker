// import React, { useState } from 'react';
// import './RegisterForm.css'; // Import the CSS
// import logo from "./logoss1.png";

// function RegisterForm() {
//   const [formData, setFormData] = useState({
//     username: '',
//     email: '',
//     password: '',
//   });

//   const [message, setMessage] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   if (!formData.username || !formData.email || !formData.password) {
//     setMessage('Please fill in all fields.');
//     return;
//   }

//   try {
//     const response = await fetch('http://localhost:5000/api/auth/register', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(formData),
//     });

//     const data = await response.json();

//     if (response.ok) {
//       setMessage('Registration successful!');
//       setFormData({ username: '', email: '', password: '' });
//       // Optionally redirect to login after 1.5s
//       setTimeout(() => {
//         window.location.href = '/login';
//       }, 1500);
//     } else {
//       setMessage(data.message || 'Registration failed.');
//     }
//   } catch (error) {
//     console.error('Registration error:', error);
//     setMessage('Network error. Please try again.');
//   }
// };

//   return (
//     <div className="register-wrapper">
//       <form className="register-form" onSubmit={handleSubmit}>
//         <div className="logoimg">
//           <img
//            src={logo}
//            alt="Expense Tracker Logo"
//           />
//         </div>
//         <br/>
//         <h2>Create Account</h2>

//         {message && <p className="message">{message}</p>}

//         <label htmlFor="username">Username*</label>
//         <input
//           type="text"
//           id="username"
//           name="username"
//           value={formData.username}
//           onChange={handleChange}
//           required
//         />

//        <label htmlFor="dob">Date of Birth*</label>
//         <input
//           type="date"
//           id="dob"
//           name="Date of Birth"
//           value={formData.username}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="email">Email*</label>
//         <input
//           type="email"
//           id="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="password">Password*</label>
//         <input
//           type="password"
//           id="password"
//           name="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Register</button>

//         <p className="redirect">Already have an account? <a href="/login">Login</a></p>
//       </form>
//     </div>
//   );
// }

// export default RegisterForm;



import React, { useState } from 'react';
import './RegisterForm.css';
import logo from "./logoss1.png";

function RegisterForm() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    dob: ''            // ✅ DOB added
  });

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation updated
    if (!formData.username || !formData.email || !formData.password || !formData.dob) {
      setMessage('Please fill in all fields.');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData), // ✅ dob included
      });

      const data = await response.json();

      if (response.ok) {
        setMessage('Registration successful!');
        setFormData({
          username: '',
          email: '',
          password: '',
          dob: ''
        });

        setTimeout(() => {
          window.location.href = '/login';
        }, 1500);
      } else {
        setMessage(data.message || 'Registration failed.');
      }
    } catch (error) {
      console.error('Registration error:', error);
      setMessage('Network error. Please try again.');
    }
  };

  return (
    <div className="register-wrapper">
      <form className="register-form" onSubmit={handleSubmit}>

        <div className="logoimg">
          <img src={logo} alt="Expense Tracker Logo" />
        </div>

        <h2>Create Account</h2>

        {message && <p className="message">{message}</p>}

        <label htmlFor="username">Username*</label>
        <input
          type="text"
          id="username"
          name="username"
          value={formData.username}
          onChange={handleChange}
          required
        />

        {/* ✅ DOB FIXED */}
        <label htmlFor="dob">Date of Birth*</label>
        <input
          type="date"
          id="dob"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email*</label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password*</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Register</button>

        <p className="redirect">
          Already have an account? <a href="/login">Login</a>
        </p>

      </form>
    </div>
  );
}

export default RegisterForm;
