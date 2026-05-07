import React from 'react';
import { motion } from 'framer-motion';
import '../styles/HechoAMedida.css';

const HechoAMedida = () => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER || '51999999999';
  const whatsappMessage = 'Hola, quiero cotizar un trabajo personalizado';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <section className="hecho-medida-section">
      <div className="container">
        <motion.div
          className="hecho-medida-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="hecho-medida-content">
            <span className="hecho-medida-tag">TRABAJOS Y ENCARGOS PERSONALIZADOS</span>
            <h2 className="hecho-medida-title">
              Hecho a tu <span className="highlight">medida</span>
            </h2>
            <p className="hecho-medida-text">
              Gigantografías, maquetas, manualidades, papeletas y mucho más. 
              Cuéntanos tu idea y lo hacemos realidad.
            </p>
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <span className="whatsapp-icon">📱</span>
              Cotizar por WhatsApp
            </a>
          </div>
          <div className="hecho-medida-visual">
            <div className="visual-elementos">
              <div className="elemento elemento-1"></div>
              <div className="elemento elemento-2">✂️</div>
              <div className="elemento elemento-3">📐</div>
              <div className="elemento elemento-4">✨</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HechoAMedida;