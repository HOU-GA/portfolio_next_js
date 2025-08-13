import Image from 'next/image';
import React from 'react';
import '../components/Hero.css';
import portfImage from '../public/assets/portf.avif'; // Import correct de l'image
const Hero = () => {
  return (
    <div className="hero-container">
      <div className="hero-content">
      <div className="profile-image-container">
          <Image 
            src={portfImage}
            alt='Portrait de Houssem Gaida'
            width={300}  // Taille ajustable
            height={300} // Doit être égal à width pour un cercle parfait
            className="profile-image-round"
            priority
          />
        </div>
                
        <div className="hero-text">
          <h1>Bonjour, je suis Houssem</h1>
          <p className="subtitle">Ingénieur en Informatique depuis 2014</p>
          
          <div className="social-icons">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-linkedin-in"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <i className="fab fa-github"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;