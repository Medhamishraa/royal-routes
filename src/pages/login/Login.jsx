import LoginSignUp from "../../components/loginsignup/LoginSignUp";
import './Login.css';
import React, { useEffect, useState } from 'react';
import logo from "../../assets/logob.png";
import { Navigate } from 'react-router-dom';

const Login = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  if(isLoggedIn){
    return <Navigate to="/landing" />
  } 

  return (
    <div className="login-container">
      <a href="#" className="icon-link">
        <img src={logo} alt="Logo" className="logo" />
      </a>
      <h1 className="header">Adventure is worthwhile!</h1>
      { <LoginSignUp onLoginSuccess = {handleLoginSuccess}/> }
    </div>
  );
}

export default Login