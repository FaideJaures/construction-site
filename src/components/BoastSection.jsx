import React from 'react';
import { FaShieldAlt, FaUsers, FaLightbulb } from 'react-icons/fa'; // Assuming react-icons is installed
import '../style/BoastSection.css'; 

const BoastSection = () => {
  return (
    <section className="boast">
      <div className="card">
        <FaShieldAlt className="icon" />
        <h3 className="title">Healthy & Safety First</h3>
        <p className="caption">We prioritize the health and safety of our team and clients in every project.</p>
      </div>
      <div className="card">
        <FaUsers className="icon" />
        <h3 className="title">Experienced Experts</h3>
        <p className="caption">Our team consists of seasoned professionals with years of industry expertise.</p>
      </div>
      <div className="card">
        <FaLightbulb className="icon" />
        <h3 className="title">We're Innovative</h3>
        <p className="caption">We bring creative and forward-thinking solutions to all our endeavors.</p>
      </div>
    </section>
  );
};

export default BoastSection;