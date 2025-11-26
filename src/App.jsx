import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home/Home";
import Customers from "./Components/Customers/Customers";
import Products from "./Components/Products/Products";
import NewPage from "./Components/NewPage/NewPage";
import SinglePage from "./Components/SinglePage/SinglePage";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import { newUserForm, newProductForm } from "../data/formData.JS";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/customers/", element: <Customers /> },
  { path: "/products/", element: <Products /> },
  { path: "customers/:customerId", element: <SinglePage /> },
  { path: "products/:productId", element: <SinglePage /> },
  {
    path: "products/:productId/new",
    element: <NewPage newInputs={newProductForm} title="Add New Product" />,
  },
  {
    path: "customers/:customerId/new",
    element: <NewPage newInputs={newUserForm} title="Add New User" />,
  },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
