import React from 'react';
import Image from 'next/image';
import './about.css';

const About = () => {
  return (
    <div className='page'>
      <div className="about-container">
        <h1 className="title">À Propos de Moi</h1>
        
        <div className="content-wrapper">
          <div className="text-content">
            <p className="intro-text">
              En tant que développeur, j'ai toujours été passionné par la création de solutions 
              technologiques innovantes. Mon parcours dans l'informatique depuis 2014 m'a permis 
              d'acquérir une expertise solide dans le développement web et mobile.
            </p>
            <p>
              Je mets mon savoir-faire au service de projets ambitieux, en alliant rigueur technique 
              et créativité. Mon approche est centrée sur l'utilisateur final pour offrir des 
              applications à la fois performantes et intuitives.
            </p>
          </div>
          
          <div className="image-container">
            <Image 
              src="/assets/propos.jpg"  // Chemin depuis la racine public
              alt="Photo de profil"
              width={350}
              height={350}
              className="profile-image"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;