// src/components/Navbar.js
import React, { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser) {
      setUser(loggedUser);
      setIsLoggedIn(true);
    } else {
      setUser(null);
      setIsLoggedIn(false);
    }
  }, [location]);

  const userInitial = user?.fullName?.charAt(0)?.toUpperCase() || "U";
  const isAdmin = user?.role === "admin";

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
    setIsLoggedIn(false);
    navigate("/login"); // back to Register page
  };

  return (
    <nav className="navbar">
      <div className="logo">DermaDetect</div>
      <ul className="nav-links">
        {!isAdmin && (
          <>
            <li><Link to="/home" state={{ scrollTo: "home" }}>Home</Link></li>
            <li><Link to="/home" state={{ scrollTo: "howitworks" }}>How It Works</Link></li>
            <li><Link to="/home" state={{ scrollTo: "features" }}>Features</Link></li>
            <li><Link to="/home" state={{ scrollTo: "faq" }}>FAQ</Link></li>
            {isLoggedIn && <li><Link to="/user-dashboard">My Dashboard</Link></li>}
          </>
        )}

        {isAdmin && (
          <>
            <li><Link to="/admin">Admin Dashboard</Link></li>
            <li>
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </>
        )}

        {/* Profile icon only for normal users */}
        {isLoggedIn && !isAdmin && (
          <li>
            <div
              className="profile-icon"
              onClick={() => navigate("/profile")}
              title="Profile"
            >
              {user?.photo ? (
                <img src={user.photo} alt="Profile" className="nav-profile-pic" />
              ) : (
                <div className="nav-profile-initial">{userInitial}</div>
              )}
            </div>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
