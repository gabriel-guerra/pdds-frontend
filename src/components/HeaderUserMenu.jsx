import React, { useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Cookies from "js-cookie";

export default function HeaderUserMenu(props) {
  const logOut = () => {
    Cookies.remove("token");
    props.setIsLogin(false);
  };

  return (
    <Menu
      open={props.open}
      anchorEl={props.anchorEl}
      onClose={props.toggleHeaderUserMenu}
      autoFocus={false}
    >
      <MenuItem onClick={props.toggleHeaderUserMenu}>My account</MenuItem>
      <MenuItem onClick={logOut}>Logout</MenuItem>
    </Menu>
  );
}
