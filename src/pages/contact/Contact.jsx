// src/pages/contact/Contact.jsx

import React from "react";
import Navbar from "../../components/navbar/Navbar";
import Footer from "../../components/footer/Footer";
import ContactForm from "../../components/contactform/ContactForm";
import "./Contact.css";

const Contact = () => {
  return (
    <>
      <Navbar />
      <div className="contactpage-container dynamic-bg">
        <div className="contactpage-contactform">
          <h2 className="contactpage-heading">Contact Royal Routes</h2>
          <p className="contactpage-subtext">We’d love to help you plan your perfect journey.</p>
          <ContactForm />
        </div>       
      </div>
      <Footer />
    </>
  );
};

export default Contact;
