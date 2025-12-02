import { useState } from "react";
import { Link } from "react-router-dom";
import "../navbar.css";

export const Navbar = () => {
	const [menuOpen, setMenuOpen] = useState(false);
	const [theme, setTheme] = useState("light");

	const toggleTheme = () => {
		const newTheme = theme === "light" ? "dark" : "light";
		setTheme(newTheme);

		if (newTheme === "dark") {
			document.body.classList.add("dark-mode");
		} else {
			document.body.classList.remove("dark-mode");
		}
	};

	return (
		<nav className="navbar">
			<div className="nav-container">

				{/* LOGO */}
				<div className="logo">
					<img src="/logo.png" alt="Logo" />
				</div>

				{/* MENÚ DESKTOP */}
				<ul className="nav-links">
					<li><Link to="/shop">SHOP <span className="arrow">▼</span></Link></li>
					<li><Link to="/drops">DROPS</Link></li>
					<li><Link to="/new">NEW</Link></li>
					<li><Link to="/sale" className="sale">SALE</Link></li>
				</ul>

				{/* ICONOS + BOTÓN */}
				<div className="nav-icons">

					{/* Íconos */}
					<Link to="/search"><img src="/icons/search.svg" alt="Buscar" /></Link>
					<Link to="/wishlist"><img src="/icons/heart.svg" alt="Favoritos" /></Link>
					<Link to="/cart"><img src="/icons/cart.svg" alt="Carrito" /></Link>

					{/* BOTÓN MODO OSCURO */}
					<div className="theme-toggle" onClick={toggleTheme}>
						<div className={`switch ${theme === "dark" ? "active" : ""}`}>
							<span className="sun">☀️</span>
							<span className="moon">🌙</span>
						</div>
					</div>
				</div>

				{/* HAMBURGUESA */}
				<div
					className={`hamburger ${menuOpen ? "active" : ""}`}
					onClick={() => setMenuOpen(!menuOpen)}
				>
					<span></span>
					<span></span>
					<span></span>
				</div>
			</div>

			{/* MENÚ MÓVIL */}
			<div className={`mobile-menu ${menuOpen ? "active" : ""}`}>
				<Link to="/shop" onClick={() => setMenuOpen(false)}>SHOP</Link>
				<Link to="/drops" onClick={() => setMenuOpen(false)}>DROPS</Link>
				<Link to="/new" onClick={() => setMenuOpen(false)}>NEW</Link>
				<Link to="/sale" className="sale" onClick={() => setMenuOpen(false)}>SALE</Link>

				{/* Botón también en móvil */}
				<div className="theme-toggle mobile" onClick={toggleTheme}>
					<div className={`switch ${theme === "dark" ? "active" : ""}`}>
						<span className="sun">☀️</span>
						<span className="moon">🌙</span>
					</div>
				</div>
			</div>
		</nav>
	);
};
