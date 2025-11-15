
import './portada.css'
import Navbar from './navbar/navbar.jsx'
import Hero from '../assets/hero-architect.svg'

function Portada() {
  const proyecto = {
    title: 'HP Arquitectos',
    subtitle: 'Proyecto Residencial — Diseño y Dirección de Obra',
    cliente: 'Familia Pérez',
    fecha: 'Noviembre 2025',
    ubicacion: 'Lima, Perú',
  }

  return (
    <>
      <Navbar />
      <header className="portada">
        <div className="portada__inner">
          <div className="portada__left">
            <h1 className="portada__title">{proyecto.title}</h1>
            <p className="portada__subtitle">{proyecto.subtitle}</p>

            <ul className="portada__meta" aria-label="Metadatos del proyecto">
              <li><strong>Cliente:</strong> {proyecto.cliente}</li>
              <li><strong>Ubicación:</strong> {proyecto.ubicacion}</li>
              <li><strong>Fecha:</strong> {proyecto.fecha}</li>
            </ul>

            <div className="portada__actions">
              <a className="btn" href="#">Descargar (PDF)</a>
              <a className="btn ghost" href="#contact">Contacto</a>
            </div>
          </div>

          <div className="portada__right" aria-hidden="true">
            <img src={Hero} alt="Ilustración arquitectónica" className="portada__hero" />
          </div>
        </div>

  
      </header>
    </>
  )
}

export default Portada
