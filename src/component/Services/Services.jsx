import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FaCode, FaMobileAlt, FaRocket, FaDatabase } from 'react-icons/fa';
import { services } from '../../assets/data';

const iconMap = {
  FaCode: FaCode,
  FaMobileAlt: FaMobileAlt,
  FaRocket: FaRocket,
  FaDatabase: FaDatabase
};

const Services = () => {
  return (
    <section id="services" className="section services-section">
      <Container>
        <div className="section-title">
          <h2 data-aos="fade-up">My Services</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            What I can do for you
          </p>
        </div>
        <Row>
          {services.map((service, index) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Col lg={3} md={6} key={index} className="mb-4" data-aos="fade-up" data-aos-delay={index * 100}>
                <div className="service-card">
                  <div className="service-icon">
                    <IconComponent />
                  </div>
                  <h4>{service.title}</h4>
                  <p>{service.desc}</p>
                </div>
              </Col>
            );
          })}
        </Row>
      </Container>
    </section>
  );
};

export default Services;