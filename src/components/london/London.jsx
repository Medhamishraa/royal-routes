import React, { useState } from 'react';
import './London.css';
import restaurants from '../../data/restaurants.json';

  // {
  //   img: '/assets/error-image.png',
  //   title: 'Error Loading Restaurant',
  //   category: 'Unknown',
  //   rating: 0,
  //   price: 0,
  //   status: 'Unavailable',
  //   location: 'Unknown'
  // }


const London = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemsPerSlide = 3;
  const totalSlides = Math.ceil(restaurants.length / itemsPerSlide);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const visibleItems = restaurants.slice(
    currentSlide * itemsPerSlide,
    currentSlide * itemsPerSlide + itemsPerSlide
  );

  return (
    <div className="london-component">
      <h1>Welcome to <span className='city-name'>LONDON</span></h1>
      <p><i>Where Timeless Charm Meets Modern Wonder.</i></p>

      <div className="london-section">
        <div className="london-left">
          <h2 className="gradient-text">A Symphony of History, Culture, and Contemporary Vibes.</h2>
          <p>
            From the iconic Tower Bridge to the vibrant streets of Soho, London seamlessly blends centuries
            of heritage with cutting-edge innovation. Explore royal legacies, literary roots, cozy pubs,
            and multicultural neighborhoods—all woven into one unforgettable journey.
          </p>
        </div>

        <div className="london-right">
          <div className="image-card-container">
            {[1, 2, 3, 4].map((num) => (
              <div className="image-card" key={num}>
                <img
                  src={`/assets/london${num}.jpeg`}
                  alt={`London ${num}`}
                  onError={(e) => e.target.src = '/assets/error_image.jpeg'}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='london-cuisines'>
        <h2>Discover the best of cuisines, rated the most popular among the crowd!</h2>
        <div className="carousel-wrapper">
          <button className="nav-button left" onClick={handlePrev}>&#8249;</button>
          <div className="carousel-container">
            {visibleItems.map((item, index) => (
              <div className="restaurant-card" key={index}>
                <figure className="card card-product-grid card-lg">
                  <a href="#" className="img-wrap">
                    <img
                      src={item.img}
                      alt={item.title}
                      onError={(e) => e.target.src = '/assets/error.jpg'}
                    />
                  </a>
                  <figcaption className="info-wrap-header">
                    <div className="row">
                      <div className="col-9">
                        <p href="#" className="info-title">{item.title}</p>
                        <p><span className="rated">{item.category}</span></p>
                      </div>
                      <div className="col-3 text-right">
                        <div className="rating">
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star"></i>
                          <i className="fa fa-star-half-alt"></i>
                          <span className="rated">Rated {item.rating}/5</span>
                        </div>
                      </div>
                    </div>
                  </figcaption>
                  <div className="bottom-wrap-payment">
                    <figcaption className="info-wrap">
                      <div className="row">
                        <div className="col-9">
                          <p className="title">Estimate: £{item.price}/person</p>
                          <p><span className="rated">{item.status}</span></p>
                        </div>
                      </div>
                    </figcaption>
                    <div className="col-3 text right">
                          <div className="rating">📍{item.location}</div>
                        </div>
                  </div>
                  <div className="bottom-wrap">
                    <a href="#" className="btn btn-primary float-right">Book Now</a>
                    <div className="price-wrap">
                      <a href="#" className="btn btn-warning float-left">More Info</a>
                    </div>
                  </div>
                </figure>
              </div>
            ))}
          </div>
          <button className="nav-button right" onClick={handleNext}>&#8250;</button>
        </div>

        <div className="indicators">
          {[...Array(totalSlides)].map((_, index) => (
            <span
              key={index}
              className={`dot ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default London;
