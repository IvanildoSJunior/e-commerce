function ProductCard({product}) {
	return (
		<article>
			<img src={product.thumbnail} alt={product.title} />
			<h2>{product.title}</h2>
			<p>Preço: {product.price}$</p>
		</article>
	);
}

export default ProductCard;
