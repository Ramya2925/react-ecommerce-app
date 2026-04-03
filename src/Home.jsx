import React from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";

const Home = () => {

  const navigate = useNavigate();

  return (

    <div className="home-container">

      <div className="hero">

        <h1>Welcome to My Store 🛍</h1>

        <p>
          Discover the latest products with amazing discounts.
          Shop the best deals today!
        </p>

        <button onClick={() => navigate("/product")}>
          Shop Now
        </button>

      </div>

      <div className="offers">

        <div className="offer-card">
          <h2>🔥 Mega Sale</h2>
          <p>Up to 50% OFF on Electronics</p>
        </div>

        <div className="offer-card">
          <h2>🚚 Free Delivery</h2>
          <p>On orders above ₹999</p>
        </div>

        <div className="offer-card">
          <h2>💳 Easy Payment</h2>
          <p>Multiple payment options available</p>
        </div>

      </div>

    </div>
  );
};

export default Home;