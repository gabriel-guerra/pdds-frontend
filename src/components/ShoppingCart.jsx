import React, { useState } from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import CircleIcon from "@mui/icons-material/Circle";

export default function ShoppingCart() {
  const [itensCount, setItensCount] = useState(1);

  function updateItensCount(value) {
    setItensCount(value);
  }

  return (
    <div
      className="cursorPointer"
      style={{ position: "relative", display: "inline-block" }}
    >
      <ShoppingCartIcon sx={{ fontSize: 28 }} />
      {itensCount > 0 && (
        <div className="cartItensCounter flexCenter">
          {itensCount > 99 ? "99+" : itensCount}
        </div>
      )}
    </div>
  );
}
