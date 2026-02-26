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

async function register(email, password, fullName, birthday) {
  let data = JSON.stringify({
    email: email,
    password: password,
    fullName: fullName,
    birthday: birthday,
  });

  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://api.pdds.forgge.site/auth/register",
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

export default function Register(props) {
  const [registerError, setRegisterError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("Error");
  const [focusDateField, setFocusDateField] = useState(false);

  async function handleRegisterSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    const request = await register(
      formJson.email,
      formJson.password,
      formJson.fullName,
      formJson.birthday
    );
    if (request.status === 201) {
      setRegisterError(false);
      props.toggleLoginMenu();
    } else {
      setErrorMessage(request.response.data.message);
      setRegisterError(true);
    }
  }

  return (
    <Dialog open={props.open} onClose={props.toggleLoginMenu}>
      <DialogTitle sx={{ paddingBottom: 0 }}>
        Register
        <div style={{ position: "absolute", top: "7%", right: "5%" }}>
          <CloseIcon
            onClick={props.toggleLoginMenu}
            sx={{ "&:hover": { cursor: "pointer", color: "red" } }}
          />
        </div>
      </DialogTitle>
      <DialogContent sx={{ paddingBottom: 2, width: "450px" }}>
        <form onSubmit={handleRegisterSubmit} id="subscription-form">
          {registerError && (
            <div style={{ marginTop: "5px" }} className="flexCenter">
              <DialogContentText color="error">
                {errorMessage}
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
            error={registerError}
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
            error={registerError}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="fullName"
            name="fullName"
            label="Full Name"
            type="text"
            fullWidth
            variant="standard"
            error={registerError}
          />
          <TextField
            autoFocus
            required
            margin="dense"
            id="birthday"
            name="birthday"
            label="Date of birth"
            type={focusDateField ? "date" : "text"}
            fullWidth
            variant="standard"
            error={registerError}
            onFocus={() => setFocusDateField(true)}
            onBlur={() => setFocusDateField(false)}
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
          Register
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
