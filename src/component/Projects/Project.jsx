import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { projects } from '../../assets/data';

const Projects = () => {
  return (
    <section id="projects" className="section">
      <Container>
        <div className="section-title">
          <h2 data-aos="fade-up">My Projects</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            Some of my recent work
          </p>
        </div>
        <Row>
          {projects.map((project, index) => (
            <Col lg={4} md={6} key={project.id} className="mb-4" data-aos="fade-up" data-aos-delay={index * 100}>
              <div className="project-card">
                <div className="project-image">
                  <img src={project.image} alt={project.title} />
                  <div className="project-overlay">
                    <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                      <FaExternalLinkAlt />
                    </a>
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                      <FaGithub />
                    </a>
                  </div>
                </div>
                <div className="project-info">
                  <span className="project-category">{project.category}</span>
                  <h4>{project.title}</h4>
                  <p>{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech, i) => (
                      <span key={i}>{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default Projects;