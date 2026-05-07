import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">
        <div className="about-content">
          <h2 className="section-title">Sobre Nós</h2>
          <p className="about-text">
            A <strong>Saracatinga</strong> nasceu de um sonho: proporcionar um atendimento veterinário
            onde a tecnologia e a ciência se encontram com o amor e a compaixão pelos animais.
          </p>
          <p className="about-text">
            Nossa equipe é formada por profissionais altamente capacitados e apaixonados pelo que fazem.
            Acreditamos que cada pet é um membro da família e merece ser tratado com o máximo de respeito,
            carinho e dedicação.
          </p>
          <div className="stats">
            <div className="stat-item">
              <span className="stat-number">+5k</span>
              <span className="stat-label">Pets Atendidos</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">10</span>
              <span className="stat-label">Anos de Experiência</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">15</span>
              <span className="stat-label">Especialistas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
