import React from "react";
import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import MainContainer from "./components/mainContainer";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Error from "./components/Error";
import RestaurantMenu from "./components/RestaurantMenu";

const root = ReactDOM.createRoot(document.getElementById('root'));
const AppLayout = () => {
  return (
    <div className="app-layout">
    <Header/>
    <Outlet/>
    </div>
  );
};
const routes = createBrowserRouter([
  {path: "/",
     element:<AppLayout/>, 
     children: [
      {path: "/", element:<MainContainer/>},
      {path: "/about", element:<About/>},
      {path: "/contact", element:<Contact/>},
      {path: "/restaurants/:resId", element:<RestaurantMenu/>}
     ],
     errorElement:<Error/>
  }
]);

root.render(<RouterProvider router={routes}/>);