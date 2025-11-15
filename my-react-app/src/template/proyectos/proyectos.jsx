import { useState, useRef, useEffect } from 'react'
import './proyectos.css'
import img1 from '../proyectos/project-1.svg'
import img2 from '../proyectos/project-2.svg'
import img3 from '../proyectos/project-3.svg'
import img4 from '../proyectos/project-4.svg'
import img5 from '../proyectos/project-5.svg'

function ProyectosCarousel(){
	const proyectos = [
		{id:1,title:'Vivienda Unifamiliar', location:'Lima', year:2024, img:img1, short:'Vivienda sostenible con patios interiores y ventilación cruzada.', details:'Proyecto integral que incluye diseño arquitectónico, gestión de obra y paisajismo. Materiales locales y criterios bioclimáticos.'},
		{id:2,title:'Residencia de Campo', location:'Cañete', year:2023, img:img2, short:'Residencia con integración al paisaje y terraza panorámica.', details:'Estructura en madera laminada y fachadas ventiladas. Enfoque en vistas y uso de terrazas para actividades familiares.'},
		{id:3,title:'Casa del Lago', location:'Junín', year:2022, img:img3, short:'Casa junto a espejo de agua, con grandes ventanales y cubiertas ajardinadas.', details:'Diseño pasivo, tratamiento de aguas y diseño paisajista que protege la orilla del lago.'},
		{id:4,title:'Patio Urbano', location:'Miraflores', year:2025, img:img4, short:'Rehabilitación de vivienda con patios y extensión habitable.', details:'Intervención de patrimonio con mejoras en accesibilidad y eficiencia energética.'},
		{id:5,title:'Modern Loft', location:'San Isidro', year:2021, img:img5, short:'Loft contemporáneo, doble altura y detalles en hormigón visto.', details:'Proyecto de interiores y dirección técnica para un loft con diseño industrial y acabados premium.'},
	]

		const [index,setIndex] = useState(0)
		const [modal, setModal] = useState(null)
		const containerRef = useRef(null)
		const cardsRef = useRef([])

		function prev(){
			const nextIndex = (index - 1 + proyectos.length) % proyectos.length
			cardsRef.current[nextIndex]?.scrollIntoView({behavior:'smooth', inline:'center', block:'nearest'})
			setIndex(nextIndex)
		}
		function next(){
			const nextIndex = (index + 1) % proyectos.length
			cardsRef.current[nextIndex]?.scrollIntoView({behavior:'smooth', inline:'center', block:'nearest'})
			setIndex(nextIndex)
		}

		useEffect(()=>{
			const el = containerRef.current
			if(!el) return
			let ticking = false
			function onScroll(){
				if(ticking) return
				ticking = true
				requestAnimationFrame(()=>{
					// determine nearest card to center
					const rect = el.getBoundingClientRect()
					const center = rect.left + rect.width / 2
					let nearest = 0
					let minDist = Infinity
					cardsRef.current.forEach((c, i)=>{
						if(!c) return
						const r = c.getBoundingClientRect()
						const cCenter = r.left + r.width / 2
						const dist = Math.abs(center - cCenter)
						if(dist < minDist){ minDist = dist; nearest = i }
					})
					setIndex(nearest)
					ticking = false
				})
			}
			el.addEventListener('scroll', onScroll, {passive:true})
			return ()=> el.removeEventListener('scroll', onScroll)
		},[])

	return (
		<section className="carousel" aria-label="Carrusel de proyectos">
			<div className="carousel__wrap">
						<div className="carousel__viewport">
							<div className="carousel__cards" ref={containerRef}>
								{proyectos.map((p, i) => (
									<article
										key={p.id}
										className="card"
										ref={el=>cardsRef.current[i]=el}
										role="group"
										aria-roledescription="slide"
										aria-label={`${p.title} ${p.location}`}
									>
										<div className="project__thumb"><img src={p.img} alt={p.title} /></div>
										<div className="project__info">
											<h3 className="project__title">{p.title}</h3>
											<div className="project__meta">{p.location} · {p.year}</div>
											<p className="project__desc">{p.short}</p>
											<button className="btn--small" onClick={()=>setModal(p)}>Más detalles</button>
										</div>
									</article>
								))}
							</div>
						</div>

				<div className="carousel__controls" aria-hidden="false">
					<button className="ctrl" onClick={prev} aria-label="Anterior">◀</button>
					<button className="ctrl" onClick={next} aria-label="Siguiente">▶</button>
				</div>
			</div>

			<div className="indicators" role="tablist" aria-label="Proyectos">
				{proyectos.map((p,i)=>(
					<div key={p.id} className={`indicator ${i===index? 'is-active':''}`} onClick={()=>setIndex(i)} role="tab" aria-selected={i===index}></div>
				))}
			</div>

			{modal && (
				<div className="modal-backdrop" role="dialog" aria-modal="true">
					<div className="modal">
						<div className="modal__header">
							<h4 className="modal__title">{modal.title} — {modal.location} · {modal.year}</h4>
							<button className="modal__close" onClick={()=>setModal(null)} aria-label="Cerrar">✕</button>
						</div>
						<div className="modal__body">
							<img src={modal.img} alt="" style={{width:'100%',borderRadius:8,marginBottom:12}} />
							<p>{modal.details}</p>
						</div>
					</div>
				</div>
			)}
		</section>
	)
}

export default ProyectosCarousel

