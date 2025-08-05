// src/components/CTA.js
import React from 'react';

const CTA = () => {
  return (
    <section className="cta">
      <div className="container">
        <h2>Pronto para Proteger sua Propriedade?</h2>
        <p>Entre em contato agora mesmo pelo WhatsApp e solicite um orçamento sem compromisso. Nossa equipe está pronta para atender você!</p>
        <a href="https://wa.me/5543999939831" className="btn-whatsapp">
          <i className="fab fa-whatsapp"></i> Fale Conosco Agora
        </a>
      </div>
    </section>
  );
};

export default CTA;