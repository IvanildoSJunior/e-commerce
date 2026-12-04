import { NavLink } from "react-router";

function Header() {
	return (
		<header>
			<nav>
				<NavLink to="/" end>
					Home
				</NavLink>
				<NavLink to="/products" end>
					Produtos
				</NavLink>
			</nav>
		</header>
	);
}

export default Header;
