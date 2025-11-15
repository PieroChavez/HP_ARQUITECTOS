import './navbar.css'
import { useState } from 'react'

function Navbar() {
	const [open, setOpen] = useState(false)

	return (
		<nav className="navbar">
			<div className="navbar__inner">
				<div className="navbar__brand">
					<span className="navbar__logo">HP</span>
					<span className="navbar__title">Arquitectos</span>
				</div>
				<button
					className={`navbar__burger${open ? ' is-active' : ''}`}
					aria-label="Abrir menú"
					aria-expanded={open}
					onClick={() => setOpen(o => !o)}
				>
					<span className="navbar__burger-bar"></span>
					<span className="navbar__burger-bar"></span>
					<span className="navbar__burger-bar"></span>
				</button>
				<ul className={`navbar__links${open ? ' is-open' : ''}`}>
					<li><a href="#" className="navbar__link" onClick={()=>setOpen(false)}>Inicio</a></li>
					<li><a href="#" className="navbar__link" onClick={()=>setOpen(false)}>Proyectos</a></li>
					<li><a href="#contact" className="navbar__link" onClick={()=>setOpen(false)}>Contacto</a></li>
				</ul>
			</div>
		</nav>
	)
}

export default Navbar
