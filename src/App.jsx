import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/productDetails";
import Categories from "./pages/Categories";
import CategoriesProducts from "./pages/CategoriesProducts";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Profile from "./pages/profile";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/products"
            element={<Products />}
          />

          <Route
            path="/products/:id"
            element={<ProductDetails />}
          />

          {/* Nested Routing */}
          <Route
            path="/categories"
            element={<Categories />}
          >
            <Route
              path=":category"
              element={<CategoriesProducts />}
            />
          </Route>

          <Route
            path="/cart"
            element={<Cart />}
          />

          <Route
            path="/about"
            element={<About />}
          />

          <Route
            path="/contact"
            element={<Contact />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="*"
            element={
              <div className="message">
                <h1>404</h1>
                <p>Page Not Found</p>
              </div>
            }
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;