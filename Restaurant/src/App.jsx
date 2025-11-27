import React, { lazy, Suspense, useContext, useEffect, useState } from "react";
import Header from "./Components/Header";
import Body from "./Components/Body";
import Contact from "./Components/Contact";
import About from "./Components/About";
import Error from "./Components/Error";
import { createBrowserRouter, Outlet } from "react-router";
import { RouterProvider } from "react-router-dom";
import RestaurantMenu from "./Components/RestaurantMenu";
import useContextvalue from "./utils/useContextvalue";
import { Provider } from "react-redux";
import useCreateStore from "../Redux/useCreateStore";
import Cart from "./Components/Cart";

export const Applayout = () => {
  const [newName, setNewName] = useState();
  const { Name } = useContext(useContextvalue);
  useEffect(() => {
    const Data = {
      Name: "Manivass",
    };
    setNewName(Data.Name);
  }, [Name]);

  return (
    <div>
      <Provider store={useCreateStore}>
        <useContextvalue.Provider value={{ Name: newName, setNewName }}>
          <Header />
          <div className="mt-4">
            <Outlet />
          </div>
        </useContextvalue.Provider>
      </Provider>
    </div>
  );
};
const Grocery = lazy(() => import("./Components/Grocery"));
const RouteApp = createBrowserRouter([
  {
    path: "/",
    element: <Applayout />,
    children: [
      {
        index: true,
        element: <Body />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense fallback={<h2>Loading....</h2>}>
            <Grocery />
          </Suspense>
        ),
      },
      {
        path: "/restaurant/123",
        element: <RestaurantMenu />,
      },
      {
        path : "/cart",
        element : <Cart/>
      }
    ],
    errorElement: <Error />,
  },
]);
const App = () => {
  return <RouterProvider router={RouteApp} />;
};

export default App;
