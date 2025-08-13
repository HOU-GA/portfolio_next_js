"use client"

import React from 'react';
import { Card } from 'react-bootstrap';
import { FaGithub, FaTwitter, FaLinkedin, FaEnvelope, FaPhone } from 'react-icons/fa';
import '../components/Footer.css'
const Footer = () => {
  return (
    <div className="footer-container">
      <Card className="footer-card">
        <Card.Body className="footer-body">
          <div className="footer-content">
            <h5 className="footer-title">PortFolio 2025</h5>
            <p className="footer-subtitle">Développeur Full Stack React/Node.js</p>
            
            <div className="social-icons">
              <a href="https://github.com/votreprofil" target="_blank" rel="noopener noreferrer">
                <FaGithub className="icon" />
              </a>
              <a href="https://twitter.com/votreprofil" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="icon" />
              </a>
              <a href="https://linkedin.com/in/votreprofil" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="icon" />
              </a>
              <a href="mailto:houssem@gmail.com">
                <FaEnvelope className="icon" />
              </a>
              <a href="tel:+1234567890">
                <FaPhone className="icon" />
              </a>
            </div>

            <div className="contact-info">
              <p>houssem@gmail.com</p>
              <p>+123 456 7890</p>
            </div>
          </div>
        </Card.Body>
        <Card.Footer className="footer-copyright">
          © {new Date().getFullYear()} Tous droits réservés
        </Card.Footer>
      </Card>
    </div>
  );
};

export default Footer;