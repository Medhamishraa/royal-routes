// src/pages/host/Host.jsx
import React, { useState } from 'react';
import Collage from '../../components/collage/Collage';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import { FaMapMarkerAlt } from "react-icons/fa";
import './Host.css';
import { useDispatch, useSelector } from 'react-redux';
import { submitHostForm } from '../../redux/hostSlice';
import 'react-phone-input-2/lib/style.css';
import PhoneInput from 'react-phone-input-2';
import Select from 'react-select';
import { Country, State, City } from 'country-state-city';

const Host = () => {
  const dispatch = useDispatch();
  const hostData = useSelector((state) => state.host);

  const [formDetails, setFormDetails] = useState({
    hostName: '',
    propertyName: '',
    gstId: '',
    country: '',
    state: '',
    city: '',
    businessEmail: '',
    personalEmail: '',
    businessPhone: '',
    personalPhone: '',
  });

  const [location, setLocation] = useState({
    country: null,
    state: null,
    city: null,
  });

  const [submitted, setSubmitted] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const handleChange = (e) => {
    setFormDetails({ ...formDetails, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allFieldsFilled = Object.values(formDetails).every(field => field.trim() !== '');
    if (!allFieldsFilled) return alert("Please fill out all fields before submitting.");

    dispatch(submitHostForm(formDetails));
    setFormDetails({
      hostName: '',
      propertyName: '',
      gstId: '',
      country: '',
      state: '',
      city: '',
      businessEmail: '',
      personalEmail: '',
      businessPhone: '',
      personalPhone: '',
    });
    setLocation({ country: null, state: null, city: null });
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <div>
        <div className="host-header-container">
          <div className='host-header'>
            <FaMapMarkerAlt className='host-header-icon' />
            <div className="host-title">
              <h1> Host Your Property</h1>
              <h4>Now with Royal Routes, for a seamless journey</h4>
            </div>
          </div>
        </div>

        <Collage />

        <div className="custom-host-form">
          <h2>Register Your Property</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row-single">
              <input type="text" name="hostName" placeholder="Host Name" value={formDetails.hostName} onChange={handleChange} required />
            </div>

            <div className="form-row-double">
              <input type="text" name="propertyName" placeholder="Property Name" value={formDetails.propertyName} onChange={handleChange} required />
              <input type="text" name="gstId" placeholder="GST ID" value={formDetails.gstId} onChange={handleChange} required />
            </div>

            <div className="form-row-combined">
              <Select
                options={Country.getAllCountries().map(c => ({ label: c.name, value: c.isoCode }))}
                placeholder="Select Country"
                value={location.country}
                onChange={(selected) => {
                  setLocation({ country: selected, state: null, city: null });
                  setFormDetails({ ...formDetails, country: selected.label, state: '', city: '' });
                }}
              />

              <Select
                options={
                  location.country ?
                    State.getStatesOfCountry(location.country.value).map(s => ({ label: s.name, value: s.isoCode })) : []
                }
                placeholder="Select State"
                value={location.state}
                onChange={(selected) => {
                  setLocation({ ...location, state: selected, city: null });
                  setFormDetails({ ...formDetails, state: selected.label, city: '' });
                }}
                isDisabled={!location.country}
              />

              <Select
                options={
                  location.state ?
                    City.getCitiesOfState(location.country.value, location.state.value).map(c => ({ label: c.name, value: c.name })) : []
                }
                placeholder="Select City"
                value={location.city}
                onChange={(selected) => {
                  setLocation({ ...location, city: selected });
                  setFormDetails({ ...formDetails, city: selected.label });
                }}
                isDisabled={!location.state}
              />
            </div>

            <div className="form-row-combined">
              <input type="email" name="businessEmail" placeholder="Business Email" value={formDetails.businessEmail} onChange={handleChange} required />
              <PhoneInput
                country={'in'}
                value={formDetails.businessPhone}
                onChange={(phone) => setFormDetails({ ...formDetails, businessPhone: phone })}
                inputProps={{ name: 'businessPhone', required: true, placeholder: "Business Phone" }}
                containerClass="phone-input"
                inputClass="phone-field"
              />
            </div>

            <div className="form-row-combined">
              <input type="email" name="personalEmail" placeholder="Personal Email" value={formDetails.personalEmail} onChange={handleChange} required />
              <PhoneInput
                country={'in'}
                value={formDetails.personalPhone}
                onChange={(phone) => setFormDetails({ ...formDetails, personalPhone: phone })}
                inputProps={{ name: 'personalPhone', required: true, placeholder: "Personal Phone" }}
                containerClass="phone-input"
                inputClass="phone-field"
              />
            </div>

            <button type="submit">Submit</button>
          </form>

          {submitted && (
            <div className="submission-msg">
              Thank you for your response, we will be contacting you shortly post verification. <br />
              <button onClick={() => setShowDropdown(!showDropdown)}>
                {showDropdown ? "Hide Response" : "View Response"}
              </button>
              {showDropdown && (
                <div className="dropdown-content">
                  <pre>{JSON.stringify(hostData, null, 2)}</pre>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Host;
