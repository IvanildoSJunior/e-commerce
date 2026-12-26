import { NavLink } from "react-router";

function Home() {
	return (
		<main>
			<section>
				<h1>Bem-Vindo à Tech Store</h1>

				<p>Encontre produtos de tecnologia para o seu dia a dia</p>

				<NavLink to="/products" end>
					[Ver Produtos]
				</NavLink>
			</section>

			<section>
				<h1>Produtos em destaque</h1>
			</section>
		</main>
	);
}

export default Home;
