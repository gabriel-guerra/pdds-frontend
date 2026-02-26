import React, { useEffect, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCart from "./ShoppingCart";
import PersonIcon from "@mui/icons-material/Person";
import HeaderUserMenu from "./HeaderUserMenu";
import { useNavigate } from "react-router";

export default function Header(props) {
  let navigate = useNavigate();

  const [isLoginHovered, setIsLoginHovered] = useState(false);
  const [isBasicMenuOpenend, setIsBasicMenuOpened] = useState(true);
  const [anchorEl, setAnchorEl] = useState(null);

  useEffect(() => {
    setIsBasicMenuOpened(!isBasicMenuOpenend);
  }, [anchorEl]);

  function toggleHeaderUserMenu(event) {
    if (anchorEl === null) {
      setAnchorEl(event.currentTarget);
    } else {
      setAnchorEl(null);
    }
  }

  function executeSearch(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const formJson = Object.fromEntries(formData.entries());
    navigate(`/products?name=${formJson.searchBar}`);
  }

  return (
    <div className="headerContainer">
      <MenuIcon style={{ color: "white", marginLeft: "15px" }} />
      <span className="pddsWriting cursorPointer" onClick={() => navigate("/")}>
        pdds
      </span>
      <form
        action=""
        style={{ width: "100%", marginLeft: "3%" }}
        onSubmit={executeSearch}
      >
        <span className="searchBarContainer">
          <input
            id="searchBar"
            name="searchBar"
            type="text"
            className="searchBarInput"
            placeholder="Search"
          />
          <button
            type="submit"
            style={{
              background: "white",
              border: "none",
              cursor: "pointer",
            }}
          >
            <SearchIcon
              sx={{
                color: "grey",
                "&:hover": {
                  opacity: "70%",
                },
              }}
            />
          </button>
        </span>
      </form>
      {props.isLogin ? (
        <div style={{ paddingLeft: "15px" }}>
          <span
            onClick={toggleHeaderUserMenu}
            style={{
              cursor: isLoginHovered ? "pointer" : "default",
              display: "flex",
              alignItems: "center",
              width: "fit-content",
            }}
            onMouseEnter={() => setIsLoginHovered(true)}
            onMouseLeave={() => setIsLoginHovered(false)}
          >
            {isBasicMenuOpenend && (
              <HeaderUserMenu
                open={isBasicMenuOpenend}
                anchorEl={anchorEl}
                toggleHeaderUserMenu={toggleHeaderUserMenu}
                setIsLogin={props.setIsLogin}
              />
            )}

            <PersonIcon
              sx={{
                color: "white",
              }}
            />
            <span className="userSpan">Manage account</span>
          </span>
        </div>
      ) : (
        <span
          className="userSpan cursorPointer"
          onMouseEnter={() => setIsLoginHovered(true)}
          onMouseLeave={() => setIsLoginHovered(false)}
          onClick={props.toggleLoginMenu}
        >
          Login
        </span>
      )}
      <span style={{ margin: "15px", color: "white" }}>
        <ShoppingCart />
      </span>
    </div>
  );
}
