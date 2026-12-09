import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProductById } from "../../services/productService";

function ProductDetails() {
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { id } = useParams();
	const formatter = new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	});

	useEffect(() => {
		const controller = new AbortController();

		async function fetchProduct() {
			setLoading(true);
			setError(null);

			try {
				const product = await getProductById(controller.signal, id);
				setProduct(product);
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
		fetchProduct();

		return function cleanup() {
			controller.abort();
		};
	}, [id]);

	if (loading) {
		return <p>Carregando produto...</p>;
	}

	if (error) {
		return <p>{error}</p>;
	}
	if (!product) {
		return <p>Produto não encontrado.</p>;
	}

	return (
		<div>
			<img src={product.image} alt={product.name} />
			<h2>{product.name}</h2>
			<p>{product.brand}</p>
			<p>{product.description}</p>
			<h3>
				<s>{formatter.format(product.originalPrice)}</s>{" "}
				{product.discountPercentage}% OFF
			</h3>
			<h2>{formatter.format(product.price)}</h2>
		</div>
	);
}

export default ProductDetails;
