import React from "react";
import "./Landing.css";
import Navbar from "../../components/navbar/Navbar";
import Collage from "../../components/collage/Collage";
import Trending from "../../components/trending/Trending";
import Footer from "../../components/footer/Footer";

const Landing = () => {
  return (
    <>
    <Navbar/>
    <div className="landing">
        <div className="landing-hero">
        <video className="landing-video-bg" autoPlay muted loop playsInline>
            <source src="public/assets/landing-bg.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        {/* <div className="overlay" /> */}
            <div className="landing-content landing-overlay">
                <h1>Royal Routes</h1>
                <p>Your gateway to unforgettable adventures</p>
                <a href="/plan" className="btn-primary">Explore Destinations</a>
            </div>
        </div>
        <section className="stats-section">
            <div className="stats-overlay" />
            <div className="stats-container">
                <div className="stat-item">
                    <img className='stat-logo' src='src/assets/logob.png' />
                </div>
                <div className="stat-item">
                    <h2>80+</h2>
                     <p>Team<br />Members</p>
                </div>
            <div className="stat-item">
                    <h2>21</h2>
                     <p>Years<br />of Travel</p>
            </div>
            <div className="stat-item">
                    <h2>31</h2>
                     <p>Service<br />Awards</p>
            </div>
            <div className="stat-item">
                <h2>25</h2>
                <p>Offices<br />WorldWide</p>
            </div>
            </div>
        </section>
    </div>
    <Collage />
    <Trending />
    <Footer />
    </>
  );
};

export default Landing;
