import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProductById } from "../../services/productService";

function ProductDetails() {
	const [product, setProduct] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const { id } = useParams();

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

	return <h1>Produto: {id} </h1>;
}

export default ProductDetails;
