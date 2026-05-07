import React from 'react';
import './Hero.css';
import heroImage from '../../assets/hero_image.png';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Cuidado e carinho que seu pet <span className="highlight">merece</span>.
          </h1>
          <p className="hero-subtitle">
            Na Clínica Veterinária Saracatinga, oferecemos atendimento de excelência com a mais alta tecnologia para garantir a saúde e felicidade do seu melhor amigo.
          </p>
          <div className="hero-buttons">
            <a href="#contact" className="btn-primary hero-btn">Agendar Consulta</a>
            <a href="#services" className="btn-secondary hero-btn">Nossos Serviços</a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <img src={heroImage} alt="Cachorro e gato felizes na clínica" className="hero-image" />
          <div className="hero-blob"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
