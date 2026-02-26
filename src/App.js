import "./styles.css";
import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Cookies from "js-cookie";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import ProductPage from "./pages/ProductPage";

export default function App() {
  const [isLogin, setIsLogin] = useState(false);
  const [openAuthMenu, setOpenAuthMenu] = React.useState(false);

  function toggleLoginMenu() {
    setOpenAuthMenu(!openAuthMenu);
  }

  useEffect(() => {
    if (Cookies.get("token")) {
      setIsLogin(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              toggleLoginMenu={toggleLoginMenu}
              isLogin={isLogin}
              setIsLogin={setIsLogin}
              openAuthMenu={openAuthMenu}
            />
          }
        />
        <Route
          path="/products"
          element={<SearchPage isLogin={isLogin} setIsLogin={setIsLogin} />}
        />
        <Route
          path="/products/:id"
          element={<ProductPage isLogin={isLogin} setIsLogin={setIsLogin} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
