import ProductCard from "../components/ProductCard";

function Products({ products }) {
	return products.map((product) => (
		<ProductCard key={product.id} product={product} />
	));
}

export default Products;
