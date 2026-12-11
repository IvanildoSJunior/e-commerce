import { Link } from "react-router";
import "./FeaturedProducts.css";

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
		<section className="featured-products">
			<Link to={`/products/${product.id}`} className="featured-products__link">
				<article className="featured-products__item">
					<div className="featured-products__info">
						<p className="featured-products__brand">{product.brand}</p>
						<h2 className="featured-products__name">{product.name}</h2>
						<p className="featured-products__description">
							{product.description}
						</p>
						<p className="featured-products__discount">
							<s>{formatter.format(product.originalPrice)}</s>{" "}
							<span>{product.discountPercentage}% OFF</span>
						</p>
						<p className="featured-products__price">
							{formatter.format(product.price)}
						</p>
					</div>
					<div className="featured-products__image-wrapper">
						<img
							src={product.image}
							alt={product.name}
							className="featured-products__image"
						/>
					</div>
				</article>
			</Link>
		</section>
	);
}

export default FeaturedProducts;
