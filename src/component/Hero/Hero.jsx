import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';
import { personalInfo } from '../../assets/data';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <Container>
        <Row className="align-items-center">
          <Col lg={6} className="hero-content">
            <p className="hero-subtitle" data-aos="fade-up">Hello, I'm</p>
            <h1 className="hero-title" data-aos="fade-up" data-aos-delay="100">
              {personalInfo.name}
            </h1>
            <h3 style={{ color: 'var(--text-muted)', marginBottom: '20px' }} data-aos="fade-up" data-aos-delay="200">
              {personalInfo.title}
            </h3>
            <p className="hero-description" data-aos="fade-up" data-aos-delay="300">
              {personalInfo.subtitle}
            </p>
            <div className="hero-buttons" data-aos="fade-up" data-aos-delay="400">
              <Button href="#contact" className="btn-primary-custom me-3">
                Hire Me
              </Button>
              <Button href="#projects" className="btn-outline-custom">
                View Work
              </Button>
            </div>
          </Col>
          <Col lg={6} className="hero-image text-center" data-aos="fade-left" data-aos-delay="500">
            <img 
              src="https://img.freepik.com/premium-photo/business-executive-woman_841014-8687.jpg" 
              alt="Profile" 
              style={{ width: '100%', maxWidth: '700px' }}
            />
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Hero;