import React from "react";
import "../style/Hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">
      <h1>Welcome to [Company's name]</h1>
      <div className="cta">
        <a href="#contact">Contact Us</a>
        <a href="#about">About Us</a>
      </div>
      <p>Showcasing our work and expertise.</p>
    </section>
  );
};

export default Hero;
