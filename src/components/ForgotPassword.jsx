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

async function forgotPw(email) {
  let data = JSON.stringify({
    email: email,
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://api.pdds.forgge.site/auth/forgotpassword",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    return await axios.request(config);
  } catch (error) {
    return error;
  }
}

export default function ForgotPassword(props) {
  async function handleLoginSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    await forgotPw(formJson.email);
  }

  return (
    <Dialog open={props.open} onClose={props.toggleLoginMenu}>
      <DialogTitle sx={{ paddingBottom: 0 }}>
        Reset password
        <div style={{ position: "absolute", top: "7%", right: "5%" }}>
          <CloseIcon
            onClick={props.toggleLoginMenu}
            sx={{ "&:hover": { cursor: "pointer", color: "red" } }}
          />
        </div>
      </DialogTitle>
      <DialogContent sx={{ paddingBottom: 2, width: "450px" }}>
        <form onSubmit={handleLoginSubmit} id="subscription-form">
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
          />
        </form>
      </DialogContent>
      <DialogActions sx={{ marginLeft: 2, marginRight: 2 }}>
        <Button
          fullWidth
          variant="contained"
          type="submit"
          form="subscription-form"
        >
          Send instructions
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
          onClick={() => props.changeMenuType("login")}
        >
          Have an account? Log in here
        </DialogContentText>
      </div>
    </Dialog>
  );
}
