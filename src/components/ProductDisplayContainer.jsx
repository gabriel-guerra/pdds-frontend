import { Box } from "@mui/material";
import React, { useState, useEffect, useMemo } from "react";
import MainProductDisplay from "./MainProductDisplay";
import HorizontalScrollableList from "../components/HorizontalScrollableList";

export default function ProductDisplayContainer({ element }) {
  const images = element?.images ?? [];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= images.length) {
      setIndex(0);
    }
  }, [images.length]);

  function handleIndex(i) {
    setIndex(i);
  }

  return (
    <Box
      className="carouselContainer"
      sx={{ display: "flex", flexDirection: "column" }}
    >
      <Box className="" sx={{}}>
        <MainProductDisplay element={images[index]} />
      </Box>
      <HorizontalScrollableList images={images} selectIndex={handleIndex} />
    </Box>
  );
}
