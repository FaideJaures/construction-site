import React from 'react';
import "../style/ServicesSection.css"

const ServicesSection = () => {
  return (
    <section id="services" className="services">
      <h2>What We Offer</h2>
      <div className="services-cards">
        <div className="card">
          <img src="https://placehold.co/300x150/png" alt="House Repair" />
          <h3>House Repair</h3>
          <p>Expert repair services for your home.</p>
        </div>
        <div className="card">
          <img src="https://placehold.co/300x150/png" alt="Construction Buildings" />
          <h3>Construction Buildings</h3>
          <p>Building high-quality structures.</p>
        </div>
        <div className="card">
          <img src="https://placehold.co/300x150/png" alt="Conceptual Designs" />
          <h3>Conceptual Designs</h3>
          <p>Innovative design solutions.</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;