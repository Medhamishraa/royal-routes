import React, { useState } from 'react';
import './Selection.css';
import { MdOutlineFlight } from "react-icons/md";
import { FaTrainSubway, FaUmbrellaBeach } from "react-icons/fa6";
import { PiCarSimpleFill } from "react-icons/pi";
import { RiHomeHeartLine, RiHotelFill } from "react-icons/ri";
import { BsPassportFill, BsCurrencyExchange } from "react-icons/bs";
import { MdLocalBar } from "react-icons/md";

const Selection = ({ onSelect }) => {
  const [active, setActive] = useState('flight');

  const handleSelect = (type) => {
    setActive(type);
    if (onSelect) onSelect(type); // Notify Plan.jsx
  };

  return (
    <div className='option-selector'>
      <div className="selector-center">
        <div className={`nav-link selector-link ${active === 'flight' ? 'active' : ''}`} onClick={() => handleSelect('flight')}>
          <MdOutlineFlight className="selector-icons" />
          <span>Flight</span>
        </div>
        <div className={`nav-link selector-link ${active === 'train' ? 'active' : ''}`} onClick={() => handleSelect('train')}>
          <FaTrainSubway className="selector-icons" />
          <span>Train</span>
        </div>
        <div className={`nav-link selector-link ${active === 'car' ? 'active' : ''}`} onClick={() => handleSelect('car')}>
          <PiCarSimpleFill className="selector-icons" />
          <span>Cars</span>
        </div>
        <div className={`nav-link selector-link ${active === 'homestay' ? 'active' : ''}`} onClick={() => handleSelect('homestay')}>
          <RiHomeHeartLine className="selector-icons" />
          <span>Homestays</span>
        </div>
        <div className={`nav-link selector-link ${active === 'hotel' ? 'active' : ''}`} onClick={() => handleSelect('hotel')}>
          <RiHotelFill className="selector-icons" />
          <span>Hotels</span>
        </div>
        <div className={`nav-link selector-link ${active === 'package' ? 'active' : ''}`} onClick={() => handleSelect('package')}>
          <FaUmbrellaBeach className="selector-icons" />
          <span>Packages</span>
        </div>
        <div className={`nav-link selector-link ${active === 'event' ? 'active' : ''}`} onClick={() => handleSelect('event')}>
          <MdLocalBar className="selector-icons" />
          <span>Events</span>
        </div>
        <div className={`nav-link selector-link ${active === 'visa' ? 'active' : ''}`} onClick={() => handleSelect('visa')}>
          <BsPassportFill className="selector-icons" />
          <span>Visa</span>
        </div>
        <div className={`nav-link selector-link ${active === 'currency' ? 'active' : ''}`} onClick={() => handleSelect('currency')}>
          <BsCurrencyExchange className="selector-icons" />
          <span>Currency</span>
        </div>
      </div>
    </div>
  );
};

export default Selection;
