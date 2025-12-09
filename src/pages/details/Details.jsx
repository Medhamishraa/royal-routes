import React from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import trendingData from '../../data/trendingData.json';
import './Details.css';

const Details = () => {
  const { id } = useParams();
  const city = trendingData.find((item) => item.id === parseInt(id));

  if (!city) {
    return <div>City not found.</div>;
  }

  return (
    <>
    <Navbar />
    <div className="details-wrapper">
  <div className="details-page">
    <div className="details-content">
      <h1>{city.title}, {city.country}</h1>
      <div>
        <h3 className="section-title">Description</h3>
        <p>{city.description}</p>

        <h3 className="section-title">History</h3>
        <p>{city.history}</p>

        <h3 className="section-title">Currency</h3>
        <p>{city.currency}</p>

        <h3 className="section-title">Best Hotels</h3>
        <p>{city.hotels.join(', ')}</p>

        <h3 className="section-title">Famous Tourist Spots</h3>
        <p>{city.touristSpots.join(', ')}</p>

        <h3 className="section-title">Top 5 Things to Remember</h3>
        <ul>
          {city.tips.map((tip, idx) => (
            <li key={idx}>{tip}</li>
          ))}
        </ul>
      </div>
    </div>

    <img src={city.image} alt={city.title} className="details-image" />
  </div>
</div>
 <Footer />
</>
  );
};

export default Details;
