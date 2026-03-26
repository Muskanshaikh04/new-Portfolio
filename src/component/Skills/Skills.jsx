import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import * as FaIcons from "react-icons/fa";
import * as SiIcons from "react-icons/si";

import { skills } from '../../assets/data';

const Skills = () => {
  return (
    <section id="skills" className="section">
      <Container>
        <div className="section-title">
          <h2 data-aos="fade-up">My Skills</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            Technologies I work with
          </p>
        </div>
        <Row>
          {skills.map((skill, index) => {
            // const IconComponent = FaIcons[skill.icon];
            const IconComponent = 
            FaIcons[skill.icon] || SiIcons[skill.icon];

           return(
            <Col lg={4} md={6} key={index} className='mb-4' >
              <div className="skill-card" data-aos="fade-up"data-aos-delay={index * 50}>
                {IconComponent && <IconComponent size={40}/>}
                  <h5>{skill.name}</h5>
                  <p>{skill.technology}</p>
                </div> 
            </Col>
          );
          })};
        </Row>
      </Container>
    </section>
  );
};

export default Skills;