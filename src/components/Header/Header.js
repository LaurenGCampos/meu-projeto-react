import React from 'react';
import './Header.css';
import logo from '../../assets/logo.png';

function Header() {
  return (
    <header className="header">
      <div className="header-container">
        <a href="/" className="logo-link">
          <img src={logo} alt="Saracatinga Logo" className="logo" />
          <span className="brand-name">Saracatinga</span>
        </a>
        <nav className="nav-links">
          <a href="#home">Início</a>
          <a href="#services">Serviços</a>
          <a href="#about">Sobre Nós</a>
          <a href="#contact">Contato</a>
        </nav>
        <div className="header-actions">
          <a href="#contact" className="btn-primary">Agendar</a>
        </div>
      </div>
    </header>
  );
}

export default Header;
