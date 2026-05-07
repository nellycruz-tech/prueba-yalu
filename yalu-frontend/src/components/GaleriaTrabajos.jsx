import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { trabajosApi } from "../api/trabajosApi";

export default function GaleriaTrabajos() {
  const [trabajos, setTrabajos] = useState([]);
  const [filtro, setFiltro] = useState("todos");
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarTrabajos();
  }, []);

  const cargarTrabajos = async () => {
    try {
      const data = await trabajosApi.getAllTrabajos();
      setTrabajos(data);
    } catch (error) {
      console.error("Error cargando trabajos:", error);
    }
  };

  const trabajosFiltrados = trabajos.filter(t => {
    const matchFiltro = filtro === "todos" || t.categoria === filtro;
    const matchBusqueda = t.titulo.toLowerCase().includes(busqueda.toLowerCase()) ||
                         t.descripcion.toLowerCase().includes(busqueda.toLowerCase());
    return matchFiltro && matchBusqueda;
  });

  const categorias = ["todos", "gigantografias", "maquetas", "manualidades", "diseno"];

  return (
    <section className="ygt" id="galeria-trabajos">
      <div className="yi-sec">
        <p className="yi-lbl">TRABAJOS REALIZADOS</p>
        <h2 className="yi-h2">Nuestra <em>galería</em></h2>
        <p className="yi-sub">Proyectos reales entregados a nuestros clientes</p>
      </div>

      <div className="ygt__filtros">
        <div className="ygt__search">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Buscar trabajos... ej: maqueta, gigantografía"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <div className="ygt__cats">
          {categorias.map(cat => (
            <button
              key={cat}
              className={`ygt__cat ${filtro === cat ? "ygt__cat--active" : ""}`}
              onClick={() => setFiltro(cat)}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="ygt__grid">
        {trabajosFiltrados.map((trabajo, i) => (
          <motion.div
            key={trabajo.id}
            className="ygt__card"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <div className="ygt__img">
              {trabajo.fotos?.[0]?.imagen_url ? (
                <img src={trabajo.fotos[0].imagen_url} alt={trabajo.titulo} />
              ) : (
                <div className="ygt__placeholder">
                  <i className="bi bi-image"></i>
                </div>
              )}
            </div>
            <div className="ygt__info">
              <h3>{trabajo.titulo}</h3>
              <p>{trabajo.descripcion}</p>
              {trabajo.precio_estimado && (
                <span className="ygt__price">Desde S/ {trabajo.precio_estimado}</span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {trabajosFiltrados.length === 0 && (
        <div className="ygt__empty">
          <i className="bi bi-inbox"></i>
          <p>No hay trabajos que mostrar</p>
        </div>
      )}
    </section>
  );
}