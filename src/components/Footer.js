// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-container">
          <div className="footer-col">
            <div className="logo">
              <div className="logo-icon">
                <i className="fas fa-fence"></i>
              </div>
              <div className="logo-text">
                <h3>Nico Postes e Alambrados</h3>
                <p>Soluções profissionais em cercamento</p>
              </div>
            </div>
            <p>Especialistas em instalação de postes e alambrados para residências, comércios e propriedades rurais.</p>
            <div className="social-links">
              <a href="https://www.facebook.com/people/Nico-Postes-e-Alambrados"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/nicogradiletelas"><i className="fab fa-instagram"></i></a>
              <a href="https://wa.me/5543999939831"><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          
          <FooterColumn 
            title="Links Rápidos" 
            links={["Início", "Contato", "Serviços", "Trabalhos Realizados"]} 
          />
          
          <FooterColumn 
            title="Serviços" 
            links={["Alambrados Residenciais", "Cercas para Fazendas", "Cercamento Industrial", "Postes de Concreto"]} 
          />
          
          <div className="footer-col">
            <h3>Contato</h3>
            <ul className="footer-links">
              <li><i className="fab fa-whatsapp"></i> (43) 99993-9831</li>
              <li><i className="fas fa-envelope"></i> contato@nicopostes.com.br</li>
              <li><i className="fas fa-map-marker-alt"></i> Londrina - PR</li>
              <li><i className="fas fa-clock"></i> Seg-Sex: 8:00 - 18:00</li>
            </ul>
          </div>
        </div>
        
        <div className="copyright">
          <p>&copy; {new Date().getFullYear()} Nico Postes e Alambrados. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

const FooterColumn = ({ title, links }) => (
  <div className="footer-col">
    <h3>{title}</h3>
    <ul className="footer-links">
      {links.map((link, index) => (
        <li key={index}><a href="#">{link}</a></li>
      ))}
    </ul>
  </div>
);

export default Footer;