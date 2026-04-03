import React, { useContext } from "react";
import { myContext } from "./App";
import "./cart.css";

const Cart = () => {

  const appState = useContext(myContext);

  return (

    <div className="cart-container">

      <h2 className="cart-title">Your Cart 🛒</h2>

      {appState.cart.map((e)=>(
        
        <div className="cart-item" key={e.id}>

          <div className="cart-info">
            <h4>{e.title}</h4>
            <p>₹ {e.price}</p>
          </div>

          <button
          onClick={()=>
            appState.dispatch({
              type:"remove",
              payload:e.id
            })
          }
          >
            Remove
          </button>

        </div>

      ))}

    </div>
  );
};

export default Cart;