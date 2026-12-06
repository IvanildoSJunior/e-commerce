import { useParams } from "react-router";

function ProductDetails() {
	const { id } = useParams();

	//const product = products.find((product) => product.id === Number(id));

	return (<h1>Produto: {id} </h1>);
}

export default ProductDetails;
