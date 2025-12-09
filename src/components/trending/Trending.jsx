import React from 'react';
import './Trending.css';
import { useNavigate } from 'react-router-dom';
import trendingData from '../../data/trendingData.json';

// const trendingData = [
//   { id: 1, title: 'Santorini, Greece', image: '/assets/santorini.jpeg' },
//   { id: 2, title: 'Kyoto, Japan', image: '/assets/kyoto.jpeg' },
//   { id: 3, title: 'Banff, Canada', image: '/assets/banff.jpg' },
//   { id: 4, title: 'Amalfi Coast, Italy', image: '/assets/amalfi.jpg' },
//   { id: 5, title: 'Bali, Indonesia', image: '/assets/bali.jpeg' },
//   { id: 6, title: 'Masai Mara, Kenya', image: '/assets/masai.jpg' },
//   { id: 7, title: 'Lakshwadeep, India', image: '/assets/lakshwadeep.jpg' },
// ];

// Repeating the list for infinite scroll effect
const extendedData = [...trendingData, ...trendingData];

const Trending = () => {
  const navigate = useNavigate();

  // Extend data if needed
  {extendedData.map((place, index) => (
    <div
      className="carousel-card"
      key={`${place.id}-${index}`}
      onClick={() => handleCardClick(place.id)}
      style={{ cursor: 'pointer' }}
    >
      ...
    </div>
  ))}

  const handleCardClick = (id) => {
    navigate(`/details/${id}`);
  };

  return (
    <section className="activity-carousel">
      <h2 className='collage-heading blog-quote'>Current Travel Favourites</h2>
      <div className="carousel-container">
        <div className="carousel-track">
          {extendedData.map((place) => (
            <div
              className="carousel-card"
              key={place.id}
              onClick={() => handleCardClick(place.id)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={place.image}
                alt={place.title}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = '/assets/error.jpg';
                }}
              />
              <div className="carousel-label">{place.title}, {place.country}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Trending;
