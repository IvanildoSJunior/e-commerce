const categories = ["laptops", "mobile-accessories", "smartphones", "tablets"];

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
	let response;
	let data;

	if (category) {
		response = await fetch(
			`https://dummyjson.com/products/category/${category}`,
			{ signal },
		);

		if (!response.ok) {
			throw new Error("Erro ao buscar produtos!");
		}

		data = (await response.json()).products;
	} else {
		const requests = categories.map((category) => {
			return fetch(`https://dummyjson.com/products/category/${category}`, {
				signal,
			});
		});

		response = await Promise.all(requests);

		if (response.some((response) => !response.ok)) {
			throw new Error("Erro ao buscar produtos!");
		}

		const dataArray = await Promise.all(
			response.map((response) => {
				return response.json();
			}),
		);

		data = dataArray.flatMap((group) => {
			return group.products;
		});
	}

	const products = data.map(normalizeProduct);

	return products;
}
