// src/components/Gallery.js
import React from 'react';

const Gallery = () => {
  const galleryItems = [
    { img: "gradil.jpeg", caption: "Gradil revestido em PVC" },
    { img: "portaogalvanizado.jpeg", caption: "Portão galvanizado" },
    { img: "postecommureta.jpeg", caption: "Poste curvado com mureta" },
    { img: "postecurvado.jpeg", caption: "Poste curvado sem mureta" },
    { img: "cercadodeusina.jpeg", caption: "Cercamento Usina solar" },
    { img: "posteretosemmureta.jpeg", caption: "Poste reto" }
  ];

  return (
    <section className="gallery">
      <div className="container">
        <div className="section-title">
          <h2>Nossos Trabalhos</h2>
        </div>
        <div className="gallery-grid">
          {galleryItems.map((item, index) => (
            <div className="gallery-item" key={index}>
              <img src={`/img/${item.img}`} alt={item.caption} />
              <div className="caption">{item.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;