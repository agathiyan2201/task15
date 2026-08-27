import { NavLink, Outlet } from "react-router-dom";

function Categories() {
  return (
    <div className="page">

      <h1>Categories</h1>

      <div className="category-menu">

        <NavLink to="electronics">
          Electronics
        </NavLink>

        <NavLink to="jewelery">
          Jewelery
        </NavLink>

        <NavLink to="men's clothing">
          Men's Clothing
        </NavLink>

        <NavLink to="women's clothing">
          Women's Clothing
        </NavLink>

      </div>

      <Outlet />

    </div>
  );
}

export default Categories;