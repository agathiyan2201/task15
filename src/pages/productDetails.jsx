import { useParams, Link } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();

  const { data, loading, error } = useFetch(
    `https://fakestoreapi.com/products/${id}`
  );

  const { dispatch } = useCart();

  if (loading) {
    return <h2 className="message">Loading...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div className="details">

      <img
        src={data.image}
        alt={data.title}
      />

      <div className="details-content">

        <h1>{data.title}</h1>

        <p className="price">
          ${data.price}
        </p>

        <p>{data.description}</p>

        <p>
          Category: <b>{data.category}</b>
        </p>

        <p>
          ⭐ {data.rating?.rate}
        </p>

        <button
          onClick={() =>
            dispatch({
              type: "ADD",
              product: data,
            })
          }
        >
          Add to Cart
        </button>

        <Link
          className="back-btn"
          to="/products"
        >
          Back to Products
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;