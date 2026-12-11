function FeaturedProducts({ products }) {
	const formatter = new Intl.NumberFormat("pt-BR", {
		style: "currency",
		currency: "BRL",
	});

	if (products.length <= 0) {
		return <p>Carregando produtos...</p>;
	}

	const product = products[0];

	return (
		<section>
			<div className="product__info">
				<p>{product.brand}</p>
				<h2>{product.name}</h2>
				<p>{product.description}</p>
				<p>
					<s>{formatter.format(product.originalPrice)}</s>{" "}
					{product.discountPercentage}% OFF
				</p>
				<h2>{formatter.format(product.price)}</h2>
			</div>
			<img src={product.image} alt={product.name} />
		</section>
	);
}

export default FeaturedProducts;
