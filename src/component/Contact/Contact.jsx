import React,{useState} from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { personalInfo } from '../../assets/data';

const Contact = () => {
  const[showSuccess,setShowSuccess]=useState(false);
  const [formData,setFormData]=useState({
    name:"",
    email:"",
    subject:"",
    message:""
  });
  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value

    });
  };
  const handleSubmit =(e)=>{
    e.preventDefault();
    const oldMessages=JSON.parse(localStorage.getItem("contactMessages")) || [];

    const newMessage= {
      ...formData,
       date:new Date().toLocaleString()
      };

      const updatedMessages=[...oldMessages,newMessage];

      localStorage.setItem(
        "contactMessages",
        JSON.stringify(updatedMessages)
      );

      // alert("message stored successfully");
      setShowSuccess(true);

      setTimeout(()=>{
        setShowSuccess(false);
      },3000);

      setFormData({
        name:"",
        email:"",
        subject:"",
        message:""

      })


  }
  return (
    <section id="contact" className="section">
      <Container>
        <div className="section-title">
          <h2 data-aos="fade-up">Get In Touch</h2>
          <p data-aos="fade-up" data-aos-delay="100">
            Let's work together
          </p>
        </div>
        <Row>
          <Col lg={4} className="mb-4 mb-lg-0" data-aos="fade-right">
            <div className="contact-info">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div className="contact-details">
                  <h5>Email</h5>
                  <p>{personalInfo.email}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <div className="contact-details">
                  <h5>Phone</h5>
                  <p>{personalInfo.phone}</p>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <div className="contact-details">
                  <h5>Location</h5>
                  <p>{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </Col>
          <Col lg={8} data-aos="fade-left">
            <div className="contact-form">
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6} className="mb-3">
                    <Form.Control type="text" name="name" value={formData.name} onChange={handleChange} placeholder='Your Nmae' className='form-control' />
                  </Col>
                  <Col md={6} className="mb-3">
                    <Form.Control type="email"  name="email" value={formData.email} onChange={handleChange}  placeholder="Your Email" className="form-control" />
                  </Col>
                </Row>
                <Form.Control type="text" name="subject" value={formData.subject} onChange={handleChange}  placeholder="Subject" className="form-control mb-3" />
                <Form.Control as="textarea" rows="5"  name="message" value={formData.message} onChange={handleChange}  placeholder="Your Message" className="form-control mb-4" />
                <div className="text-center">
                  <Button type="submit" className="btn-primary-custom">
                    Send Message
                  </Button>
                </div>
                {showSuccess && (
                  <div className='custom-alert'>Meassage sent successfully</div>
                )} 
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;