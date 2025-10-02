// src/pages/Register.js
import React, { useState } from 'react';
import './Register.css';
import { useNavigate } from 'react-router-dom';

function Register({ setLoggedInUser }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      alert('You already have an account, please login.');
      navigate('/login');
    } else {
      const newUser = { fullName, email, password, photo: '', role: 'user' }; // 👈 role set here
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem('loggedInUser', JSON.stringify(newUser));
      setLoggedInUser(newUser);

      // Redirect based on role
      if (newUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/home');
      }
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="register-container">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            required
            onChange={(e) => setFullName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account?{' '}
          <span
            className="toggle-link"
            onClick={() => navigate('/login')}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
