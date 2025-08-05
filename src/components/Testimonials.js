// src/components/Testimonials.js
import React from 'react';

const Testimonials = () => {
  const testimonials = [
    { initial: "J", name: "João Alves", text: "Melhor lugar da região para comprar poste de croncreto e alambrados, oferecem a solução para cercas com bons preço e prazos melhores ainda!" },
    { initial: "B", name: "Bruna Ribeiro", text: "Boa tarde, tive um otimo atendimento, agradeço a toda a equipe Nico postes e alambrados" },
    { initial: "A", name: "Andre Ricardo", text: "Excelente qualidade e acabamento nos postes, instalação sensacional. agradecer em especial ao atendimento do Matheus, Bruno e do Lucas. Equipe sempre disposta!" },
    { initial: "G", name: "Gabriel Borges", text: "Excelência em atendimento, prazo de entrega e qualidade dos produtos. Sem contar a diversidade de produtos super resistentes. assim que preciso conto com a Nico!" }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-title">
          <h2>O Que Nossos Clientes Dizem</h2>
        </div>
        <div className="testimonials-container">
          {testimonials.map((testimonial, index) => (
            <div className="testimonial" key={index}>
              <div className="testimonial-content">
                <div className="testimonial-text">"{testimonial.text}"</div>
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonial.initial}</div>
                  <div>
                    <h4>{testimonial.name}</h4>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;