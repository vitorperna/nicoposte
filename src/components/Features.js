// src/components/Features.js
import React from 'react';

const Features = () => {
  const features = [
    { icon: "fas fa-shield-alt", title: "Segurança Garantida", text: "Proteção eficaz para sua propriedade com materiais de alta resistência." },
    { icon: "fas fa-award", title: "Qualidade Superior", text: "Utilizamos os melhores materiais do mercado para maior durabilidade." },
    { icon: "fas fa-tools", title: "Instalação Profissional", text: "Equipe especializada com anos de experiência em cercamentos." },
    { icon: "fas fa-dollar-sign", title: "Preço Justo", text: "Melhor custo-benefício com orçamento sem compromisso." }
  ];

  return (
    <section className="features">
      <div className="container">
        <div className="section-title">
          <h2>Por que Escolher Nossos Serviços</h2>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div className="feature-card" key={index}>
              <div className="feature-icon">
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;