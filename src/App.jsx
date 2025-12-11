import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from "react-router-dom";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import Header from "./components/header/Header";
import "./App.css";

// ProtectedRoute
function ProtectedRoute({ children }) {
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!loggedInUser) return <Navigate to="/" />;
  return children;
}

// MainPage (Signup/Login)
function MainPage() {
  const navigate = useNavigate();
  const [formType, setFormType] = useState("signup");

  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [loginData, setLoginData] = useState({ email: "", password: "" });

  const handleSignupChange = (e) => {
    const { name, value } = e.target;
    setSignupData(prev => ({ ...prev, [name]: value }));
  };

  const handleLoginChange = (e) => {
    const { name, value } = e.target;
    setLoginData(prev => ({ ...prev, [name]: value }));
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    const { firstName, lastName, email, password } = signupData;
    if (!firstName || !lastName || !email || !password) {
      alert("Fill all fields");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some(u => u.email === email)) {
      alert("User already exists! Please login.");
      setFormType("login");
      return;
    }

    users.push(signupData);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login.");
    setFormType("login");
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === loginData.email && u.password === loginData.password);
    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user)); // important
      navigate("/home");
    } else {
      alert("Incorrect email or password");
    }
  };

  return (
    <div>
      <div>
        <button onClick={() => setFormType("signup")}>Signup</button>
        <button onClick={() => setFormType("login")}>Login</button>
      </div>

      {formType === "signup" && (
        <form onSubmit={handleSignupSubmit}>
          <input name="firstName" placeholder="First Name" value={signupData.firstName} onChange={handleSignupChange} />
          <input name="lastName" placeholder="Last Name" value={signupData.lastName} onChange={handleSignupChange} />
          <input name="email" placeholder="Email" value={signupData.email} onChange={handleSignupChange} />
          <input name="password" type="password" placeholder="Password" value={signupData.password} onChange={handleSignupChange} />
          <button type="submit">Sign Up</button>
        </form>
      )}

      {formType === "login" && (
        <form onSubmit={handleLoginSubmit}>
          <input name="email" placeholder="Email" value={loginData.email} onChange={handleLoginChange} />
          <input name="password" type="password" placeholder="Password" value={loginData.password} onChange={handleLoginChange} />
          <button type="submit">Login</button>
        </form>
      )}
    </div>
  );
}

// App
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/home" element={<ProtectedRoute><Header /><Home /></ProtectedRoute>} />
        <Route path="/about" element={<ProtectedRoute><Header /><About /></ProtectedRoute>} />
        <Route path="/contact" element={<ProtectedRoute><Header /><Contact /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
