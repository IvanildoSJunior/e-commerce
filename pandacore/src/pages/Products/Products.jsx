import { useEffect, useState } from "react";

function Products() {
	const [products, setProducts] = useState([]);

	useEffect(() => {
		async function fetchProducts() {
			const response = await fetch(
				"https://dummyjson.com/products/category/laptops",
			);
			const data = await response.json();
			setProducts(data.products);
		}
		fetchProducts();
	}, []);

	return (
		<div>
			{products.map((product) => {
				return (
					<article key={product.id}>
						<img src={product.thumbnail} alt={product.title} /> {product.title}{" "}
						| Preço: {product.price}
					</article>
				);
			})}
		</div>
	);
}

export default Products;
