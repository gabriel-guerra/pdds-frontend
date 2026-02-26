import { Box, Button } from "@mui/material";
import React, { useState, useEffect } from "react";
import ArrowBackIosIcon from "@mui/icons-material/ArrowBackIos";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import SmallCarouselItem from "./SmallCarouselItem";

export default function SmallCarousel(props) {
  const [index, setIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(5);
  const [smallCarouselItems, setSmallCarouselItems] = useState([]);

  const MAX_ITEMS = 10;
  const products = props.elements.filter((items, index) => index < MAX_ITEMS);

  function nextItem() {
    setIndex((prev) => {
      const next = prev + itemsPerView;
      return next >= smallCarouselItems.length ? 0 : next;
    });
  }

  function previousItem() {
    setIndex((prev) => {
      const next = prev - itemsPerView;
      return next < 0 ? smallCarouselItems.length - itemsPerView : next;
    });
  }

  useEffect(() => {
    function handleResize() {
      const width = window.innerWidth;

      if (width >= 1200) setItemsPerView(5);
      else if (width >= 900) setItemsPerView(4);
      else if (width >= 600) setItemsPerView(3);
      else if (width >= 400) setItemsPerView(2);
      else setItemsPerView(1);
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    function buildItems() {
      const smallItems = products.map((element) => (
        <SmallCarouselItem key={element.id} element={element} />
      ));
      setSmallCarouselItems(smallItems);
    }
    buildItems();
  }, []);

  function buildItems() {
    const list = [];
    for (let i = index; i < index + itemsPerView; i++) {
      if (smallCarouselItems[i]) {
        list.push(
          <Box key={i} className="smallCarouselItem">
            {smallCarouselItems[i]}
          </Box>
        );
      }
    }
    return list;
  }

  return (
    <Box className="carouselContainer">
      <div className="flexCenter">
        <div className="flexCenter smallCarouselArrowContainer">
          <ArrowBackIosIcon
            className="cursorPointer"
            onClick={previousItem}
            sx={{ paddingLeft: "5px", height: "15px", color: "blue" }}
          />
        </div>
      </div>
      <Box className="smallCarouselItemsLayout">{buildItems()}</Box>
      <div className="flexCenter">
        <div className="flexCenter smallCarouselArrowContainer">
          <ArrowForwardIosIcon
            className="cursorPointer"
            onClick={nextItem}
            sx={{ height: "15px", color: "blue" }}
          />
        </div>
      </div>
    </Box>
  );
}
