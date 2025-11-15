import './footer.css'

function Footer() {
	return (
		<footer className="footer">
			<div className="footer__inner">
				<div className="footer__brand">
					<span>HP Arquitectos</span>
				</div>
				<div className="footer__contact">
					<a href="mailto:info@hparquitectos.com">info@hparquitectos.com</a>
					<span>+51 9XX XXX XXX</span>
					<span>Lima, Perú</span>
				</div>
				<div className="footer__social">
					<a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M17 2H7C4.24 2 2 4.24 2 7V17C2 19.76 4.24 22 7 22H17C19.76 22 22 19.76 22 17V7C22 4.24 19.76 2 17 2ZM17 7H15C14.45 7 14 7.45 14 8V10H17V13H14V22H11V13H8V10H11V8C11 6.34 12.34 5 14 5H17V7Z" fill="currentColor"/></svg>
					</a>
					<a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M7 2C4.24 2 2 4.24 2 7V17C2 19.76 4.24 22 7 22H17C19.76 22 22 19.76 22 17V7C22 4.24 19.76 2 17 2H7ZM12 7C14.76 7 17 9.24 17 12C17 14.76 14.76 17 12 17C9.24 17 7 14.76 7 12C7 9.24 9.24 7 12 7ZM19 7.5C19.83 7.5 20.5 8.17 20.5 9C20.5 9.83 19.83 10.5 19 10.5C18.17 10.5 17.5 9.83 17.5 9C17.5 8.17 18.17 7.5 19 7.5Z" fill="currentColor"/></svg>
					</a>
					<a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
						<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.5 17V10.5H6V17H8.5ZM7.25 9.25A1.25 1.25 0 1 0 7.25 6.75A1.25 1.25 0 0 0 7.25 9.25ZM18 17V13.25C18 11.45 16.55 10 14.75 10C13.45 10 12.5 10.95 12.5 12.25V17H15V13.25C15 12.84 15.34 12.5 15.75 12.5C16.16 12.5 16.5 12.84 16.5 13.25V17H18Z" fill="currentColor"/></svg>
					</a>
				</div>
				<div className="footer__copy">
					&copy; {new Date().getFullYear()} HP Arquitectos. Todos los derechos reservados.
				</div>
			</div>
		</footer>
	)
}

export default Footer
