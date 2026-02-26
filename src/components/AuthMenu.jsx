import React, { useState } from "react";
import Login from "./Login";
import Register from "./Register";
import ForgotPassword from "./ForgotPassword";

export default function AuthMenu(props) {
  const [menuType, setMenuType] = useState("login");

  function changeMenuType(type) {
    setMenuType(type);
  }

  switch (menuType) {
    case "login":
      return (
        <Login
          open={props.open}
          toggleLoginMenu={props.toggleLoginMenu}
          changeMenuType={changeMenuType}
          setIsLogin={props.setIsLogin}
        />
      );
      break;
    case "forgotPassword":
      return (
        <ForgotPassword
          open={props.open}
          toggleLoginMenu={props.toggleLoginMenu}
          changeMenuType={changeMenuType}
        />
      );
      break;
    case "register":
      return (
        <Register
          open={props.open}
          toggleLoginMenu={props.toggleLoginMenu}
          changeMenuType={changeMenuType}
        />
      );
      break;
    default:
      console.log("Could not open Auth Menu.");
      break;
  }
}
