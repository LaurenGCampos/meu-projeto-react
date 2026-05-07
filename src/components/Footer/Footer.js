import React from 'react';
import './Footer.css';
import logo from '../../assets/logo.png';

function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-about">
            <img src={logo} alt="Saracatinga Logo" className="footer-logo" />
            <p className="footer-text">
              A melhor clínica veterinária para o seu melhor amigo. Cuidado, amor e tecnologia a serviço da vida.
            </p>
          </div>
          <div className="footer-contact">
            <h3>Contato</h3>
            <ul className="contact-list">
              <li>📍 Rua das Flores, 123 - Centro, Cidade - UF</li>
              <li>📞 (11) 99999-9999</li>
              <li>✉️ contato@saracatinga.com.br</li>
            </ul>
          </div>
          <div className="footer-hours">
            <h3>Horário de Funcionamento</h3>
            <ul className="hours-list">
              <li>Segunda - Sexta: 08:00 às 20:00</li>
              <li>Sábado: 08:00 às 18:00</li>
              <li>Domingo: Emergências 24h</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Clínica Veterinária Saracatinga. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
