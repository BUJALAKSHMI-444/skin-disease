// src/App.js
import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import HowItWorks from "./pages/HowItWorks";
import Features from "./pages/Features";
import FAQ from "./pages/FAQ";
import Upload from "./pages/UploadPage";
import Result from "./pages/ResultPage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Admin from "./pages/Admin";
import UserDashboard from "./pages/UserDashboard";

import "./App.css";

// ✅ Ensure default admin exists
const existingUsers = JSON.parse(localStorage.getItem("users")) || [];
const adminExists = existingUsers.some(
  (user) => user.email === "admin@gmail.com"
);
if (!adminExists) {
  const updatedUsers = [
    ...existingUsers,
    {
      fullName: "Admin",
      email: "admin@gmail.com",
      password: "admin123",
      photo: "",
      role: "admin",
    },
  ];
  localStorage.setItem("users", JSON.stringify(updatedUsers));
}

function LayoutWrapper({ children }) {
  const location = useLocation();

  const hideNavbar = ["/login", "/"].includes(location.pathname);
  const hideFooter = ["/login", "/", "/profile", "/upload", "/result", "/user-dashboard"].includes(location.pathname);

  return (
    <div className="app-gradient-wrapper">
      {!hideNavbar && <Navbar />}
      {children}
      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("loggedInUser"))
  );

  useEffect(() => {
    const handleStorageChange = () => {
      setLoggedInUser(JSON.parse(localStorage.getItem("loggedInUser")));
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const isAdmin = loggedInUser && loggedInUser.role === "admin";

  return (
    <Router>
      <LayoutWrapper>
        <Routes>
          {/* Auth */}
          <Route path="/" element={<Register setLoggedInUser={setLoggedInUser} />} />
          <Route path="/login" element={<Login setLoggedInUser={setLoggedInUser} />} />

          {/* User Routes */}
          <Route
            path="/home"
            element={
              loggedInUser && !isAdmin ? (
                <div className="main-page-wrapper">
                  <Home />
                  <div className="section-divider" />
                  <HowItWorks />
                  <div className="section-divider" />
                  <Features />
                  <div className="section-divider" />
                  <FAQ />
                </div>
              ) : isAdmin ? (
                <Navigate to="/admin" replace />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="/upload" element={loggedInUser && !isAdmin ? <Upload /> : <Navigate to="/" replace />} />
          <Route path="/result" element={loggedInUser && !isAdmin ? <Result /> : <Navigate to="/" replace />} />
          <Route path="/profile" element={loggedInUser && !isAdmin ? <Profile /> : <Navigate to="/" replace />} />
          <Route path="/user-dashboard" element={loggedInUser && !isAdmin ? <UserDashboard /> : <Navigate to="/" replace />} />

          {/* Admin Route */}
          <Route path="/admin" element={isAdmin ? <Admin /> : <Navigate to="/" replace />} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </LayoutWrapper>
    </Router>
  );
}

export default App;
