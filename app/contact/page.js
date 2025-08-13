'use.client'
import React from 'react';
import './contact.css';

const Contact = () => {
  /*const handleContactClick = () => {
    window.location.href = "mailto:houssem@gmail.com?subject=Contact%20depuis%20portfolio";
  };*/

  return (
    <div className='pagecontact'>
      <div className="contact-card">
        <h1>Contactez-moi</h1>
        
        <p className="contact-message">
          Passionné par de nouveaux défis techniques, je serais ravi d'échanger 
          sur votre projet. Que ce soit pour un besoin de développement, une 
          collaboration ou simplement une question, n'hésitez pas à me contacter.
        </p>
        
        <a 
  href="mailto:houssem@gmail.com" 
  className="contact-btn"
>
  Contactez-moi
  <span className="btn-icon">→</span>
</a>

        <div className="contact-info">
          <p>Email: houssem@gmail.com</p>
          <p>Téléphone: +XX XXX XXX XXX</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;