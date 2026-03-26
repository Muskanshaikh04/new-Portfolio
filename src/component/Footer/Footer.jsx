import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { personalInfo } from '../../assets/data';

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4 mb-lg-0">
            <div className="footer-logo">{personalInfo.name.split(' ')[0]}.</div>
            <p style={{ color: 'var(--text-muted)' }}>
              Building beautiful digital experiences with modern technologies.
            </p>
            <div className="footer-social">
              <a href={personalInfo.social.github} target="_blank" rel="noopener noreferrer">
                <FaGithub />
              </a>
              <a href={personalInfo.social.linkedin} target="_blank" rel="noopener noreferrer">
                <FaLinkedin />
              </a>
              <a href={personalInfo.social.twitter} target="_blank" rel="noopener noreferrer">
                <FaTwitter />
              </a>
              <a href={personalInfo.social.instagram} target="_blank" rel="noopener noreferrer">
                <FaInstagram />
              </a>
            </div>
          </Col>
          <Col lg={2} md={6} className="mb-4 mb-lg-0">
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#projects">Projects</a></li>
              </ul>
            </div>
          </Col>
          <Col lg={3} md={6} className="mb-4 mb-lg-0">
            <div className="footer-links">
              <h5>Services</h5>
              <ul>
                <li><a href="#services">Web Development</a></li>
                <li><a href="#services">Responsive Design</a></li>
                <li><a href="#services">Performance</a></li>
                <li><a href="#services">Backend Dev</a></li>
              </ul>
            </div>
          </Col>
          <Col lg={3} md={6}>
            <div className="footer-links">
              <h5>Contact</h5>
              <ul>
                <li><a href={`mailto:${personalInfo.email}`}>{personalInfo.email}</a></li>
                <li><a href={`tel:${personalInfo.phone}`}>{personalInfo.phone}</a></li>
                <li><a href="#contact">{personalInfo.location}</a></li>
              </ul>
            </div>
          </Col>
        </Row>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {personalInfo.name}. All Rights Reserved.</p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;