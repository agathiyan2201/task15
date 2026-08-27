import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductCard({ product }) {
  const { dispatch } = useCart();

  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p className="price">
        ${product.price}
      </p>

      <div className="card-buttons">
        <Link
          className="view-btn"
          to={`/products/${product.id}`}
        >
          View
        </Link>

        <button
          onClick={() =>
            dispatch({
              type: "ADD",
              product: product,
            })
          }
        >
          Add Cart
        </button>
      </div>

    </div>
  );
}

export default ProductCard;