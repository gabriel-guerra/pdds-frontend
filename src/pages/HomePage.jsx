import React, { useEffect, useState } from "react";
import "../styles.css";
import Header from "../components/Header";
import AuthMenu from "../components/AuthMenu";
import Footer from "../components/Footer";
import AxiosService from "../service/AxiosService";
import HighlightCarousel from "../components/HighlightCarousel";
import SmallCarousel from "../components/SmallCarousel";
import HomepageSeparator from "../components/HomepageSeparator";
import ProductsGrid from "../components/ProductsGrid";
import Skeleton from "@mui/material/Skeleton";

export default function HomePage(props) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function fetchData() {
      const prods = await AxiosService.get("/products").then((res) => res.data);
      setProducts(prods);
    }

    fetchData();
  }, []);

  return (
    <div
      className=""
      style={{ display: "flex", flexDirection: "column", height: "100%" }}
    >
      <Header
        toggleLoginMenu={props.toggleLoginMenu}
        isLogin={props.isLogin}
        setIsLogin={props.setIsLogin}
      />
      {props.openAuthMenu && (
        <AuthMenu
          open={props.openAuthMenu}
          toggleLoginMenu={props.toggleLoginMenu}
          setIsLogin={props.setIsLogin}
        />
      )}

      {products.length > 0 ? (
        <HighlightCarousel elements={products} />
      ) : (
        <Skeleton
          variant="rectangular"
          width="100%"
          height={200}
          sx={{ borderRadius: 2 }}
        />
      )}

      <HomepageSeparator message={"Best Sellers"} />
      {products.length > 0 ? (
        <SmallCarousel elements={products} />
      ) : (
        <Skeleton
          variant="rectangular"
          width="100%"
          height={200}
          sx={{ borderRadius: 2 }}
        />
      )}

      <HomepageSeparator message={"Favorites"} />
      {products.length > 0 ? (
        <ProductsGrid elements={products} />
      ) : (
        <Skeleton
          variant="rectangular"
          width="100%"
          height={200}
          sx={{ borderRadius: 2 }}
        />
      )}

      {/*3 Cards*/}
      <Footer />
    </div>
  );
}
