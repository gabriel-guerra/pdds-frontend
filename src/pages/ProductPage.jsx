import Header from "../components/Header";
import Footer from "../components/Footer";
import Box from "@mui/material/Box";
import { useState, useEffect } from "react";
import AxiosService from "../service/AxiosService";
import { useParams } from "react-router";
import HorizontalScrollableList from "../components/HorizontalScrollableList";
import ProductDisplayContainer from "../components/ProductDisplayContainer";

export default function ProductPage(props) {
  const [product, setProduct] = useState();
  const { id } = useParams();

  useEffect(() => {
    async function fetchData() {
      const prods = await AxiosService.get(`/products/${id}`).then(
        (res) => res.data
      );
      setProduct(prods);
    }

    fetchData();
  }, []);

  return (
    <div>
      <Header
        toggleLoginMenu={props.toggleLoginMenu}
        isLogin={props.isLogin}
        setIsLogin={props.setIsLogin}
      />

      <Box className="productPageLayout">
        <Box sx={{ overflow: "hidden", minWidth: 0 }}>
          <ProductDisplayContainer element={product} />
          {/* <HorizontalScrollableList /> */}
        </Box>
        <Box sx={{ /*gridRow: "span 2",*/ bgcolor: "lightblue" }}>
          Ocupa 2 linhas
        </Box>

        <Box sx={{ bgcolor: "lightgreen" }}>Item 2</Box>
      </Box>

      {/* <GridProduct> 
      lista scrollavel com as fotos à esquerda
      foto aumentada no meio
      preço, opções de pagamento e cep na direita
      carrossel miniatura de produtos semelhantes
      descrição do produto
      informações técnicas
      avaliações
      desconto
      */}
      <Footer />
    </div>
  );
}
