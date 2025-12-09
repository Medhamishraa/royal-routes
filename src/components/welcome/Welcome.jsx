import React from 'react';
import './Welcome.css';
import Selection from "../selection/Selection.jsx";


import FlightForm from '../flightform/FlightForm.jsx';

const Welcome = () => {
  return (
    <div className="background-container">
      <div className="dark-overlay"></div>
      {/* <div className="overlay-content">
        <Selection />
      <div className="flight-container"> 
        <FlightForm />
      </div>
    </div> */}
  </div>
  );
};

export default Welcome;
