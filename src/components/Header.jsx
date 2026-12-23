import { NavLink } from "react-router";
import "../styles/Header.css";

function Header() {
	return (
		<header className="header__container">
			<div className="header__content">
				<NavLink to="/" end className="header__logo">
					<h2>Tech Store</h2>
				</NavLink>
				<nav className="header__nav">
					<NavLink
						to="/"
						end
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Home
					</NavLink>
					<NavLink
						to="/products"
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Produtos
					</NavLink>
					<NavLink
						to="/cart"
						end
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Carrinho
					</NavLink>
				</nav>
			</div>
		</header>
	);
}

export default Header;
