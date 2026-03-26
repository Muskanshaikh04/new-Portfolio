import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { personalInfo } from '../../assets/data';

const About = () => {
  return (
    <section id="about" className="section">
      <Container>
        <div className="section-title">
          <h2 data-aos="flip-up">About Me</h2>
        </div>
        <Row className="align-items-center">
          <Col lg={5} md={6} className="about-image mb-4 mb-lg-0" data-aos="fade-up"
     data-aos-duration="3000">
            <img 
              src="https://img.freepik.com/premium-photo/portrait-office-worker-beautiful-business-boss-suit_1066853-70.jpg" 
              alt="About" 
            />
          </Col>
          <Col lg={7} md={6} className="about-content" data-aos="fade-left">
            <h3>Who am I?</h3>
            <p>{personalInfo.about}</p>
            <Row>
              <Col sm={6}>
                <div className="info-item mb-3">
                  <span>Name:</span>
                  <span>{personalInfo.name}</span>
                </div>
              </Col>
              <Col sm={6}>
                <div className="info-item mb-3">
                  <span>Email:</span>
                  <span>{personalInfo.email}</span>
                </div>
              </Col>
              <Col sm={6}>
                <div className="info-item mb-3">
                  <span>Location:</span>
                  <span>{personalInfo.location}</span>
                </div>
              </Col>
              <Col sm={6}>
                <div className="info-item mb-3">
                  <span>Availability:</span>
                  <span>Freelance</span>
                </div>
              </Col>
            </Row>
            <Button as="a"href={personalInfo.resumeLink} download="Muskan_shaikh_cv.pdf" className="btn-primary-custom mt-3">
              Download CV
            </Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;