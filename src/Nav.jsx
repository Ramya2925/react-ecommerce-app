import React, { useContext } from "react";
import { Link, Outlet } from "react-router-dom";
import { myContext } from "./App";
import "./nav.css";

const Nav = () => {

  const appState = useContext(myContext);

  return (

    <div>

      <nav>

        <h2 className="logo">MyStore</h2>

        <div className="links">

          <Link to="/">Home</Link>
          <Link to="/product">Products</Link>

          <Link to="/cart">
            Cart 🛒 ({appState.cart.length})
          </Link>

        </div>

      </nav>

      <Outlet/>

    </div>
  );
};

export default Nav;