import React, { useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'aos/dist/aos.css';
import './App.css';
import AOS from 'aos';

import Navbar from './component/Navbar/Navbar';
import Hero from './component/Hero/Hero';
import About from './component/About/About';
import Services from './component/Services/Services';
import Skills from './component/Skills/Skills';
import Projects from './component/Projects/Project';
import Contact from './component/Contact/Contact';
import Footer from './component/Footer/Footer';

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      offset: 100,
      easing: 'ease-out-cubic'
    });
  }, []);

  return (
    <div className="App">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;