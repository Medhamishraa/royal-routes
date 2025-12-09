import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaGoogle, FaInstagram, FaLinkedin, FaHome, FaEnvelope, FaPhone, FaPrint } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="footer">
      <section className="footer-top">
        <div className="footer-social">
          <span>Get connected with us on social networks:</span>
        </div>
        <div className="social-icons">
          <a className = 'social-icon facebook' href="#"><FaFacebookF className="icon" /></a>
          <a className = 'social-icon twitter' href="#"><FaTwitter className="icon"/></a>
          <a className = 'social-icon google' href="#"><FaGoogle className="icon" /></a>
          <a className = 'social-icon instagram' href="#"><FaInstagram className="icon"/></a>
          <a className = 'social-icon linkedin' href="#"><FaLinkedin className="icon"/></a>
        </div>
      </section>

      <section className="footer-links">
        <div className="footer-column">
          <h6>Royal Routes</h6>
          <p>Where travel meets comfort and ease, to make your adventures worthwhile!</p>
        </div>

        <div className="footer-column">
          <h6>Pages</h6>
          <a href="#">Plan</a>
          <a href="#">Events</a>
          <a href="#">Blogs</a>
          <a href="#">Become a Host</a>
        </div>

        <div className="footer-column">
          <h6>Useful Links</h6>
          <a href="#">My Profile</a>
          <a href="#">About Us</a>
          <a href="#">Contact Us</a>
          <a href="#">Help</a>
        </div>

        <div className="footer-column">
          <h6>Contact</h6>
          <p><FaHome /> Noida, 201309, Uttar Pradesh, India </p>
          <p><FaEnvelope /> info@royalroutes.com </p>
          <p><FaPhone /> +91 99999 88888</p>
          <p><FaPrint /> +01 234 567 89</p>
        </div>
      </section>

      <section className="newsletter dynamic-bg">
        <h4>Sign up for our newsletter</h4>
        <div className="newsletter-form">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

      <div className="footer-bottom">
        <p>
          © 2021 Copyright: <a href="https://mdbootstrap.com/">Royal Routes</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
