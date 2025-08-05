// src/components/Contact.js
import React from 'react';

const Contact = () => {
  return (
    <section id="contato" className="contact">
      <div className="container">
        <div className="section-title">
          <h2>Entre em Contato</h2>
        </div>
        <div className="contact-container">
          <div className="contact-info">
            <h3>Estamos prontos para atender você!</h3>
            <p>Entre em contato conosco pelo WhatsApp para solicitar um orçamento ou tirar dúvidas sobre nossos serviços.</p>
            
            <div className="contact-methods">
              <ContactItem icon="fab fa-whatsapp" title="WhatsApp" info="(43) 99993-9831" />
              <ContactItem icon="fas fa-envelope" title="Email" info="contato@nicopostes.com.br" />
              <ContactItem icon="fas fa-map-marker-alt" title="Localização" info="Londrina - PR e Região" />
            </div>
          </div>
          
          <div className="contact-form">
            <h3>Solicite um Orçamento</h3>
            <form id="leadForm">
              <div className="form-group">
                <label htmlFor="nome">Nome</label>
                <input type="text" id="nome" className="form-control" placeholder="Seu nome completo" required />
              </div>
              <div className="form-group">
                <label htmlFor="telefone">Telefone</label>
                <input type="tel" id="telefone" className="form-control" placeholder="(xx) xxxx-xxxx" required />
              </div>
              <div className="form-group">
                <label htmlFor="mensagem">Mensagem</label>
                <textarea id="mensagem" className="form-control" placeholder="Descreva o tipo de serviço que precisa"></textarea>
              </div>
              <button type="submit" className="btn-submit">Enviar pelo WhatsApp</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactItem = ({ icon, title, info }) => (
  <div className="contact-item">
    <div className="contact-icon">
      <i className={icon}></i>
    </div>
    <div>
      <h4>{title}</h4>
      <p>{info}</p>
    </div>
  </div>
);

export default Contact;