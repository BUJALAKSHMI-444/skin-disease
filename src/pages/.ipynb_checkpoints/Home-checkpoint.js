// src/components/Home.js
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Home.css";
import Skin from "../assets/skin-check.jpg";
function Home() {
const navigate = useNavigate();
const location = useLocation();
const [userName, setUserName] = useState('');
useEffect(() => {
const loggedUser = JSON.parse(localStorage.getItem('loggedInUser'));
if (loggedUser?.fullName) {
setUserName(loggedUser.fullName);
}
if (location.state?.scrollTo) {  
  const section = document.getElementById(location.state.scrollTo);  
  if (section) {  
    section.scrollIntoView({ behavior: "smooth" });  
  }  
}
}, [location]);
const handleClick = () => {
navigate("/upload");
};
return (
<section className="hero-section gradient-bg" id="home">
<div className="hero-content">
{userName && <h2 className="welcome-text">Welcome, {userName}!</h2>}
<h1 className="headline">Early Detection. Healthier Skin. Happier You.</h1>
<p className="subtitle">Detect skin conditions early with the help of artificial intelligence.</p>
<p className="subtitle">Accurate. Fast. Accessible to everyone.</p>
<p className="subtitle">A smarter way to care for your skin begins with a single image.</p>
<button onClick={handleClick}>Upload Now</button>
</div>
<div className="hero-image">
<img src={Skin} alt="Simple" className="home-image" />
</div>
</section>
);
}
export default Home;