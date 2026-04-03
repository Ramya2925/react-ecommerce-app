import React, { useContext, useEffect } from "react";
import { myContext } from "./App";
import { useNavigate } from "react-router-dom";
import "./product.css"
const Product = () => {

  const appState = useContext(myContext);
  const navigate = useNavigate();

  useEffect(() => {

    async function fetchProducts() {

      const res = await fetch("https://dummyjson.com/products");
      const data = await res.json();

      appState.dispatch({
        type: "all",
        payload: data.products
      });
    }

    fetchProducts();

  }, []);

  if (appState.loading) {
    return <h2>Loading...</h2>;
  }

  return (

    <div className="home">

      {appState.allProduct.map((e) => {

        const isInCart = appState.cart.some((x) => x.id === e.id);

        return (

          <div key={e.id} className="product">

            <img src={e.thumbnail} width="150" />

            <h4>{e.title}</h4>

            <h3>₹ {e.price}</h3>

            {isInCart ? (

              <button onClick={() => navigate("/cart")}>
                View Cart
              </button>

            ) : (

              <button
                onClick={() =>
                  appState.dispatch({
                    type: "cart",
                    payload: e
                  })
                }
              >
                Add to Cart
              </button>

            )}

          </div>
        );
      })}
    </div>
  );
};

export default Product;