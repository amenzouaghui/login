// Login.js
import { useState } from 'react';
import './Login.css';
import axios from "axios";

function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault();
    try {
        const response = await axios.get("http://localhost:3000/db");
        let users=response.data;
      const foundUser = users.find(
      (user) => user.email === email && user.password === password 
    );
    console.log(users)
    if(foundUser){
     onLogin();
    }
    else{

      alert("user not found !")
      
    }
      } catch (error) {
        console.error("Erreur lors du fetch:", error);
      }
    
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}

export default Login;