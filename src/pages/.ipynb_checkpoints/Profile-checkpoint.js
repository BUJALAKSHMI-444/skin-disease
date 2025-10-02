// src/components/Profile.js
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Profile.css';
function Profile() {
const navigate = useNavigate();
const [fullName, setFullName] = useState('');
const [photo, setPhoto] = useState('');
const [loggedUser, setLoggedUser] = useState(null);
useEffect(() => {
const storedUser = JSON.parse(localStorage.getItem('loggedInUser'));
if (!storedUser) {
navigate('/login');
} else {
setLoggedUser(storedUser);
setFullName(storedUser.fullName || '');
setPhoto(storedUser.photo || '');
}
}, [navigate]);
const handlePhotoChange = (e) => {
const file = e.target.files[0];
if (file) {
const reader = new FileReader();
reader.onloadend = () => {
setPhoto(reader.result);
};
reader.readAsDataURL(file);
}
};
const handleSave = () => {
const users = JSON.parse(localStorage.getItem('users')) || [];
const updatedUsers = users.map((user) =>
user.email === loggedUser.email ? { ...user, fullName, photo } : user
);
const updatedLoggedUser = { ...loggedUser, fullName, photo };
localStorage.setItem('users', JSON.stringify(updatedUsers));  
localStorage.setItem('loggedInUser', JSON.stringify(updatedLoggedUser));  
alert('Profile updated!');  
navigate('/home');
};
const handleLogout = () => {
localStorage.removeItem('loggedInUser');
navigate('/login');
};
return (
<div className="animated-gradient-bg">
<div className="profile-box-container">
<div className="profile-box">
<h2>My Profile</h2>
<div className="profile-pic-wrapper">  
      {photo ? (  
        <img src={photo} alt="Profile" className="profile-pic" />  
      ) : (  
        <div className="profile-placeholder">  
          {fullName ? fullName.charAt(0).toUpperCase() : "?"}  
        </div>  
      )}  
    </div>  
<div className="photo-actions">  
      <input type="file" onChange={handlePhotoChange} />  
      {photo && (  
        <button type="button" className="remove-photo-btn" onClick={() => setPhoto('')}>  
          Remove Photo  
        </button>  
      )}  
    </div>  
<div className="profile-name">  
      <input  
        type="text"  
        value={fullName}  
        onChange={(e) => setFullName(e.target.value)}  
        placeholder="Your name"  
        required  
      />  
    </div>  
 <div className="button-group">  
      <button className="save-btn" onClick={handleSave}>Save Changes</button>  
      <button className="logout-btn" onClick={handleLogout}>Logout</button>  
    </div>  
  </div>  
</div>
</div>  
  );  
} 
export default Profile;