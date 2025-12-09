import React, { useEffect, useState } from 'react';
import './Testimonials.css';
import { FaArrowRight } from "react-icons/fa";
import { Link } from 'react-router-dom';
import testimonials from '../../data/testimonials.json';


const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = 5;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const getVisibleCards = () => {
    const cards = [];
    for (let i = 0; i < visibleCount; i++) {
      const index = (currentIndex + i) % testimonials.length;
      cards.push({ ...testimonials[index], index: i });
    }
    return cards;
  };

  const visibleCards = getVisibleCards();

  return (
    <section className="testimonials-section">
      <div className="testimonials-header">
        <h2 className="testimonial-heading">What Our Travellers Have To Say</h2>
      </div>

      <div className="testimonial-carousel">
        {visibleCards.map((testimonial, idx) => (
          <div
            key={idx}
            className={`testimonial-card ${idx === 2 ? 'active' : ''}`}
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <img src={testimonial.image} alt={testimonial.name} className="testimonial-img" />
            <h3>{testimonial.name}</h3>
            <h4>{testimonial.role}</h4>
            <p>{testimonial.text}</p>
          </div>
        ))}
      </div>

      <div className="testimonial-footer">
        <Link to="/blogs" className="more-testimonials-link">
          {/* <p className="more-testimonials">
            Check out more testimonials <FaArrowRight />
          </p> */}
        </Link>
      </div>
    </section>
  );
};

export default Testimonials;
