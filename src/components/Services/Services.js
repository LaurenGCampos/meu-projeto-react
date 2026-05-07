import React from 'react';
import './Services.css';

const services = [
  { id: 1, title: 'Clínica Geral', description: 'Atendimento de rotina e prevenção para manter seu pet sempre saudável.', icon: '🩺' },
  { id: 2, title: 'Vacinação', description: 'Protocolos de vacinação completos para cães e gatos.', icon: '💉' },
  { id: 3, title: 'Odontologia', description: 'Limpeza de tártaro e cuidados para a saúde bucal.', icon: '🦷' },
  { id: 4, title: 'Cirurgias', description: 'Centro cirúrgico equipado com tecnologia de ponta e anestesia segura.', icon: '🏥' },
  { id: 5, title: 'Banho e Tosa', description: 'Estética animal com profissionais qualificados e produtos premium.', icon: '🛁' },
  { id: 6, title: 'Exames Laboratoriais', description: 'Resultados rápidos e precisos para diagnósticos eficientes.', icon: '🔬' }
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="services-container">
        <div className="section-header">
          <h2 className="section-title">Nossos Serviços</h2>
          <p className="section-subtitle">Tudo o que seu pet precisa em um só lugar, com amor e dedicação.</p>
        </div>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
