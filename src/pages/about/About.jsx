import React from 'react';
import './About.css';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import Team from '../../components/team/Team';

const About = () => {
  return (
    <>
      <Navbar />
      <div className="about-container">
        <div className="top-section">
          <div className="top-left">
            <h2>Welcome to Royal Routes</h2>
            <p>A premium travel platform that helps you create unforgettable journeys.</p>
          </div>
          <div className="top-right">
            <img
              src="/assets/about-1.jpg"
              alt="Travelers"
              className="hero-image"
            />
          </div>
        </div>

        <div className="middle-section">
          <div className="side-label">About us</div>
          <div className="text-content">
            <p>
              Since our inception, Royal Routes has been committed to transforming the way people travel. We believe
              travel should be immersive, personal, and empowering. From weekend getaways to cross-continental
              adventures, we curate experiences that leave lasting memories.
            </p>
            <p>
              With a dedicated team of travel experts and global partners, we ensure every detail is handled, letting
              you focus on the journey. We host regular events, collaborations with local guides, and stories that
              inspire wanderlust.
            </p>
          </div>
          <div className='middle-right'></div>
        </div>

        <div className="bottom-section">
          <div className="bottom-left">
            <img
              src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca"
              alt="Explorer"
              className="hero-image"
            />
          </div>
          <div className="bottom-right">
            <p className='founder-header'> Meet Our Founder </p>
            <p className='founder-content'>
                John Anderson founded Royal Routes in 1999 with a firm belief that travel is life’s greatest teacher — instilling everything from ambition to gratitude.
                His mission is to craft meaningful travel experiences for every individual. By blending unbeatable prices with personalized feedback and thoughtfully curated itineraries, Mr. Anderson and Royal Routes are dedicated to making every journey unforgettable.
            </p>
          </div>
        </div>
        <Team />
        <Footer />
      </div>
      
      {/* <Footer /> */}
    </>
  );
};

export default About;
