// import React from 'react'
import './Plan.css';
import Navbar from '../../components/navbar/Navbar';
import Welcome from '../../components/welcome/Welcome';
import Selection from '../../components/selection/Selection';
import FlightForm from '../../components/flightform/FlightForm';
import TrainForm from '../../components/trainform/TrainForm';
import CarForm from '../../components/carform/CarForm';
import DefaultForm from '../../components/defaultform/DefaultForm';
import Footer from '../../components/footer/Footer';
import Trending from '../../components/trending/Trending';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Plan = () => {
  const [selectedOption, setSelectedOption] = useState('flight');

  const handleSelect = (option) => {
    if (option === 'event') {
      navigate('/events');
    } else {
      setSelectedOption(option);
    }
  };
  
  
    const renderForm = () => {
        switch (selectedOption) {
          case 'flight':
            return <FlightForm />;
          case 'train':
            return <TrainForm />;
          case 'car':
            return <CarForm />;
          case 'homestay':
              return <DefaultForm />;
          case 'visa':
            return <DefaultForm />;
          case 'currency':
            return <DefaultForm />;
            case 'package':
              return <DefaultForm />;
          default:
            return <FlightForm />;
        }
      };
      const navigate = useNavigate();

    return (
    <div>
        <Navbar />
        <Welcome />
        <Selection onSelect={handleSelect} />
        {renderForm()}
        <Trending />
        <Footer />
    </div>
  )
}

export default Plan