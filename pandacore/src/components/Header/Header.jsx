import { NavLink } from "react-router";
import "./Header.css";
import { ShoppingCart } from "lucide-react";

function Header() {
	return (
		<header className="header">
			<div className="header__content">
				<div className="header__top">
					<div className="header__brand">
						<NavLink
							to="/"
							end
							className={({ isActive }) => (isActive ? "active" : "")}
						>
							<h1 className="header__logo">LUNIKO</h1>
						</NavLink>
					</div>
					<div className="header__actions">
						<NavLink
							className={({ isActive }) =>
								isActive ? "header__cart active" : "header__cart"
							}
							to="/carrinho"
							end
						>
							<ShoppingCart size={18} />
							<span>Carrinho</span>
						</NavLink>
					</div>
				</div>
				<form className="header__search">
					<input type="search" placeholder="Digite um produto..." />
					<button type="submit">Pesquisar</button>
				</form>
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
						end
						className={({ isActive }) => (isActive ? "active" : "")}
					>
						Produtos
					</NavLink>
				</nav>
			</div>
		</header>
	);
}

export default Header;
