import { useEffect, useState } from "react";
import FeaturedProducts from "../../components/FeaturedProducts/FeaturedProducts";
import { getProducts } from "../../services/productService";

function Home() {
	const [products, setProducts] = useState([]);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchProducts() {
			try {
				const products = await getProducts(controller.signal);
				setProducts(products);
			} catch (error) {
				if (error.name !== "AbortError") {
					setError(error.message);
				}
			}
		}
		fetchProducts();
		return function cleanup() {
			controller.abort();
		};
	}, []);

	return (
		<main>
			<FeaturedProducts products={products} />
		</main>
	);
}

export default Home;
