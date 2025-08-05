// src/components/Header.js
import React from 'react';

const Header = () => {
  return (
    <header>
      <div className="container header-container">
        <div className="logo">
          <div className="logo-icon">
            <i className="fas fa-fence"></i>
          </div>
          <div className="logo-text">
            <h1>Nico <span>Postes e Alambrados</span></h1>
            <p>Proteção, durabilidade e qualidade para seu projeto</p>
          </div>
        </div>
        <a href="https://wa.me/5543999939831" className="btn-whatsapp">
          <i className="fab fa-whatsapp"></i> Fale Conosco
        </a>
      </div>
    </header>
  );
};

export default Header;