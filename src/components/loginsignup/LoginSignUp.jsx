import React, { useState } from 'react';
import './LoginSignUp.css';
import { MdEmail } from "react-icons/md";
import { CgRename } from "react-icons/cg";
import { FaGoogle, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { RiLockPasswordFill } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, registerUser } from '../../redux/userSlice';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { loginSchema, signupSchema } from './validationSchema.js';

const LoginSignUp = ({ onLoginSuccess }) => {
  const [action, setAction] = useState("Login");
  const dispatch = useDispatch();
  const users = useSelector((state) => state.user?.users) || [];

  const handleSubmit = (values, { setSubmitting }) => {
    const { email, name, password } = values;
  
    console.log(`🔁 handleSubmit triggered with action: ${action}`);
    console.log("🔍 Current users from Redux:", users);
  
    if (action === 'Login') {
      console.log("🔐 Attempting login...");
  
      const user = users.find((u) => u.email === email);
      console.log("🔍 Found user:", user);
  
      if (!user) {
        console.warn("⚠️ Login failed: User not found");
        alert("User not found. Please sign up first.");
      } else if (user.password !== password) {
        console.warn("⚠️ Login failed: Incorrect password");
        alert("Incorrect password.");
      } else {
        console.log("✅ Login successful:", user);
        dispatch(loginUser(user));
        if (onLoginSuccess) onLoginSuccess();
      }
    } else {
      console.log("📝 Attempting signup...");
  
      const existingUser = users.find((u) => u.email === email);
      console.log("🔍 Existing user check:", existingUser);
  
      if (existingUser) {
        console.warn("⚠️ Signup failed: User already exists");
        alert("User already exists. Please login instead.");
      } else {
        const newUser = { email, name, password };
        console.log("✅ New user to register:", newUser);
        try {
          dispatch(registerUser(newUser));
          console.log("✅ Signup successful!");
          if (onLoginSuccess) onLoginSuccess();
        } catch (err) {
          console.error("❌ Dispatch failed in Signup:", err);
        }        
      } 
    }
  
    setSubmitting(false);
  };
  

  const initialValues = {
    name: '',
    email: '',
    password: ''
  };
  

  return (
    <div className="main-wrapper">
      <div className='login-signup'>
        <div className='container'>
          <div className='header1'>
            <div className='submit-container'>
              <div className={action === "Sign Up" ? "submit gray" : "submit"} onClick={() => setAction("Sign Up")}>Sign Up</div>
              <div className={action === "Login" ? "submit gray" : "submit"} onClick={() => setAction("Login")}>Login</div>
            </div>
            <div className='underline'></div>

            <Formik
              initialValues={initialValues}
              validationSchema={action === 'Login' ? loginSchema : signupSchema}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting }) => (
                <Form className="inputs">
                  {action !== "Login" && (
                    <div className='input'>
                      <CgRename className='icon' />
                      <Field type="text" name="name" placeholder="Name" />
                      <ErrorMessage name="name" component="div" className="error" />
                    </div>
                  )}

                  <div className='input'>
                    <MdEmail className='icon' />
                    <Field type="email" name="email" placeholder="Enter your Email Address" />
                    <ErrorMessage name="email" component="div" className="error" />
                  </div>

                  <div className='input'>
                    <RiLockPasswordFill className='icon' />
                    <Field type="password" name="password" placeholder="Enter your Password" />
                    <ErrorMessage name="password" component="div" className="error" />
                  </div>

                  {action === "Login" && (
                    <div className='options-row'>
                      <div className="remember-me checkbox-wrapper-3">
                        <input type="checkbox" id="cbx-3" />
                        <label htmlFor="cbx-3" className="toggle"><span></span></label>
                        <span style={{ marginLeft: '10px', color: 'white' }}>Remember Me</span>
                      </div>
                      <div className='forgot-password'>
                        Forgot Password? <span>Click Here!</span>
                      </div>
                    </div>
                  )}

                  <button type="submit" className="submit-button" disabled={isSubmitting}>
                    Continue with {action}
                  </button>
                </Form>
              )}
            </Formik>

            <div className='underline'></div>
            <div className='or-login-with'>Or Login Using</div>
            <div className='social-icons'>
              <FaGoogle className='social-icon google' title="Google" />
              <FaFacebookF className='social-icon facebook' title="Facebook" />
              <FaTwitter className='social-icon twitter' title="Twitter" />
              <FaInstagram className='social-icon instagram' title="Instagram" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginSignUp;
