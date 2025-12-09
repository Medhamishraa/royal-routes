import React, { useEffect } from 'react';
import Navbar from '../../components/navbar/Navbar';
import Footer from '../../components/footer/Footer';
import Testimonials from '../../components/testimonials/Testimonials';
import blogEntries from '../../data/blogEntries.json';
import './Blogs.css';

const Blogs = () => {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      },
      { threshold: 0.1 }
    );

    const cards = document.querySelectorAll('.blog-card');
    cards.forEach((card) => observer.observe(card));

    return () => cards.forEach((card) => observer.unobserve(card));
  }, []);

  return (
    <>
      <Navbar />
      <div className="blogs-section">
        <div className="blogs-header">
          <img className="blogs-header-img" src="/assets/title.png" alt="logo" />
          <div className="blogs-heading">
            <h1>The Royal Reader</h1>
            <h4>
              Authentic blogs and testimonials by our customers, featured across
              several trustworthy platforms.
            </h4>
          </div>
        </div>
        <Testimonials />
        <div className="blogs-grid">
          {blogEntries.map((entry, index) => (
            <div className="blog-card" key={index}>
              <img src={entry.image} alt="blog destination" className="blog-image" />
              <div className="blog-content">
                <p className="blog-quote">{entry.quote}</p>
                <p className="blog-author">— {entry.author}</p>
                <a href={entry.link} className="read-more">Read More →</a>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Blogs;
