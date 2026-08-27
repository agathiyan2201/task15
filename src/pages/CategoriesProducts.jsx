import { useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/productCard";

function CategoriesProducts() {
  const { category } = useParams();

  const { data, loading, error } = useFetch(
    "https://fakestoreapi.com/products"
  );

  const products = data.filter(
    (product) => product.category === category
  );

  if (loading) {
    return <h2 className="message">Loading...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div>

      <h2 className="category-title">
        {category}
      </h2>

      <div className="product-grid">

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))}

      </div>

    </div>
  );
}

export default CategoriesProducts;