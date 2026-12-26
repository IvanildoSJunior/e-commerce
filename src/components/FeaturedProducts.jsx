import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

function FeaturedProducts() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();

		async function fetchProducts() {
			setLoading(true);
			setError(null);

			try {
				const products = await getProducts(controller.signal);
				setProducts(products);
			} catch (error) {
				if (error.name !== "AbortError") {
					setError(error.message);
				}
			} finally {
				if (!controller.signal.aborted) {
					setLoading(false);
				}
			}
		}

		fetchProducts();

		return function cleanup() {
			controller.abort();
		};
	}, []);

	if (loading) {
		return <p>Carregando produtos...</p>;
	}

	if (error) {
		return <p>{error}</p>;
	}

	if (products.length === 0) {
		return <p>Nenhum produto encontrado.</p>;
	}

	const selectedProducts = products.slice(0, 5);

	return <h2>Produtos em destaque</h2>;
}

export default FeaturedProducts;
