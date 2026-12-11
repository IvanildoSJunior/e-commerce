function normalizeProduct(product) {
	const discountPercentage = product.discountPercentage;
	const originalPrice = product.price / (1 - discountPercentage / 100);

	return {
		id: product.id,
		name: product.title,
		image: product.images?.[0] ?? product.thumbnail,
		price: product.price,
		brand: product.brand,
		description: product.description,
		category: product.category,
		discountPercentage,
		originalPrice,
	};
}

export async function getProducts(signal, category) {
	const url = category
		? `https://dummyjson.com/products/category/${category}`
		: "https://dummyjson.com/products";

	const response = await fetch(url, { signal });

	if (!response.ok) {
		throw new Error("Erro ao buscar produtos!");
	}
	const data = await response.json();

	const products = data.products.map(normalizeProduct);

	return products;
}

export async function getProductById(signal, id) {
	const response = await fetch(`https://dummyjson.com/products/${id}`, {
		signal,
	});

	if (!response.ok) {
		throw new Error("Erro ao buscar produto!");
	}

	const data = await response.json();

	return normalizeProduct(data);
}
