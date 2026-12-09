import { Link } from "react-router";

function ProductCard({ product }) {
	const formatter = new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	});

	return (
		<Link to={`/products/${product.id}`}>
			<article>
				<img src={product.image} alt={product.name} />
				<h2>{product.name}</h2>
				<p>{product.brand}</p>
				<p>
					<s>{formatter.format(product.originalPrice)}</s>{" "}
					{product.discountPercentage}% OFF
				</p>

				<h2>{formatter.format(product.price)}</h2>
			</article>
		</Link>
	);
}

export default ProductCard;
