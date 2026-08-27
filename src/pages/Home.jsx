import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      <section className="hero">

        <div>
          <h1>Welcome to ShopZone</h1>

          <p>
            Discover quality products at affordable prices.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>

      </section>

      <section className="features">

        <div>
          <h2>🚚 Fast Delivery</h2>
          <p>Quick and reliable delivery.</p>
        </div>

        <div>
          <h2>💳 Secure Payment</h2>
          <p>Safe and secure payment system.</p>
        </div>

        <div>
          <h2>⭐ Quality Products</h2>
          <p>Products selected for quality.</p>
        </div>

      </section>

    </div>
  );
}

export default Home;