import { useEffect, useState } from "react";
import ProductCard from "../../components/ProductCard/ProductCard.jsx";
import { getProducts } from "../../services/productService.js";
import { useParams } from "react-router";

function Products() {
	const [products, setProducts] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { category } = useParams();

	useEffect(() => {
		const controller = new AbortController();

		async function fetchProducts() {
			setLoading(true);
			setError(null);
			try {
				const products = await getProducts(controller.signal, category);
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
	}, [category]);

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
