// src/components/Hero.js
import React from 'react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h2>Postes e Alambrados de Qualidade para Sua Propriedade</h2>
          <p>Proteja seu terreno com os melhores materiais e mão de obra especializada. Soluções completas em cercamentos: residencial, comercial e rural.</p>
          <a href="#contato" className="btn-whatsapp">
            <i className="fab fa-whatsapp"></i> Solicitar Orçamento
          </a>
        </div>
        <div className="hero-image">
          <img src="/img/fabrica.jpeg" alt="Fábrica de postes e alambrados" />
        </div>
      </div>
    </section>
  );
};

export default Hero;