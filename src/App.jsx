import React, { useReducer, createContext } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Nav from "./Nav";
import Home from "./Home";
import Product from "./Product";
import Cart from "./Cart";
import Error from "./Error";
import "./App.css"

export const myContext = createContext();

const router = createBrowserRouter([
{
  path: "/",
  element: <Nav />,
  errorElement: <Error />,
  children: [
    { index: true, element: <Home /> },
    { path: "product", element: <Product /> },
    { path: "cart", element: <Cart /> }
  ]
}
]);

function reducer(state, action) {

  switch (action.type) {

    case "all":
      return {
        ...state,
        allProduct: action.payload,
        loading: false
      };

    case "cart":
      return {
        ...state,
        cart: [...state.cart, action.payload]
      };

    case "remove":
      return {
        ...state,
        cart: state.cart.filter((x) => x.id !== action.payload)
      };

    default:
      return state;
  }
}

const App = () => {

  const [state, dispatch] = useReducer(reducer, {
    allProduct: [],
    cart: [],
    loading: true
  });

  return (
    <myContext.Provider value={{ ...state, dispatch }}>
      <RouterProvider router={router} />
    </myContext.Provider>
  );
};

export default App;