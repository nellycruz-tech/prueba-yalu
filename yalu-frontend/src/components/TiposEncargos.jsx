import { motion } from "framer-motion";

const TIPOS = [
  { icon: "image-fill", title: "Gigantografías", desc: "Banners, lonas, impresiones grandes", color: "#667eea" },
  { icon: "layers-fill", title: "Maquetas", desc: "Escolares, arquitectónicas, personalizadas", color: "#764ba2" },
  { icon: "ticket-fill", title: "Papeletas y tickets", desc: "Eventos, rifas, sorteos", color: "#f093fb" },
  { icon: "scissors", title: "Manualidades", desc: "Trabajos escolares creativos", color: "#4facfe" },
  { icon: "palette-fill", title: "Dibujo y diseño", desc: "Ilustraciones, logotipos, arte", color: "#43e97b" },
  { icon: "stars", title: "Personalizaciones", desc: "A tu gusto y medida", color: "#fa709a" },
];

export default function TiposEncargos() {
  return (
    <section className="yte" id="tipos-trabajos">
      <div className="yi-sec">
        <p className="yi-lbl">¿QUÉ HACEMOS?</p>
        <h2 className="yi-h2">Tipos de <em>encargos</em></h2>
        <p className="yi-sub">Desde trabajos escolares hasta personalizaciones únicas</p>
      </div>

      <div className="yte__grid">
        {TIPOS.map((tipo, i) => (
          <motion.div
            key={i}
            className="yte__card"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.03 }}
            style={{ "--tc": tipo.color }}
          >
            <div className="yte__icon" style={{ background: `${tipo.color}22`, color: tipo.color }}>
              <i className={`bi bi-${tipo.icon}`}></i>
            </div>
            <h3 className="yte__title">{tipo.title}</h3>
            <p className="yte__desc">{tipo.desc}</p>
            <a href="#trabajos" className="yte__link" style={{ color: tipo.color }}>
              Ver ejemplos <i className="bi bi-arrow-right"></i>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}