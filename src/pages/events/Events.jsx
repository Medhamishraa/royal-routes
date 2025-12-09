import React, { useState } from 'react';
import Map from '../../components/map/Map';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import London from '../../components/london/London';
import './Events.css';

import { FaChevronDown } from 'react-icons/fa';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const Events = () => {
  const cities = ['Delhi', 'London', 'Paris', 'Tokyo', 'New York'];
  const themes = ['Nightlife', 'History', 'Cuisines', 'Adventure', 'Health & Wellness', 'Cultural', 'Children Friendly', 'Architecture'];

  const [fromCity, setFromCity] = useState('London');
  const [departureDate, setDepartureDate] = useState(new Date());
  const [returnDate, setReturnDate] = useState(null);
  const [tripType, setTripType] = useState('round-trip');
  const [numPeople, setNumPeople] = useState(1);
  const [isChildFriendly, setIsChildFriendly] = useState(false);
  const [selectedThemes, setSelectedThemes] = useState([]);
  const [showCityComponent, setShowCityComponent] = useState(false);

  const handleThemeToggle = (theme) => {
    if (selectedThemes.includes(theme)) {
      setSelectedThemes(selectedThemes.filter(t => t !== theme));
    } else {
      setSelectedThemes([...selectedThemes, theme]);
    }
  };

  const handleSearch = () => {
    console.log({
      fromCity,
      departureDate,
      returnDate,
      tripType,
      numPeople,
      isChildFriendly,
      selectedThemes,
    });
  
    setShowCityComponent(true);
  };
  
  const cityComponents = {
    London: <London />,
  };
  
  return (
    <>
      <Navbar />
      <div className='events'>
        <div className='events-header'>
          <Map />
        </div>

        <section className="activity-carousel"> 
          <h1>Choose from a wide variety of activities</h1> 
          <div className="carousel-container"> 
            <div className="carousel-track"> 
              {[ 
                { label: 'Nightlife', img: '/assets/nightlife.jpeg' },
                { label: 'History', img: '/assets/history.jpeg' }, 
                { label: 'Architecture', img: '/assets/architecture.jpeg' }, 
                { label: 'Health & Wellness', img: '/assets/health-wellness.jpeg' }, 
                { label: 'Adventure', img: '/assets/adventure.jpeg' }, 
                { label: 'Children-Friendly', img: '/assets/children-friendly.jpeg' }, 
                { label: 'Cuisines', img: '/assets/cuisines.jpeg' }, 
                { label: 'Culture', img: '/assets/culture.jpeg' }, 
                { label: 'Nightlife', img: '/assets/nightlife.jpeg' }, 
                { label: 'History', img: '/assets/history.jpeg' }, 
              ].map((item, index) => (
                <div className="carousel-card" key={index}> 
                  <img src={item.img} alt={item.label} onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = '/assets/error.jpg';
                  }}/>
                  <div className="carousel-label">{item.label}</div> 
                </div> 
              ))}
            </div>
          </div>
        </section>
        <div className='events-heading'>
            <h1>Help us fetch you the best events for your city staycations!</h1>
            <h5>Successfully planned itineraries of over 500 cities across the world!</h5>
          </div>
        <div className='eventform'>
          <div className="eventform-row">
            <div className="dropdown with-icon">
              <label>Select your city</label>
              <div className="input-box">
                <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
                  <option value="">City</option>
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
                />
                <FaChevronDown className="dropdown-icon" />
              </div>
            </div>

            <div className="dropdown with-icon">
              <label>People</label>
              <div className="input-box">
                <select value={numPeople} onChange={(e) => setNumPeople(parseInt(e.target.value))}>
                  {[...Array(10)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>{i + 1}</option>
                  ))}
                </select>
                <FaChevronDown className="dropdown-icon" />
              </div>
            </div>

            <div className="child-friendly-toggle">
              <label>Child-Friendly</label>
              <div className="toggle-buttons">
                <button
                  className={isChildFriendly ? 'selected' : ''}
                  onClick={() => setIsChildFriendly(true)}
                >
                  Yes
                </button>
                <button
                  className={!isChildFriendly ? 'selected' : ''}
                  onClick={() => setIsChildFriendly(false)}
                >
                  No
                </button>
              </div>
            </div>
          </div>

          <div className="theme-selection">
            <label>Select Your Theme Preferences</label>
            <div className="theme-options">
              {themes.map((theme) => (
                <label key={theme} className="theme-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedThemes.includes(theme)}
                    onChange={() => handleThemeToggle(theme)}
                  />
                  {theme}
                </label>
              ))}
            </div>
          </div>

          <div className='eventform-submit-container'>
            <button className= "eventform-submit" onClick={handleSearch}>Search</button>
          </div>
        </div>
      </div>
      {showCityComponent && (
        <div className="city-component-container">
          {cityComponents[fromCity] || <London />}
        </div>
      )}

      <Footer />
    </>
  );
};

export default Events;
