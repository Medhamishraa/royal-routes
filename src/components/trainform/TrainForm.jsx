import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaExchangeAlt, FaChevronDown } from 'react-icons/fa';
import './TrainForm.css';

const TrainForm = () => {
  const [tripType, setTripType] = useState('one-way');
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [departureDate, setDepartureDate] = useState(null);
  const [returnDate, setReturnDate] = useState(null);
  const [travellersDropdownOpen, setTravellersDropdownOpen] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [travelClass, setTravelClass] = useState('Second Class');

  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad'];

  const swapCities = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const applyTravellers = () => {
    setTravellersDropdownOpen(false);
  };

  return (
    <>
    <div className="train-container">
      <div className="train-headers">
        <div className="trip-type">
          <label>
            <input type="radio" value="one-way" checked={tripType === 'one-way'} onChange={() => setTripType('one-way')} />
            One-way
          </label>
          <label>
            <input type="radio" value="round-trip" checked={tripType === 'round-trip'} onChange={() => setTripType('round-trip')} />
            Round-trip
          </label>
        </div>
        <div className="description">Book Indian Railways Tickets</div>
      </div>

      <div className="user-fillups">
        <div className="train-input-row">
          <div className="dropdown with-icon">
            <label>From</label>
            <div className="input-box">
              <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
                <option value="">Select city</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="swap-button" onClick={swapCities}>
            <FaExchangeAlt />
          </div>

          <div className="dropdown with-icon">
            <label>To</label>
            <div className="input-box">
              <select value={toCity} onChange={(e) => setToCity(e.target.value)}>
                <option value="">Select city</option>
                {cities.map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="dropdown with-icon">
            <label>Departure</label>
            <div className="input-box">
              <DatePicker
                selected={departureDate}
                onChange={(date) => setDepartureDate(date)}
                placeholderText="Select departure date"
                className="date-picker-input"
                popperPlacement="top-start"
              />
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="dropdown with-icon">
            <label>Return</label>
            <div className="input-box">
              <DatePicker
                selected={returnDate}
                onChange={(date) => setReturnDate(date)}
                placeholderText="Select return date"
                disabled={tripType === 'one-way'}
                className="date-picker-input"
                minDate={departureDate}
                popperPlacement="top-start"
              />
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>
        </div>

        <div className="trainform-options-row">
          <div className="dropdown travellers-dropdown with-icon">
            <label>Travellers & Class</label>
            <div className="input-box" onClick={() => setTravellersDropdownOpen(!travellersDropdownOpen)}>
              <span>{adults} Adult, {children} Child, {infants} Infant - {travelClass}</span>
              <FaChevronDown className="dropdown-icon" />
            </div>

            {travellersDropdownOpen && (
              <div className="traveller-options">
                <div className="count-row">
                  <label>Adults</label>
                  <input type="number" min="1" max="9" value={adults} onChange={(e) => setAdults(Number(e.target.value))} />
                </div>
                <div className="count-row">
                  <label>Children</label>
                  <input type="number" min="0" max="6" value={children} onChange={(e) => setChildren(Number(e.target.value))} />
                </div>
                <div className="count-row">
                  <label>Infants</label>
                  <input type="number" min="0" max="6" value={infants} onChange={(e) => setInfants(Number(e.target.value))} />
                </div>
                <div className="class-options">
                  {['First Class', 'Second Class', 'Third Class', 'Chair Car', 'Non-AC', 'Sleeper'].map((cls) => (
                    <div
                      key={cls}
                      className={`class-option ${travelClass === cls ? 'selected' : ''}`}
                      onClick={() => setTravelClass(cls)}
                    >
                      {cls}
                    </div>
                  ))}
                </div>
                <button className="apply-btn" onClick={applyTravellers}>Apply</button>
              </div>
            )}
          </div>

          <div className="extra-savings-section">
            <label className="section-label">Extra Savings</label>
            <div className="savings-options">
              <label className="savings-option">
                <input type="radio" name="savings" value="none" /> Regular
              </label>
              <label className="savings-option">
                <input type="radio" name="savings" value="student" /> Student
              </label>
              <label className="savings-option">
                <input type="radio" name="savings" value="senior" /> Senior Citizen
              </label>
              <label className="savings-option">
                <input type="radio" name="savings" value="armed" /> Armed Forces
              </label>
              <label className="savings-option">
                <input type="radio" name="savings" value="doctor" /> Doctor & Nurses
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="search-button-container">
        <button className="search-btn">Search Trains</button>
      </div>
    </div>
    <div className="train-animation-wrapper">
      <img src="public/assets/train.png" alt="train" className="train-animation" />
    </div>
    </>
  );
};

export default TrainForm;
