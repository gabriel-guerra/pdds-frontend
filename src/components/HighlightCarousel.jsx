import { Box, Button } from "@mui/material";
import React, { useState, useEffect } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import HighlightCarouselItem from "./HighlightCarouselItem";

export default function HighlightCarousel(props) {
  const [index, setIndex] = useState(0);
  const [highlightCarouselItems, setHighlightCarouselItems] = useState([]);

  const MAX_ITEMS = 5;
  const products = props.elements.filter((items, index) => index < MAX_ITEMS);

  function nextItem() {
    setIndex((prev) => {
      if (prev + 1 >= products.length) return 0;
      return prev + 1;
    });
  }

  function previousItem() {
    setIndex((prev) => {
      if (prev - 1 <= -1) return products.length - 1;
      return prev - 1;
    });
  }

  useEffect(() => {
    const interval = setInterval(() => {
      nextItem();
    }, 8000);

    return () => clearInterval(interval);
  }, [index]);

  useEffect(() => {
    function buildItems() {
      const highlightItems = products.map((element) => (
        <HighlightCarouselItem key={element.id} element={element} />
      ));
      setHighlightCarouselItems(highlightItems);
    }
    buildItems();
  }, []);

  return (
    <Box className="carouselContainer">
      <Box className="carouselContainerWrapper flexCenter">
        {highlightCarouselItems[index]}
      </Box>
      <Button
        onClick={previousItem}
        sx={{
          position: "absolute",
          top: "50%",
          left: 8,
          transform: "translateY(-50%)",
        }}
      >
        <ArrowBackIosIcon sx={{ color: "blue" }} />
      </Button>
      <Button
        onClick={nextItem}
        sx={{
          position: "absolute",
          top: "50%",
          right: 8,
          transform: "translateY(-50%)",
        }}
      >
        <ArrowForwardIosIcon
          sx={{
            color: "blue",
          }}
        />
      </Button>
    </Box>
  );
}
