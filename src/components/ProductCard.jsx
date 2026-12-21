import '../styles/ProductCard.css'

function ProductCard({ product }) {
	return (
		<article>
			<h2>{product.name}</h2>
			<p>{product.price}</p>
			<img src={product.image} alt={product.name} />
		</article>
	);
}

export default ProductCard;
