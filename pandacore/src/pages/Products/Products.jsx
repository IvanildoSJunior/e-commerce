import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";
import { getProducts } from "../../services/productService.js";

function Products() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);

	useEffect(() => {
		const controller = new AbortController();
		async function fetchProducts() {
			try {
				const response = await fetch(
					"https://dummyjson.com/products/category/laptops",
					{
						signal: controller.signal,
					},
				);

				if (!response.ok) {
					throw new Error("Erro ao buscar produtos!");
				}
				const data = await response.json();
				setProducts(data.products);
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

	return (
		<div>
			{products.map((product) => {
				return <ProductCard key={product.id} product={product} />;
			})}
		</div>
	);
}

export default Products;
