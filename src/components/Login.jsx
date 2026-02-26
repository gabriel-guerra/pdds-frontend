import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import CloseIcon from "@mui/icons-material/Close";
import DialogTitle from "@mui/material/DialogTitle";
import Cookies from "js-cookie";
import axios from "axios";

async function logIn(email, password) {
  let data = JSON.stringify({
    email: email,
    password: password,
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://api.pdds.forgge.site/auth/login",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const res = await axios.request(config);
    Cookies.set("token", res.data.token);
  } catch (error) {
    Cookies.remove("token");
  }
}

export default function Login(props) {
  const [loginError, setLoginError] = useState(false);

  async function handleLoginSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    await logIn(formJson.email, formJson.password);
    if (Cookies.get("token")) {
      setLoginError(false);
      props.toggleLoginMenu();
      props.setIsLogin(true);
      setTimeout(() => {
        Cookies.remove("token");
        props.setIsLogin(false);
      }, 7200000);
    } else {
      setLoginError(true);
    }
  }

  return (
    <Dialog open={props.open} onClose={props.toggleLoginMenu}>
      <DialogTitle sx={{ paddingBottom: 0 }}>
        Login
        <div style={{ position: "absolute", top: "7%", right: "5%" }}>
          <CloseIcon
            onClick={props.toggleLoginMenu}
            sx={{ "&:hover": { cursor: "pointer", color: "red" } }}
          />
        </div>
      </DialogTitle>
      <DialogContent sx={{ paddingBottom: 2, width: "450px" }}>
        <form onSubmit={handleLoginSubmit} id="subscription-form">
          {loginError && (
            <div style={{ marginTop: "5px" }} className="flexCenter">
              <DialogContentText color="error">
                E-mail or password incorrect
              </DialogContentText>
            </div>
          )}
          <TextField
            autoFocus
            required
            margin="dense"
            id="email"
            name="email"
            label="Email Address"
            type="email"
            fullWidth
            variant="standard"
            error={loginError}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="password"
            name="password"
            label="Password"
            type="password"
            fullWidth
            variant="standard"
            error={loginError}
          />
          <DialogContentText
            sx={{
              marginTop: 0.5,
              fontSize: 11,
              "&:hover": { cursor: "pointer", color: "#757ce8" },
            }}
            onClick={() => props.changeMenuType("forgotPassword")}
          >
            Forgot your password?
          </DialogContentText>
        </form>
      </DialogContent>
      <DialogActions sx={{ marginLeft: 2, marginRight: 2 }}>
        <Button
          fullWidth
          variant="contained"
          type="submit"
          form="subscription-form"
        >
          Login
        </Button>
      </DialogActions>
      <div className="flexCenter">
        <DialogContentText
          sx={{
            "&:hover": { cursor: "pointer", color: "#757ce8" },
            marginBottom: 2,
            marginTop: 1,
            fontSize: 14,
          }}
          onClick={() => props.changeMenuType("register")}
        >
          Don't have an account? Register here
        </DialogContentText>
      </div>
    </Dialog>
  );
}
