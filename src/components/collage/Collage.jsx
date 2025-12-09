// src/components/collage/Collage.jsx

import React from "react";
import "./Collage.css";
import collageData from "../../data/collageData.json";

const Collage = () => {
  return (
    <section className="photo-collage">
      <h2 className="collage-heading blog-quote">Every Photo Tells a Journey</h2>
      <div className="collage-grid">
        {collageData.map((item, index) => (
          <img
            key={index}
            src={item.src}
            alt={item.alt}
            onError={(e) => e.target.src = '/assets/error.jpg'}
            className={`collage-item ${item.className}`}
          />
        ))}
      </div>
    </section>
  );
};

export default Collage;
