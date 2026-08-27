import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/productCard";

function Products() {
  const { data, loading, error } = useFetch(
    "https://fakestoreapi.com/products"
  );

  const [searchParams, setSearchParams] = useSearchParams();

  const initialSearch = searchParams.get("search") || "";

  const [search, setSearch] = useState(initialSearch);

  function handleSearch(e) {
    const value = e.target.value;

    setSearch(value);

    if (value) {
      setSearchParams({ search: value });
    } else {
      setSearchParams({});
    }
  }

  const filteredProducts = data.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <h2 className="message">Loading products...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <div className="page">

      <h1>All Products</h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={handleSearch}
        />

      </div>

      {filteredProducts.length === 0 ? (
        <h2 className="message">
          No products found
        </h2>
      ) : (
        <div className="product-grid">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>
      )}

    </div>
  );
}

export default Products;