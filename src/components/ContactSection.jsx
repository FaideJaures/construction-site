import React, { useState } from "react";
import "../style/ContactSection.css";
import { FaWhatsapp, FaFacebook, FaEnvelope, FaPhone } from "react-icons/fa";
import { LocateIcon, MailIcon, MailOpen, PhoneCallIcon } from "lucide-react";

const ContactSection = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("your-email@example.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact">
      <h2>Contactez-Nous</h2>
      <p>
        Restons en contact ! Choisissez le canal qui vous convient le mieux.
      </p>

      <div className="contact-links">
        <a
          href="https://wa.me/00000000"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-link"
        >
          <FaWhatsapp /> WhatsApp
        </a>

        <a
          href="https://facebook.com/00000000"
          target="_blank"
          rel="noopener noreferrer"
          className="facebook-link"
        >
          <FaFacebook /> Facebook
        </a>

        <a href="tel:+00000000" className="phone-link">
          <FaPhone /> Appeler
        </a>

        <button onClick={copyEmail} className="email-link">
          <FaEnvelope /> {copied ? "Copié !" : "Email"}
        </button>
      </div>

      {/* Additional contact info */}
      <div className="contact-info">
        <p>
          <MailIcon />
          000@000.00
        </p>
        <p>
          <PhoneCallIcon /> +0 (0) 000-000
        </p>
        <p>
          <LocateIcon />
          hello world
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
