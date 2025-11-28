import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Components/Home/Home";
import Customers from "./Components/Customers/Customers";
import Products from "./Components/Products/Products";
import NewPage from "./Components/NewPage/NewPage";
import SinglePage from "./Components/SinglePage/SinglePage";
import Login from "./Components/Login/Login";
import Register from "./Components/Register/Register";
import { newUserForm, newProductForm } from "../data/formData.JS";
import { useState } from "react";
import "./styles/darkMode.scss";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import NavBar from "./widgets/NavBar/NavBar";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  /* const theme = createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
    },
  }); */

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home darkMode={darkMode} setDarkMode={setDarkMode} />,
    },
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
  return (
    <div className="app dark">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
{
  /* <ThemeProvider theme={theme}>
      <CssBaseline />
      <div>
        <RouterProvider router={router} />
      </div>
    </ThemeProvider> 
    
    className={darkMode ? "app dark" : "app"}
    */
}
