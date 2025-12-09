import React, { useState } from 'react';
import './CarForm.css';
import { FaChevronDown } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const CarForm = () => {
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [serviceType, setServiceType] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [numCars, setNumCars] = useState(1);
  const [days, setDays] = useState(1);
  const [licenseNumber, setLicenseNumber] = useState('');

  const cities = ['Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad'];
  const serviceTypes = ['Rental Car', 'Rental Taxi', 'Group Travel', 'Intra-city Commute'];
  const carTypes = [
    { label: 'Sedan', img: 'public/assets/sedan.jpeg' },
    { label: 'SUV', img: 'public/assets/suv.avif' },
    { label: 'Hatchback', img: 'public/assets/hatchback.jpeg' },
    { label: 'Jeep', img: 'public/assets/jeep.avif' },
    { label: 'Convertible', img: 'public/assets/convertible.jpg' }
  ];
  return (
    <>
      <div className="carform-container">
        <div className="carform-header">Book Your Car Service</div>

        <div className="carform-input-row">
          <div className="carform-dropdown">
            <label>From</label>
            <div className="carform-input-box">
              <select value={fromCity} onChange={(e) => setFromCity(e.target.value)}>
                <option value="">Select city</option>
                {cities.map((city) => <option key={city} value={city}>{city}</option>)}
              </select>
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="carform-dropdown">
            <label>To</label>
            <div className="carform-input-box">
              <select value={toCity} onChange={(e) => setToCity(e.target.value)}>
                <option value="">Select city</option>
                {cities.map((city) => <option key={city} value={city}>{city}</option>)}
              </select>
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="carform-dropdown">
            <label>Type of Service</label>
            <div className="carform-input-box">
              <select value={serviceType} onChange={(e) => setServiceType(e.target.value)}>
                <option value="">Select service</option>
                {serviceTypes.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
              <FaChevronDown className="dropdown-icon" />
            </div>
          </div>

          <div className="carform-dropdown">
            <label>No. of Passengers</label>
            <div className="carform-input-box">
              <input type="number" min="1" max="10" value={passengers} onChange={(e) => setPassengers(Number(e.target.value))} />
            </div>
          </div>

          <div className="carform-dropdown">
            <label>No. of Cars</label>
            <div className="carform-input-box">
              <input type="number" min="1" max="3" value={numCars} onChange={(e) => setNumCars(Number(e.target.value))} />
            </div>
          </div>

          <div className="carform-dropdown days">
            <label>No. of Days</label>
            <div className="carform-input-box">
              <input type="number" min="1" max="30" value={days} onChange={(e) => setDays(Number(e.target.value))} />
            </div>
          </div>

          <div className="carform-dropdown license">
            <label>License Number</label>
            <div className="carform-input-box">
              <input type="text" placeholder="e.g. DL01AB1234" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} />
            </div>
          </div>
        </div>

        <div className="carform-search-button-container">
          <button className="carform-search-btn">Search Cars</button>
        </div>
      </div>

      <div className="car-carousel">
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
        >
          {carTypes.map(({ label, img }) => (
            <SwiperSlide key={label}>
              <img src={img} alt={label} className="car-carousel-image" />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </>
  );
};

export default CarForm;
