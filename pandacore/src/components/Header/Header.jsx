import { NavLink } from "react-router";

function Header() {
	return (
		<header>
			<div className="header__brand">
				<NavLink to="/" end>
					<h1>LOGO</h1>
				</NavLink>
			</div>

			<div>
				<form className="header__search">
					<input type="search" placeholder="Digite um produto" />
					<button type="submit">Pesquisar</button>
				</form>
			</div>

			<div className="header__actions">
				<nav>
					<NavLink to="/" end>
						Home
					</NavLink>
					<NavLink to="/products" end>
						Produtos
					</NavLink>
				</nav>

				<NavLink to="/carrinho" end>
					Carrinho
				</NavLink>
			</div>
		</header>
	);
}

export default Header;
